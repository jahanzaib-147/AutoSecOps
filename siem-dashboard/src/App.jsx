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
import { AuthProvider, useAuth } from './auth/AuthContext';

function RequireAuth({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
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
            '&::-webkit-scrollbar': {
              width: '8px',
            },
            '&::-webkit-scrollbar-track': {
              background: 'transparent',
            },
            '&::-webkit-scrollbar-thumb': {
              background: '#4A5568',
              borderRadius: '4px',
            },
            '&::-webkit-scrollbar-thumb:hover': {
              background: '#718096',
            },
          }}
        >
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/logs" element={<Logs />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/admin-settings" element={<AdminSettings />} />
            <Route path="/custom-dashboard" element={<CustomDashboard />} />
            <Route path="/connect-database" element={<ConnectDatabase />} />
            <Route path="/support" element={<Support />} />
            <Route path="/ask-ai" element={<AskAI />} />
            <Route path="/rules" element={<Rules />} />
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
            <Route path="/login" element={<Login />} />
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