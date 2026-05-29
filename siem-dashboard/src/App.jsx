import React from 'react';
import { ChakraProvider, Box, Flex } from '@chakra-ui/react';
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
import AskAI from './pages/AskAI';
import Rules from './pages/Rules';
import Login from './pages/Login';
import Register from './pages/Register';
import AuditTrail from './pages/AuditTrail';
import ThreatMap from './pages/ThreatMap';
import SystemHealth from './pages/SystemHealth';
import { AuthProvider, useAuth } from './auth/AuthContext';

function RequireAuth({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return null;
  if (!isAuthenticated)
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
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
            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* Core */}
            <Route path="/dashboard"        element={<Dashboard />} />
            <Route path="/custom-dashboard" element={<CustomDashboard />} />
            <Route path="/threat-map"       element={<ThreatMap />} />

            {/* Monitoring */}
            <Route path="/system-health"    element={<SystemHealth />} />
            <Route path="/logs"             element={<Logs />} />
            <Route path="/alerts"           element={<Alerts />} />
            <Route path="/reports"          element={<Reports />} />

            {/* Platform */}
            <Route path="/connect-database" element={<ConnectDatabase />} />
            <Route path="/ask-ai"           element={<AskAI />} />

            {/* System */}
            <Route path="/support"          element={<Support />} />
            <Route path="/settings"         element={<Settings />} />
            <Route path="/admin-settings"   element={<AdminSettings />} />
            <Route path="/rules"            element={<Rules />} />
            <Route path="/audit-trail"      element={<AuditTrail />} />

            {/* Fallback */}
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