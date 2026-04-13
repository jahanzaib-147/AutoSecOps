# MongoDB Setup Guide 🍃

The Auto-SecOops SIEM requires a MongoDB instance to store logs, alerts, rules, and user data. This guide explains how to set it up.

## 1. Prerequisites
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) (Installed and running).
- [MongoDB Compass](https://www.mongodb.com/try/download/compass) (Optional, for visual management).

## 2. Configuration
The system connects to MongoDB using a Connection URI defined in `services/.env`.

### Standard URI:
`mongodb://127.0.0.1:27017/siem_dashboard`

### Steps:
1. Ensure your MongoDB service is running (`services.msc` on Windows or `systemctl status mongod` on Linux).
2. The application will automatically create the `siem_dashboard` database and necessary collections upon first run or registration.
3. No manual collection creation is required.

## 3. Seed Data
When you register your first company and user via the `/register` page, the system automatically:
- Creates default **RBAC Roles** (Admin, Analyst, Viewer).
- Seeds initial **Security Rules** (Brute Force, Log Clearing, etc.).

## 4. Connection Troubleshooting
- **Error: "Authentication Failed":** Check if your MongoDB instance has user authentication enabled. If so, update the URI: `mongodb://user:pass@127.0.0.1:27017/siem_dashboard`.
- **Error: "Connection Refused":** Ensure MongoDB is listening on the default port `27017`.
