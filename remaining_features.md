# SIEM Project: Unimplemented & Mocked Features List 📋

This document outlines the features and services that are currently missing, mocked (dummy data), or partially implemented.

## 1. Backend: Core Services Status 🏗️

| Feature | Status | Description |
| :--- | :--- | :--- |
| **Asset Management** | ❌ Missing | No way to track servers, IPs, or hostnames as "Assets". |
| **Audit Logging** | ✅ DONE | System-wide tracking of user actions (AuditLog.js). |
| **Settings Persistence**| ✅ DONE | Settings page changes are now saved to MongoDB. |
| **Reports Persistence** | ✅ DONE | Generated reports/stats are now stored in DB. |
| **Notification Engine** | ❌ Missing | No integration for Email (SMTP), Slack, or Discord alerts. |
| **Vulnerability Data** | ❌ Missing | No way to store or link CVE scan results to logs. |


| **Query Engine** | 🏗️ Focus | Dynamic MongoDB-based widget builder (In Progress). |

## 2. Frontend: Progress Status 🎭

- **Reports Page:** ✅ UPDATED (Now uses real DB data).
- **Settings Page:** ✅ UPDATED (Now persists to backend).
- **Admin Panel:** ✅ UPDATED (Now shows real Audit Logs).
- **Custom Dashboard:** 🎭 MOCKED (Currently uses dummy data, waiting for Query Engine).
- **Threat Graph:** 🎭 MOCKED (Visualization is static).
- **Map Distribution:** 🎭 MOCKED (GeoIP data is not yet real).

## 3. Advanced SIEM Capabilities (The Next Frontier) 🧠

- **Correlation Engine:** Rules currently only look at logs in isolation. Cross-log correlation is missing.
- **Anomaly Detection:** No "Baselining" logic to detect unusual spikes in traffic automatically.
- **SOAR (Automated Response):** No way to trigger actions (like blocking an IP) when an alert fires.
- **Incident Management:** No UI to "Assign" alerts to analysts or track investigation stages.

## 4. Infrastructure & Integration 🚀

- **Linux Support:** Current ingestion script is `.bat` (Windows). Linux `.sh` script is needed.
- **Cloud Connectors:** AWS/Azure/GCP log ingestion is missing.
- **Threat Intelligence:** No real-time check against global malicious IP databases (VirusTotal/OTX).
