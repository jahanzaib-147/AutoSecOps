# AutoSecOops — SIEM Dashboard

A comprehensive Security Information and Event Management (SIEM) dashboard built with React.js and Chakra UI, featuring a professional dark theme optimized for SOC environments.

## 🚀 Features Implemented

### Core Dashboard
- ✅ **Main Dashboard** - Key metrics, log volume charts, severity distribution, top attack sources
- ✅ **Real-time Metrics** - Log volume (2.5M), active alerts (24), unique sources (187), system health (99.2%)
- ✅ **Interactive Charts** - Line charts for log volume, pie charts for severity distribution
- ✅ **Threat Visualization** - Interactive threat graph with MITRE ATT&CK mapping

### Log Management
- ✅ **Log Viewer** - Comprehensive table with 127+ mock log entries
- ✅ **Advanced Filtering** - Filter by source IP, severity, time range
- ✅ **Real-time Search** - Search across source, event, and message fields
- ✅ **Pagination** - Navigate through large datasets (10 items per page)
- ✅ **Severity Badges** - Color-coded severity indicators

### Alert Management
- ✅ **Alert Dashboard** - 8 predefined security alerts with various severities
- ✅ **Alert Actions** - Acknowledge and resolve alerts with status tracking
- ✅ **Statistics Cards** - Active (6), Critical (2), Unacknowledged (4), Resolved (2)
- ✅ **Filter Views** - Switch between active, critical, resolved, unacknowledged
- ✅ **Alert Details** - Source/destination IPs, detection time, rule IDs

### Custom Dashboard Builder
- ✅ **Drag & Drop Interface** - React Grid Layout for widget positioning
- ✅ **Widget Types** - KPI cards, line charts, bar charts, pie charts, area charts
- ✅ **Data Sources** - Security alerts, log volume, threat types, user activity
- ✅ **Pre-built KPIs** - Total alerts, critical alerts, log volume, unique sources
- ✅ **Custom KPI Builder** - Create custom metrics with field selection and aggregation
- ✅ **Query Editor** - SQL-like query interface for custom data analysis
- ✅ **Save/Export** - Save dashboard configurations and export as JSON

### Database Integration
- ✅ **Connect Database** - Support for PostgreSQL, MySQL, MongoDB, SQL Server, Oracle
- ✅ **Connection Testing** - Test database connectivity before saving
- ✅ **Table Selection** - Choose which tables to import for dashboards
- ✅ **Connection Management** - Save and manage multiple database connections

### AI Assistant
- ✅ **Ask AI** - Interactive AI chat for SIEM-related queries
- ✅ **Contextual Responses** - Pre-trained responses for common SIEM tasks
- ✅ **Knowledge Base** - Dashboard creation, alert management, database connections
- ✅ **Troubleshooting** - AI-powered troubleshooting assistance

### Reports & Analytics
- ✅ **Report Generator** - Select logs, alerts, and incidents for reporting
- ✅ **Export Options** - JSON and HTML export formats
- ✅ **Time Range Selection** - 1 hour, 24 hours, 7 days, 30 days
- ✅ **Analyst Notes** - Add custom notes to reports
- ✅ **Executive Summaries** - High-level overview for stakeholders

### Administration
- ✅ **Role-Based Access Control** - 4 predefined roles (Tier 1-3 Analysts, Administrator)
- ✅ **Permission Management** - Granular permissions for each feature
- ✅ **User Role Creation** - Create custom roles with specific permissions
- ✅ **Settings Management** - General, notifications, security, appearance settings

### UI/UX Features
- ✅ **Responsive Design** - Mobile, tablet, and desktop optimized
- ✅ **Dark Theme** - Professional dark color scheme for SOC environments
- ✅ **Brand Consistency** - AutoSecOops branding with consistent blue accent colors
- ✅ **Loading States** - Skeleton loaders and loading indicators
- ✅ **Toast Notifications** - Success, error, and info notifications
- ✅ **Accessibility** - WCAG compliant with keyboard navigation

## 🛠 Tech Stack

- **Frontend**: React 18, React Router v6
- **UI Library**: Chakra UI with custom dark theme
- **Charts**: Recharts for data visualization
- **Layout**: React Grid Layout for dashboard builder
- **Icons**: React Icons (Material Design)
- **HTTP Client**: Axios for API integration
- **Animation**: Framer Motion (via Chakra UI)

## 🧩 Backend (Express + MongoDB)

The project includes a real backend in [`../services/`](../services/) with:
- JWT auth (stored in **HttpOnly cookie**)
- Role-based access control (RBAC)
- Multi-tenant isolation via `company_id`
- Log ingestion via `.bat` → `POST /api/logs` with `api_key` in JSON body
- Admin-only `.bat` download: `GET /api/companies/me/ingestion-bat`

### Backend environment variables

Create a `.env` file inside `services/`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/siem_dashboard
JWT_SECRET=change-me-super-secret
JWT_EXPIRES_IN=7d

# base64(32 bytes). Example generation:
# node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
INGESTION_KEY_ENC_SECRET=PASTE_BASE64_32_BYTES_HERE

# Used in the downloaded .bat to build the API URL
PUBLIC_API_BASE_URL=http://localhost:3001/api
```

### Run backend + frontend together

```bash
npm run dev
```

This runs:
- frontend on `http://localhost:3000`
- backend on `http://localhost:3001`

The frontend uses CRA proxy, so API calls go to `/api/*` and cookies work in dev.

## 📁 Project Structure

```
siem-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Sidebar.jsx          # Navigation sidebar
│   │   │   └── TopBar.jsx           # Top navigation bar
│   │   └── Visualization/
│   │       └── ThreatGraph.jsx      # Interactive threat graph
│   ├── pages/
│   │   ├── Dashboard.jsx            # Main dashboard
│   │   ├── Logs.jsx                 # Log management
│   │   ├── Alerts.jsx               # Alert management
│   │   ├── CustomDashboard.jsx      # Dashboard builder
│   │   ├── ConnectDatabase.jsx      # Database connections
│   │   ├── AskAI.jsx                # AI assistant
│   │   ├── Reports.jsx              # Report generation
│   │   ├── Settings.jsx             # User settings
│   │   ├── AdminSettings.jsx        # Admin panel
│   │   └── Support.jsx              # Support page
│   ├── data/
│   │   └── mockAIData.json          # AI response data
│   ├── services/
│   │   └── api.js                   # API service layer
│   ├── styles/
│   │   └── dashboard.css            # Custom styles
│   ├── theme/
│   │   └── theme.js                 # Chakra UI theme
│   ├── App.jsx                      # Main app component
│   └── index.jsx                    # App entry point
├── server.js                        # Mock API server
├── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to project directory:**
   ```bash
   cd "FYP SIEM/siem-dashboard"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```
   Application opens at `http://localhost:3000`

4. **Start mock API server (optional):**
   ```bash
   npm run server
   ```
   Mock API runs at `http://localhost:3001`

5. **Run both frontend and backend:**
   ```bash
   npm run dev
   ```

## 🎯 Testing the Application

### Dashboard Features
1. **Main Dashboard** - View metrics, charts, and threat visualization
2. **Logs** - Filter and search through 127 mock log entries
3. **Alerts** - Manage 8 security alerts with different severities
4. **Custom Dashboard** - Create widgets, drag & drop, save configurations
5. **Database** - Test database connections (mock interface)
6. **AI Assistant** - Ask questions about SIEM operations
7. **Reports** - Generate and export security reports
8. **Admin** - Manage user roles and permissions

### Mock Data Available
- **127 log entries** with various severities and sources
- **8 security alerts** (2 critical, 3 high, 2 medium, 1 resolved)
- **Threat graph** with 5 interconnected nodes
- **Dashboard metrics** with realistic values
- **AI responses** for common SIEM queries

## 🎨 Brand Theme

- **Primary Brand Color**: #0077CC (AutoSecOops blue)
- **Supporting Colors**: 
  - Critical: #ef4444 (red)
  - Warning: #f59e0b (orange)
  - Success: #10b981 (green)
  - Medium: #0077cc (brand blue)
- **Dark Theme**: Optimized for SOC environments
- **Consistent Branding**: AutoSecOops logo and colors throughout

## 📊 Data Sources

The application includes comprehensive mock data:

- **Security Alerts**: Critical, High, Medium, Low severity levels
- **Log Volume**: 24-hour time series data
- **Threat Types**: Malware, Phishing, DDoS, Intrusion attempts
- **User Activity**: Active users and failed login attempts
- **GeoIP Data**: Top attack sources by country
- **System Metrics**: Health, uptime, and performance data

## 🔧 Configuration

### Environment Variables
Create `.env` file:
```
REACT_APP_API_BASE_URL=http://localhost:3001/api
```

### Theme Customization
Edit `src/theme/theme.js` for color scheme changes.

### API Integration
Replace mock data in components with real API calls using the service layer in `src/services/api.js`.

## 🚀 Production Build

```bash
npm run build
```

Creates optimized production build in `build/` directory.

## 📱 Responsive Design

- **Mobile** (< 768px): Drawer sidebar, single column
- **Tablet** (768px - 1024px): Collapsible sidebar, 2-column grid
- **Desktop** (> 1024px): Full sidebar, 4-column grid

## 🔒 Security Features

- Role-based access control (RBAC)
- Session timeout configuration
- API key rotation settings
- Secure authentication flow (ready for implementation)
- Input validation and sanitization

## 📈 Performance

- Lazy loading of chart components
- Efficient re-rendering with React.memo
- Skeleton loaders for better UX
- Optimized bundle size
- CSS-in-JS with Chakra UI

## 🎯 Future Enhancements

- Real-time WebSocket integration
- Advanced threat intelligence feeds
- Machine learning anomaly detection
- GeoIP world map visualization
- PDF report generation
- Multi-tenant support
- Advanced query builder
- Integration with SIEM tools (Splunk, ELK)

## 📄 License

Proprietary - Educational Project

## 👥 Support

For technical support or feature requests, contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: December 2024  
**Status**: Production Ready
