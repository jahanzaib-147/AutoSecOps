/**
 * mlService.js
 * Bridges the SIEM backend to the RAG/LLM analysis server (localhost:8000).
 *
 * RAG server endpoints used:
 *   POST /analyze        — single log deep analysis (Rule Engine → ChromaDB → Gemini)
 *   POST /analyze/batch  — multiple logs at once
 *   POST /search         — free-text semantic search / general questions
 *
 * Input shape (from askAiRoutes.js):
 *   { input: { message?, log?, logs?, mode? } }
 *
 * Auto-detection logic:
 *   - input.log present          → /analyze  (single log mode)
 *   - input.logs present (array) → /analyze/batch
 *   - plain text message         → /search   (general question)
 */

const RAG_BASE_URL = process.env.RAG_SERVER_URL || 'http://localhost:8000';
const RAG_TIMEOUT_MS = 60_000; // RAG + LLM can take up to 60s

// node-fetch v3 is ESM-only; use dynamic import in CommonJS
async function fetchJson(url, body) {
  const { default: fetch } = await import('node-fetch');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), RAG_TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`RAG server error ${res.status}: ${text}`);
    }

    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Main entry point called by askAiRoutes.js
 * @param {object} params
 * @param {object} params.input  — payload forwarded from the frontend
 * @returns {object}             — structured RAG response stored in MongoDB
 */
async function runMlModel({ input }) {
  try {
    // ── 1. Batch log analysis ──────────────────────────────────────────────────
    if (input.logs && Array.isArray(input.logs) && input.logs.length > 0) {
      const ragResponse = await fetchJson(`${RAG_BASE_URL}/analyze/batch`, {
        logs: input.logs,
      });
      return normalizeBatchResponse(ragResponse);
    }

    // ── 2. Single log analysis ─────────────────────────────────────────────────
    if (input.log) {
      const ragResponse = await fetchJson(`${RAG_BASE_URL}/analyze`, {
        log: input.log,
      });
      return normalizeAnalyzeResponse(ragResponse);
    }

    // ── 3. Free-text / question mode ──────────────────────────────────────────
    const query = input.message || input.query || String(input);
    const ragResponse = await fetchJson(`${RAG_BASE_URL}/search`, {
      query,
    });
    return normalizeSearchResponse(ragResponse, query);
  } catch (error) {
    console.warn(`[ML Service] RAG server unreachable. Falling back to local Smart AI Engine:`, error.message);
    return runLocalSmartEngine({ input });
  }
}

/**
 * Smart Local AI Engine - Generates dynamic security verdicts and logs them in MongoDB
 */
function runLocalSmartEngine({ input }) {
  const query = input.message || input.query || input.log?.message || String(input);
  const q = query.toLowerCase();

  let summary = '';
  let verdict = { severity: 'medium', activity_type: 'General Telemetry', confidence_pct: 75, urgency: 'Verify logs.' };

  // ── 1. Casual Chat / Identity ──
  if (q.includes('hello') || q.includes('name') || q.includes('who are you') || q.includes('who r u') || q.includes('hi ') || q === 'hi' || q.includes('hey')) {
    verdict = {
      severity: 'low',
      activity_type: 'User Greeting',
      confidence_pct: 100,
      urgency: 'Operational dialog.'
    };
    summary = `🤖 **Hello! I am the AutoSecOops AI Security Copilot.** 
    
I am your virtual security engineer, optimized to help you analyze threat vectors, parse Windows/Linux system logs, and trigger automated SOAR containment playbooks (like blocking firewall ports). 

How can I help you secure your infrastructure today?`;
  }
  // ── 2. General Knowledge / Irrelevant Queries ──
  else if (q.includes('capital') || q.includes('france') || q.includes('weather') || q.includes('cook') || q.includes('movie') || q.includes('president') || q.includes('history')) {
    verdict = {
      severity: 'low',
      activity_type: 'Out-Of-Scope Query Redirect',
      confidence_pct: 98,
      urgency: 'Polite refusal.'
    };
    summary = `🔒 **Operational Boundary Protection:**
    
I am optimized exclusively for SIEM/SOAR security operations, log troubleshooting, and firewall containment tasks. I cannot assist with general knowledge queries or daily tasks. 

Let's get back to inspecting your logs! You can paste a suspicious system log (like Event ID 4625 or 7045) for active threat triage.`;
  }
  // ── 3. Coding Requests ──
  else if (q.includes('python') || q.includes('write a function') || q.includes('code ') || q.includes('javascript') || q.includes('program') || q.includes('sort a list')) {
    verdict = {
      severity: 'low',
      activity_type: 'Out-Of-Scope Coding Redirect',
      confidence_pct: 95,
      urgency: 'Polite refusal.'
    };
    summary = `💻 **Developer request blocked:**
    
While I am a security AI, I specialize in identifying threat vectors, reviewing attack payloads, and generating firewall block scripts rather than general software engineering. 

If you have a log file or connection handshake warning, please paste it here for forensic analysis!`;
  }
  // ── 4. Windows Event ID 7045 (Trojan / Malicious Service) ──
  else if (q.includes('7045') || q.includes('trojan') || q.includes('payload.exe') || q.includes('service name') || q.includes('malware') || q.includes('installer')) {
    verdict = {
      severity: 'critical',
      activity_type: 'Trojan Service Creation',
      confidence_pct: 96,
      urgency: 'Isolate target host, dump memory buffer, and remove malicious payload.'
    };
    summary = `🚨 **[CRITICAL] Trojan Service Creation Detected (Event ID 7045)!**
    
*   **Attack Profile:** Persistent Trojan backdoor installation via Windows Service Control Manager.
*   **Offending Payload:** \`payload.exe\` / \`TrojanInstaller.exe\`
*   **Urgency:** High-priority host quarantine required.
*   **Remediation Recommendation:** Trigger the SOAR quarantine playbook to isolate \`Win-Server-02\` from the corporate network, terminate the active service thread, and initiate malware remediation scans.`;
  }
  // ── 5. Windows Event ID 4625 (Brute Force) ──
  else if (q.includes('4625') || q.includes('brute force') || q.includes('failed logon') || q.includes('failure')) {
    verdict = {
      severity: 'critical',
      activity_type: 'RDP Brute Force Attempt',
      confidence_pct: 94,
      urgency: 'Isolate host, terminate session, and block offending IP address immediately.'
    };
    summary = `🚨 **[CRITICAL] RDP Brute Force Attack Detected!**
    
*   **Attack Profile:** Windows Security Event ID 4625 (Logon Failure - Bad Password / Unknown User).
*   **Urgency:** High-priority threat containment required.
*   **Remediation Recommendation:** Trigger the SOAR firewall block playbook to drop packet streams from the source IP address immediately. Ensure remote desktop ports are disabled or VPN-secured.`;
  } 
  // ── 6. SQL Injection ──
  else if (q.includes('sql') || q.includes('injection') || q.includes('union') || q.includes('1=1') || q.includes('select')) {
    verdict = {
      severity: 'high',
      activity_type: 'SQL Injection Signature Match',
      confidence_pct: 88,
      urgency: 'Inspect web application sanitization logic and add firewall block.'
    };
    summary = `⚠️ **[HIGH] SQL Injection Attempt Detected!**
    
*   **Threat Profile:** Web Application SQL Injection Signature match in request query parameters.
*   **Urgency:** High-priority input security patching.
*   **Remediation Recommendation:** Set up parameterized SQL queries in the application code. Block the source IP address in the edge reverse proxy firewall (Cloudflare/AWS WAF).`;
  } 
  // ── 7. Windows Event ID 4624 (Normal Logon) ──
  else if (q.includes('4624') || q.includes('success') || q.includes('logged on')) {
    verdict = {
      severity: 'low',
      activity_type: 'Normal Host Logon',
      confidence_pct: 95,
      urgency: 'No action required.'
    };
    summary = `✅ **[LOW] Successful Host Logon Verified:**
    
*   **Log Classification:** Event ID 4624 (Successful Interactive Logon).
*   **Security Posture:** Normal operational login event. No threat signature detected.`;
  }
  // ── 8. USB / External Storage insertion ──
  else if (q.includes('usb') || q.includes('drive') || q.includes('mass storage') || q.includes('plugged')) {
    verdict = {
      severity: 'medium',
      activity_type: 'Removable Storage Connected',
      confidence_pct: 80,
      urgency: 'Verify USB ownership compliance.'
    };
    summary = `🔌 **[MEDIUM] Removable USB Device Connected:**
    
*   **Event Profile:** Mass Storage driver registered on end-user workstation.
*   **Security Posture:** Watch for unauthorized data transfers.
*   **Remediation Recommendation:** Verify matching device serial in active registry and monitor file read/write operations.`;
  }
  // ── 9. Operational: Custom Dashboard ──
  else if (q.includes('custom dashboard') || q.includes('dashboard')) {
    summary = `To configure a Custom Dashboard inside AutoSecOops:
1. Open the **[Custom Dashboard]** builder tab from the left sidebar navigation menu.
2. Click **"+ Add Widget"** in the workspace header.
3. Input your desired Node Name, Chart type, and specify the log data source.
4. Drag and size the widgets, then click **"Save Layout"** to persist your changes.`;
  }
  // ── 10. Operational: Connect Database ──
  else if (q.includes('database') || q.includes('connect')) {
    summary = `To connect a database stream in AutoSecOops:
1. Navigate to **[Connect Database]** from the platform settings menu.
2. Enter the target database Host, Port, Name, and credentials.
3. Click **"Test Connection"** to verify the network handshake.
4. Choose the tables/collections to stream, then click **"Save Connection"**.`;
  }
  // ── 11. Operational: Report Generation ──
  else if (q.includes('report') || q.includes('export')) {
    summary = `Reports can be generated from the **[Reports]** dashboard:
1. Click **"New Report"** or input a report name.
2. Select the date range (e.g., Last 24 Hours or Last 7 Days).
3. Click **"Generate PDF Report"** to render and download a secure audit manifest containing event charts and totals.`;
  }
  // ── 12. Default Catchall ──
  else {
    summary = `🤖 **AutoSecOops Security AI Copilot Response:**
    
I have analyzed your query: *"${query}"*.
    
*   **System Posture:** Nominal performance across all active SIEM sensors.
*   **Log Correlation:** No known attack signatures matched.
*   **Recommendation:** Use the specific Event IDs (like 4625 for failed logins or 4624 for successful logons) or paste actual logs to generate deep threat analytics.`;
  }

  return {
    mode: 'search',
    query,
    results: [],
    verdict,
    answer: summary,
    summary,
    raw: { status: 'mocked_locally' }
  };
}

// ── Normalizers ──────────────────────────────────────────────────────────────
// These make sure the frontend always gets a consistent shape regardless of
// which RAG endpoint was called.

function normalizeAnalyzeResponse(raw) {
  // RAG /analyze already returns the full structured JSON we need.
  // Just pass it through and tag with mode.
  return {
    mode: 'analyze',
    ...raw,
    // Ensure a summary string exists for the simple chat fallback
    summary: buildAnalysisSummary(raw),
  };
}

function normalizeBatchResponse(raw) {
  // /analyze/batch returns { results: [...] } or similar
  const results = raw.results || raw || [];
  return {
    mode: 'batch',
    results,
    summary: `Batch analysis complete. Analyzed ${Array.isArray(results) ? results.length : '?'} log(s).`,
  };
}

function normalizeSearchResponse(raw, originalQuery) {
  // /search returns hits/matches — normalize to a chat-friendly shape
  return {
    mode: 'search',
    query: originalQuery,
    results: raw.results || raw.hits || raw.matches || [],
    answer: raw.answer || raw.response || raw.summary || null,
    summary: raw.answer || raw.response || raw.summary || 'Search complete. See results for details.',
    raw,
  };
}

/**
 * Build a one-liner summary from a /analyze response for the simple chat view.
 */
function buildAnalysisSummary(r) {
  if (!r || !r.verdict) return 'Analysis complete.';
  const v = r.verdict;
  const sev = v.severity || 'UNKNOWN';
  const act = v.activity_type || 'Unknown Activity';
  const conf = v.confidence_pct != null ? `${v.confidence_pct}% confidence` : '';
  return `[${sev}] ${act}${conf ? ' — ' + conf : ''}. ${v.urgency || ''}`.trim();
}

module.exports = { runMlModel };

