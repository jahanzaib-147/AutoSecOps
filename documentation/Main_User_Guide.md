# AutoSecOops SIEM: User Documentation 📖

Welcome to the AutoSecOops documentation. This guide explains how to use the SIEM platform as a new user or administrator.

---

## 🏗️ Organization Onboarding

### 1. Registration (Company Admin)
- Go to `/register` and create a company account.
- This user becomes the **First Administrator**.
- **Auto-Config:** The system automatically creates default security rules (e.g., SSH Brute Force) for your company immediately.

### 2. Setting Up the Global Network IP
- In `services/.env`, ensure `PUBLIC_API_BASE_URL` is set to your PC's local network IP (e.g., `http://192.168.10.x:3001/api`).
- This allows other PCs on your network to send logs to your dashboard.

---

## 🔐 Admin Workflow: Managing Your Team

### 1. Creating Analysts (L1, L2, L3)
- As an Admin, go to **Admin Settings**.
- Use the **"Create Analyst"** form.
- Provide a Name, Email, and Initial Password.
- **Role Control:** Choose between 'Analyst' (can handle alerts) or 'Viewer' (can only see data).
- Once created, give these credentials to your team members.

### 2. Email Notifications
- To enable real email alerts, configure your SMTP settings (e.g., Gmail App Password) in the `services/.env` file.
- Go to **Settings** and toggle **"Email Notifications"** ON.
- Any **Critical Alert** detected by the system will now automatically email the Admin team.

---

## 📊 Security Operations (SOC) Flow

### 1. Log Ingestion (Multi-PC)
- Download the `.bat` script from the dashboard.
- Place it on any PC on your network with a `logs.json` file.
- Run the script; logs will instantly appear in the **Logs** tab with the source PC's IP.

### 2. Incident Assignment
- When a new **Alert** appears in the **Alerts** tab, an Admin can click the **"Assign To"** dropdown.
- Select an analyst (e.g., L1 Analyst).
- **Result:** The analyst instantly receives an email notification with alert details.

---

## ⚡ Power User: Custom Query Engine

The dashboard is fully dynamic. You are not limited to pre-built charts.

### 1. Building a Widget with MongoDB
- Go to **Custom Dashboard** -> **Query Editor**.
- Select the collection (Logs or Alerts).
- Write a **MongoDB Aggregation Pipeline** in JSON format.
  *Example:*
  ```json
  [
    { "$match": { "severity": "high" } },
    { "$group": { "_id": "$source.ip", "count": { "$sum": 1 } } }
  ]
  ```
- Click **"Execute Query"** to see results, then save it as a widget.

---

## 📝 Maintenance
- **Audit Logs:** Every Admin action (User creation, Rule deletion, Assignment) is recorded in **Admin Settings -> Audit Logs**.
- **Reports:** Generate daily or weekly security summaries in the **Reports** tab.

---
*AutoSecOops — Modern Security for Modern Teams.*
