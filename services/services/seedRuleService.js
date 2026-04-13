const { Rule } = require('../models/Rule');

const DEFAULT_RULES = [
  {
    name: 'Brute Force Detection (SSH)',
    description: 'Detects 3 or more failed login attempts within 1 minute from the same source.',
    severity: 'critical',
    conditions: [
      { field: 'message', operator: 'contains', value: 'Failed password' }
    ],
    threshold: 3,
    timeWindow: 60
  },
  {
    name: 'Malicious Web Activity (SQLi)',
    description: 'Detects common SQL injection patterns in log messages.',
    severity: 'high',
    conditions: [
      { field: 'message', operator: 'regex', value: '(UNION SELECT|OR 1=1|DROP TABLE)' }
    ],
    threshold: 1,
    timeWindow: 10
  },
  {
    name: 'High Severity Event Detection',
    description: 'Automatically flags any log ingested with "critical" severity metadata.',
    severity: 'critical',
    conditions: [
      { field: 'severity', operator: 'equals', value: 'critical' }
    ],
    threshold: 1,
    timeWindow: 10
  },
  {
    name: 'Suspicious IP Activity',
    description: 'Monitors activity from specific blacklisted IP ranges.',
    severity: 'medium',
    conditions: [
      { field: 'source.ip', operator: 'regex', value: '^192\\.168\\.' }
    ],
    threshold: 5,
    timeWindow: 300
  }
];

async function seedDefaultRules(companyId, userId) {
  console.log(`[SeedService] Seeding default rules for company ${companyId}...`);
  
  const rules = DEFAULT_RULES.map(rule => ({
    ...rule,
    company_id: companyId,
    createdBy: userId
  }));

  try {
    await Rule.insertMany(rules);
    console.log(`[SeedService] Successfully seeded ${rules.length} default rules.`);
  } catch (err) {
    console.error(`[SeedService] Error seeding rules:`, err);
  }
}

module.exports = { seedDefaultRules };
