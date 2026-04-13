# Auto-SecOops SIEM 🛡️🚀

A professional, multi-PC Security Information and Event Management (SIEM) platform designed for real-time monitoring, network-wide log ingestion, and incident response.

## 🌟 Key Features
- **Centralized Log Ingestion:** Ingest logs from any PC on your network using a portable `.bat` script.
- **Dynamic Query Engine:** Build custom security widgets using MongoDB Aggregation Pipelines.
- **Role-Based Access Control (RBAC):** Admin-controlled analyst accounts (L1, L2, L3) with credential management.
- **Smart Notifications:** Automated email alerts for critical threats and task assignments to analysts.
- **Audit Logging:** Comprehensive tracking of all administrative actions.

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js** (v18+)
- **MongoDB** (Running locally or on a server)

### 2. Installation
```bash
# Install Backend
cd services
npm install

# Install Frontend
cd siem-dashboard
npm install
```

### 3. Configuration
1. Create a `.env` file in the `services/` directory (use `.env.example` as a template).
2. Set your **local network IP** in `PUBLIC_API_BASE_URL` to enable multi-PC ingestion.

### 4. Running the Platform
```bash
# Run both Backend and Frontend from the dashboard folder
cd siem-dashboard
npm start
```
Go to `http://localhost:3000/register` to create your organization's Admin account.

---

## 📖 Documentation
All technical guides and roadmap details have been consolidated in the **[documentation/](file:///g:/FYP%20SIEM/documentation)** folder:

- **[Master User Guide](file:///g:/FYP%20SIEM/documentation/Main_User_Guide.md):** Onboarding, Admin workflows, and Query Engine help.
- **[Database Setup](file:///g:/FYP%20SIEM/documentation/Database_Setup.md):** Instructions for MongoDB configuration.
- **[Frontend Guide](file:///g:/FYP%20SIEM/documentation/Frontend_README.md):** Component details and UI configuration.
- **[Future Roadmap](file:///g:/FYP%20SIEM/documentation/Future_Roadmap.md):** Pending features and planned improvements.

---
**Auto-SecOops SIEM** — *Automated Security Operations for the Modern Enterprise.*
