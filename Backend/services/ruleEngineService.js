const { Rule } = require('../models/Rule');
const { Log } = require('../models/Log');
const { Alert } = require('../models/Alert');
const { User } = require('../models/User');
const { Role } = require('../models/Role');
const { Setting } = require('../models/Setting');
const { notifyCriticalAlert } = require('./notificationService');
const { pushEvent } = require('./sseService');

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
}

function evaluateCondition(logValue, condition) {
  if (logValue == null) return false;

  if (condition.operator === 'regex') {
    try {
      return new RegExp(condition.value, 'i').test(logValue);
    } catch (e) { return false; }
  }

  const valStr = String(logValue).toLowerCase();
  const condStr = String(condition.value).toLowerCase();

  switch (condition.operator) {
    case 'equals': return valStr === condStr;
    case 'contains': return valStr.includes(condStr);
    case 'greater_than': return Number(logValue) > Number(condition.value);
    case 'less_than': return Number(logValue) < Number(condition.value);
    default: return false;
  }
}

function buildMongoQueryFromConditions(conditions) {
  const query = {};
  for (const c of conditions) {
    if (c.operator === 'equals') query[c.field] = c.value;
    else if (c.operator === 'contains') query[c.field] = { $regex: c.value, $options: 'i' };
    else if (c.operator === 'regex') query[c.field] = { $regex: c.value, $options: 'i' };
    else if (c.operator === 'greater_than') query[c.field] = { $gt: Number(c.value) };
    else if (c.operator === 'less_than') query[c.field] = { $lt: Number(c.value) };
  }
  return query;
}

async function processLogsAgainstRules(companyId, newlyIngestedLogs) {
  if (!newlyIngestedLogs || newlyIngestedLogs.length === 0) return;

  try {
    // 1. Fetch active rules for this company
    const rules = await Rule.find({ company_id: companyId, isEnabled: true });
    if (rules.length === 0) return;

    // We will collect spawned alerts to insert them in bulk
    const alertsToGenerate = [];

    // Loop through each rule to see if any new logs trip them
    for (const rule of rules) {

      // Cooldown check (prevent spamming same rule within its timewindow if it just triggered)
      if (rule.lastTriggeredAt && (Date.now() - rule.lastTriggeredAt.getTime() < rule.timeWindow * 1000)) {
        continue;
      }

      let patternMatchedInBatch = false;
      let triggeringLog = null;

      // Check if at least one log matches the rule's conditions
      for (const log of newlyIngestedLogs) {
        let allConditionsMet = true;
        for (const cond of rule.conditions) {
          const logVal = getNestedValue(log, cond.field);
          if (!evaluateCondition(logVal, cond)) {
            allConditionsMet = false;
            break;
          }
        }

        if (allConditionsMet) {
          patternMatchedInBatch = true;
          triggeringLog = log;
          break; // One match is enough to proceed to threshold check
        }
      }

      if (patternMatchedInBatch) {
        let shouldAlert = false;

        if (rule.threshold <= 1) {
          shouldAlert = true;
        } else {
          // Threshold check in DB for past window
          const mongoConditions = buildMongoQueryFromConditions(rule.conditions);
          const timeQuery = {
            company_id: companyId,
            timestamp: { $gte: new Date(Date.now() - rule.timeWindow * 1000) },
            ...mongoConditions
          };

          const count = await Log.countDocuments(timeQuery);
          if (count >= rule.threshold) {
            shouldAlert = true;
          }
        }

        if (shouldAlert) {
          console.log(`[Rule Engine] MATCH FOUND: Rule "${rule.name}" triggered! Threshold: ${rule.threshold} reached.`);
          alertsToGenerate.push({
            company_id: companyId,
            title: `Rule Triggered: ${rule.name}`,
            description: rule.description || `Threshold of ${rule.threshold} reached.`,
            severity: rule.severity,
            source: triggeringLog.source || {},
            destination: triggeringLog.destination || {},
            timestamp: new Date(),
            ruleId: String(rule._id),
            status: 'active'
          });

          // Mark rule as triggered so cooldown starts
          rule.lastTriggeredAt = new Date();
          await rule.save().catch(console.error);
        }
      }
    }

    if (alertsToGenerate.length > 0) {
      const inserted = await Alert.insertMany(alertsToGenerate);
      console.log(`[Rule Engine] ACTION: Successfully created ${inserted.length} security alerts.`);

      // Push new alerts to SSE clients
      inserted.forEach(alert => pushEvent(companyId, 'alert', {
        _id: alert._id,
        title: alert.title,
        severity: alert.severity,
        description: alert.description,
        source: alert.source,
        timestamp: alert.timestamp,
        ruleId: alert.ruleId,
        resolved: false,
        acknowledged: false,
      }));

      // Send critical alert emails selectively
      const criticalAlerts = alertsToGenerate.filter(a => a.severity === 'critical');
      if (criticalAlerts.length > 0) {
        const settings = await Setting.findOne({ company_id: companyId });
        if (settings?.notifications?.emailEnabled) {
          // Find the admin user(s) for this company
          const adminRole = await Role.findOne({ company_id: companyId, roleKey: 'admin' });
          if (adminRole) {
            const admins = await User.find({ company_id: companyId, roleId: adminRole._id });
            for (const admin of admins) {
              for (const alert of criticalAlerts) {
                await notifyCriticalAlert(admin.email, alert);
              }
            }
          }
        }
      }
    }

  } catch (err) {
    console.error('[Rule Engine Error]', err);
  }
}

module.exports = { processLogsAgainstRules };
