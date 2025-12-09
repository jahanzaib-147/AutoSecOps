# AutoSecOops — SIEM Dashboard

This repository contains the AutoSecOops SIEM dashboard — a React + Chakra UI single-page application with in-app mock APIs for local development and demo purposes.

Quick start (local):

1. Install dependencies
```
npm install
```

2. Run the development server
```
npm start
```

3. Build for production
```
npm run build
```

Deployment notes
- This app uses client-side routing (React Router). If you deploy to Netlify, add a `_redirects` file or `netlify.toml` to ensure deep links resolve to `index.html`:

`public/_redirects` contents:
```
/*    /index.html   200
```

Pushing to GitHub
1. Initialize a git repo and make the first commit (example commands below).
2. Create a remote repo on GitHub (via web UI or `gh repo create`).
3. Push the code to the remote.

If you want, I can run through these steps for you or create the remote via the GitHub CLI if you have `gh` installed and authorize it.

License
MIT (See bundled licenses in the `build/` folder for third-party attributions)
# SIEM Dashboard

A professional Security Information and Event Management (SIEM) dashboard built with React.js and Chakra UI, featuring a dark theme similar to Splunk.

## Features

### Layout & Navigation
- **Sidebar Navigation** - Quick access to Dashboard, Logs, Alerts, and Settings
- **Top Bar** - Search functionality and user profile management
- **Responsive Design** - Fully responsive on mobile, tablet, and desktop

### Dashboard
- **Key Metrics Cards** - Display log volume, active alerts, unique sources, and system health
- **Log Volume Chart** - 24-hour event ingestion visualization using line charts
- **Alert Severity Distribution** - Pie chart showing severity breakdown (Critical, High, Medium, Low)
- **Top Attack Sources** - GeoIP-based display of most active source IPs

### Logs
- **Data Table** - Comprehensive log list with sortable columns
- **Advanced Filtering** - Filter by source IP, severity level, and time range
- **Search Functionality** - Real-time search across source, event, and message fields
- **Pagination** - Navigate through large datasets efficiently

### Alerts
- **Alert Cards** - Detailed view of each alert with color-coded severity
- **Status Tracking** - Acknowledge and resolve alerts with real-time updates
- **Alert Statistics** - Quick overview of critical, active, and unacknowledged alerts
- **Filter Views** - Switch between active, critical, resolved, and unacknowledged alerts

### Settings
- **General Settings** - Timezone, date format, items per page configuration
- **Notifications** - Email alerts and daily digest preferences
- **Security** - Session timeout, MFA, and API key rotation settings
- **Appearance** - Theme selection and compact mode toggle
- **API Configuration** - API base URL and timeout settings

## Theme & Design

- **Dark Theme** - Professional dark color scheme optimized for SOC environments
- **Chakra UI Components** - Leverages Chakra UI for consistent, accessible UI
- **Custom Styling** - Extended theme with SIEM-specific color palette
- **Accessibility** - WCAG compliant with proper contrast ratios and keyboard navigation

## Tech Stack

- **React 18** - Modern UI library
- **React Router v6** - Client-side routing
- **Chakra UI** - Component library with dark mode support
- **Recharts** - Data visualization (line charts, pie charts)
- **Axios** - HTTP client for API integration
- **Framer Motion** - Animation library (integrated via Chakra UI)
- **React Icons** - Icon library (Material Design icons)

## Project Structure

```
siem-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Layout/
│   │       ├── Sidebar.js
│   │       └── TopBar.js
│   ├── pages/
│   │   ├── Dashboard.js
│   │   ├── Logs.js
│   │   ├── Alerts.js
│   │   └── Settings.js
│   ├── services/
│   │   └── api.js
│   ├── theme/
│   │   └── theme.js
│   ├── App.js
│   └── index.js
├── package.json
├── .gitignore
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **Clone or extract the repository:**
   ```bash
   cd g:\FYP SIEM\siem-dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables (optional):**
   Create a `.env` file in the project root:
   ```
   REACT_APP_API_BASE_URL=http://localhost:3001/api
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```

   The application will open at `http://localhost:3000`

## API Integration

The dashboard is configured to work with REST API endpoints. Replace the placeholder endpoints in `src/services/api.js` with your actual backend API:

```javascript
// Example endpoints
GET /api/dashboard/summary        // Dashboard metrics
GET /api/dashboard/log-volume     // Log volume chart data
GET /api/dashboard/top-sources    // Top attack sources
GET /api/dashboard/severity-distribution  // Alert severity breakdown
GET /api/logs                     // List logs with pagination
GET /api/alerts                   // List alerts
POST /api/alerts/:id/acknowledge  // Acknowledge alert
POST /api/alerts/:id/resolve      // Resolve alert
```

## Mock Data

The application includes mock data generators for development/demo purposes. Replace these with real API calls when connecting to your backend:

- Dashboard metrics load with 500ms delay
- Logs table contains 127 mock entries with filtering
- Alerts page has 8 predefined alerts with various severity levels

## Customization

### Color Scheme

Edit `src/theme/theme.js` to customize colors:

```javascript
colors: {
  brand: {
    500: '#0ea5e9',  // Primary brand color
    600: '#0284c7',  // Hover state
    700: '#0369a1',  // Active state
  },
  danger: '#ef4444',     // Critical severity
  warning: '#f59e0b',    // High severity
  success: '#10b981',    // Low severity
}
```

### API Configuration

Update the API base URL in `.env`:
```
REACT_APP_API_BASE_URL=http://your-api-server:port/api
```

### Page Layout

Modify component spacing and responsive breakpoints in the component files (e.g., `columns={{ base: 1, md: 2, lg: 4 }}`).

## Responsive Design

The dashboard is fully responsive:

- **Mobile** (< 768px) - Drawer sidebar, single column layout
- **Tablet** (768px - 1024px) - Sidebar collapse, 2-column grid
- **Desktop** (> 1024px) - Full sidebar, 4-column grid

## Performance Optimizations

- Lazy loading of chart components
- Efficient re-rendering with React.memo
- CSS scrollbar customization for smooth scrolling
- Skeleton loaders for loading states

## Accessibility Features

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- High contrast dark theme
- Focus indicators on interactive elements

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Troubleshooting

### Port 3000 already in use
```bash
PORT=3001 npm start
```

### API connection errors
- Ensure your backend server is running
- Check `REACT_APP_API_BASE_URL` in `.env`
- Verify CORS settings on your backend

### Styling issues
- Clear browser cache: `Ctrl+Shift+Delete`
- Rebuild the project: `npm run build`

## Future Enhancements

- Real-time alert notifications using WebSockets
- User authentication with JWT tokens
- Advanced charting with D3.js
- GeoIP world map visualization
- Dark/Light theme toggle
- Export reports to PDF
- Role-based access control (RBAC)
- Data caching with React Query
- Performance monitoring

## Security Considerations

- Implement HTTPS in production
- Add CSRF protection
- Validate all API responses
- Implement rate limiting
- Use secure session management
- Sanitize user input
- Keep dependencies updated

## License

Proprietary - Educational Project

## Support

For issues or feature requests, please contact the development team.

---

**Version:** 1.0.0  
**Last Updated:** December 2025
