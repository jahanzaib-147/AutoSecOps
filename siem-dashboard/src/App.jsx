import React from 'react';
import { ChakraProvider, Box, Flex } from '@chakra-ui/react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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

function App() {
  return (
    <ChakraProvider theme={theme}>
      <Router>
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
              </Routes>
            </Box>
          </Flex>
        </Flex>
      </Router>
    </ChakraProvider>
  );
}

export default App;