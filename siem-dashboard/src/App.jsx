import React from 'react';
import { ChakraProvider, Box, Flex, Text, VStack } from '@chakra-ui/react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import theme from './theme/theme';
import Sidebar from './components/Layout/Sidebar';
import TopBar from './components/Layout/TopBar';
import Dashboard from './pages/Dashboard';
import Logs from './pages/Logs';
import Alerts from './pages/Alerts';
import Settings from './pages/Settings';
import Reports from './pages/Reports';
import AdminSettings from './pages/AdminSettings';
import CustomDashboard from './pages/CustomDashboard';
import ConnectDatabase from './pages/ConnectDatabase';
import Support from './pages/Support';
import VirusTotalScan from './pages/VirusTotalScan';
import Rules from './pages/Rules';
import Login from './pages/Login';
import Register from './pages/Register';
import AuditTrail from './pages/AuditTrail';
import ThreatMap from './pages/ThreatMap';
import SystemHealth from './pages/SystemHealth';
import Playbooks from './pages/Playbooks';
import Assets from './pages/Assets';
import AskAI from './pages/AskAI';
import { AuthProvider, useAuth } from './auth/AuthContext';
import { usePermissions, PERMISSIONS } from './auth/usePermissions';

function RequireAuth({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  if (isLoading) return null;
  if (!isAuthenticated)
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return children;
}

function RequirePermission({ permission, children }) {
  const { can } = usePermissions();
  if (!can(permission)) {
    return (
      <VStack h="60vh" justify="center" spacing={3}>
        <Text fontSize="4xl">🔒</Text>
        <Text fontSize="lg" fontWeight="bold" color="white">Access Denied</Text>
        <Text fontSize="sm" color="gray.400">You don't have permission to view this page.</Text>
        <Text fontSize="xs" color="gray.600" fontFamily="mono">Required: {permission}</Text>
      </VStack>
    );
  }
  return children;
}

function AppShell() {
  return (
    <Flex h="100vh" overflow="hidden" bg="gray.900">
      <Sidebar />
      <Flex direction="column" flex={1} overflow="hidden">
        <TopBar />
        <Box
          flex={1}
          overflow="auto"
          bg="gray.900"
          p={6}
          css={{
            '&::-webkit-scrollbar': { width: '6px' },
            '&::-webkit-scrollbar-track': { background: 'transparent' },
            '&::-webkit-scrollbar-thumb': { background: '#2d3348', borderRadius: '3px' },
            '&::-webkit-scrollbar-thumb:hover': { background: '#3b4155' },
          }}
        >
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* All authenticated users */}
            <Route path="/dashboard"        element={<Dashboard />} />
            <Route path="/threat-map"       element={<ThreatMap />} />
            <Route path="/system-health"    element={<SystemHealth />} />
            <Route path="/support"          element={<RequirePermission permission={PERMISSIONS.SUPPORT_WRITE}><Support /></RequirePermission>} />

            {/* logs:read */}
            <Route path="/logs"             element={<RequirePermission permission={PERMISSIONS.LOGS_READ}><Logs /></RequirePermission>} />

            {/* assets:read */}
            <Route path="/assets"           element={<RequirePermission permission={PERMISSIONS.ASSETS_READ}><Assets /></RequirePermission>} />

            {/* alerts:read */}
            <Route path="/alerts"           element={<RequirePermission permission={PERMISSIONS.ALERTS_READ}><Alerts /></RequirePermission>} />

            {/* dashboards:read */}
            <Route path="/custom-dashboard" element={<RequirePermission permission={PERMISSIONS.DASHBOARDS_READ}><CustomDashboard /></RequirePermission>} />

            {/* reports:read */}
            <Route path="/reports"          element={<RequirePermission permission={PERMISSIONS.REPORTS_READ}><Reports /></RequirePermission>} />

            {/* askai:read */}
            <Route path="/ask-ai"           element={<RequirePermission permission={PERMISSIONS.ASKAI_READ}><AskAI /></RequirePermission>} />

            {/* rules:read - L2 and above */}
            <Route path="/rules"            element={<RequirePermission permission={PERMISSIONS.RULES_READ}><Rules /></RequirePermission>} />

            {/* playbooks */}
            <Route path="/playbooks"        element={<RequirePermission permission={PERMISSIONS.ALERTS_READ}><Playbooks /></RequirePermission>} />

            {/* audit:read - L3 and admin */}
            <Route path="/audit-trail"      element={<RequirePermission permission={PERMISSIONS.AUDIT_READ}><AuditTrail /></RequirePermission>} />

            {/* settings:read */}
            <Route path="/settings"         element={<RequirePermission permission={PERMISSIONS.SETTINGS_READ}><Settings /></RequirePermission>} />
            <Route path="/virustotal"        element={<RequirePermission permission={PERMISSIONS.LOGS_READ}><VirusTotalScan /></RequirePermission>} />

            {/* Admin only */}
            <Route path="/admin-settings"   element={<RequirePermission permission={PERMISSIONS.USERS_WRITE}><AdminSettings /></RequirePermission>} />
            <Route path="/connect-database" element={<RequirePermission permission={PERMISSIONS.USERS_WRITE}><ConnectDatabase /></RequirePermission>} />

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Box>
      </Flex>
    </Flex>
  );
}

function App() {
  return (
    <ChakraProvider theme={theme}>
      <Router>
        <AuthProvider>
          <Routes>
            <Route path="/login"    element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/*"
              element={
                <RequireAuth>
                  <AppShell />
                </RequireAuth>
              }
            />
          </Routes>
        </AuthProvider>
      </Router>
    </ChakraProvider>
  );
}

export default App;