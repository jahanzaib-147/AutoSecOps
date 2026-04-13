import React, { useState } from 'react';
import {
  Box,
  Card,
  CardBody,
  VStack,
  HStack,
  Text,
  Button,
  Input,
  Select,
  Icon,
  useToast,
  SimpleGrid,
  Badge,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Checkbox,
  Spinner,
  Alert,
  AlertIcon,
  FormControl,
  FormLabel,
  InputGroup,
  InputRightElement,
  IconButton,
} from '@chakra-ui/react';
import { 
  MdStorage, 
  MdAdd, 
  MdCheck, 
  MdClose, 
  MdVisibility, 
  MdVisibilityOff,
  MdRefresh,
  MdDownload,
} from 'react-icons/md';
import { companyAPI, systemAPI } from '../services/api';
import { useAuth } from '../auth/AuthContext';

const ConnectDatabase = () => {
  const toast = useToast();
  const { user } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState(null);
  const [isDownloadingBat, setIsDownloadingBat] = useState(false);
  const [systemHealth, setSystemHealth] = useState({ db: 'checking...', status: 'loading' });

  React.useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await systemAPI.getHealth();
        setSystemHealth(res.data);
      } catch (err) {
        setSystemHealth({ db: 'error', status: 'offline' });
      }
    };
    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  const [connections, setConnections] = useState([
    {
      id: 1,
      name: 'Production PostgreSQL',
      type: 'postgresql',
      host: 'prod-db.company.com',
      port: 5432,
      database: 'security_logs',
      status: 'connected',
      lastConnected: '2024-01-03 10:30:00',
    },
    {
      id: 2,
      name: 'Analytics MongoDB',
      type: 'mongodb',
      host: 'analytics.company.com',
      port: 27017,
      database: 'threat_intel',
      status: 'disconnected',
      lastConnected: '2024-01-02 15:45:00',
    },
  ]);

  const [newConnection, setNewConnection] = useState({
    name: '',
    type: 'postgresql',
    host: '',
    port: '',
    database: '',
    username: '',
    password: '',
    ssl: false,
  });

  const [previewTables, setPreviewTables] = useState([]);
  const [selectedTables, setSelectedTables] = useState(new Set());

  const mockTables = {
    postgresql: [
      { name: 'security_events', rows: 1250000, columns: ['id', 'timestamp', 'source_ip', 'event_type', 'severity'] },
      { name: 'user_activities', rows: 850000, columns: ['user_id', 'action', 'timestamp', 'resource'] },
      { name: 'network_logs', rows: 2100000, columns: ['src_ip', 'dst_ip', 'port', 'protocol', 'bytes'] },
      { name: 'alerts', rows: 45000, columns: ['alert_id', 'rule_id', 'severity', 'description', 'created_at'] },
    ],
    mongodb: [
      { name: 'threat_indicators', rows: 500000, columns: ['_id', 'ioc_type', 'value', 'confidence', 'created'] },
      { name: 'malware_samples', rows: 125000, columns: ['hash', 'family', 'detection_date', 'source'] },
      { name: 'vulnerability_scans', rows: 75000, columns: ['target', 'vulnerabilities', 'scan_date', 'severity'] },
    ],
    mysql: [
      { name: 'access_logs', rows: 950000, columns: ['id', 'user', 'timestamp', 'action', 'result'] },
      { name: 'system_metrics', rows: 3200000, columns: ['metric_name', 'value', 'timestamp', 'host'] },
    ],
  };

  const databaseTypes = [
    { value: 'postgresql', label: 'PostgreSQL' },
    { value: 'mysql', label: 'MySQL' },
    { value: 'mongodb', label: 'MongoDB' },
    { value: 'mssql', label: 'SQL Server' },
    { value: 'oracle', label: 'Oracle' },
  ];

  const handleTestConnection = async () => {
    if (!newConnection.host || !newConnection.database) {
      toast({
        title: 'Error',
        description: 'Host and database are required',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
      return;
    }

    setIsConnecting(true);
    setConnectionStatus(null);

    // Simulate connection test
    setTimeout(() => {
      const success = Math.random() > 0.3; // 70% success rate for demo
      
      if (success) {
        setConnectionStatus('success');
        setPreviewTables(mockTables[newConnection.type] || []);
        toast({
          title: 'Connection successful',
          description: 'Database connection established',
          status: 'success',
          duration: 3000,
          isClosable: true,
        });
      } else {
        setConnectionStatus('error');
        toast({
          title: 'Connection failed',
          description: 'Unable to connect to database. Please check your credentials.',
          status: 'error',
          duration: 3000,
          isClosable: true,
        });
      }
      
      setIsConnecting(false);
    }, 2000);
  };

  const handleSaveConnection = () => {
    if (connectionStatus !== 'success') {
      toast({
        title: 'Error',
        description: 'Please test the connection first',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
      return;
    }

    const connection = {
      id: Date.now(),
      ...newConnection,
      status: 'connected',
      lastConnected: new Date().toLocaleString(),
    };

    setConnections([...connections, connection]);
    setNewConnection({
      name: '',
      type: 'postgresql',
      host: '',
      port: '',
      database: '',
      username: '',
      password: '',
      ssl: false,
    });
    setConnectionStatus(null);
    setPreviewTables([]);
    setSelectedTables(new Set());

    toast({
      title: 'Connection saved',
      description: 'Database connection has been added successfully',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
  };

  const handleTableSelection = (tableName) => {
    const newSelected = new Set(selectedTables);
    if (newSelected.has(tableName)) {
      newSelected.delete(tableName);
    } else {
      newSelected.add(tableName);
    }
    setSelectedTables(newSelected);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'success';
      case 'disconnected': return 'gray';
      case 'error': return 'danger';
      default: return 'gray';
    }
  };

  return (
    <VStack align="stretch" spacing={6}>
      {/* Header */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <HStack justify="space-between" align="flex-start">
            <Icon as={MdStorage} boxSize={6} color="brand.500" />
            <HStack justify="space-between" flex={1} align="flex-start">
              <VStack align="flex-start" spacing={0}>
                <Text fontWeight="bold" fontSize="lg">
                  Database Connections
                </Text>
                <Text fontSize="xs" color="gray.400">
                  Connect your databases for security monitoring
                </Text>
              </VStack>

              {user?.role?.permissionKeys?.includes('ingestion:bat:download') && (
                <Button
                  leftIcon={<MdDownload />}
                  size="sm"
                  variant="outline"
                  isLoading={isDownloadingBat}
                  onClick={async () => {
                    setIsDownloadingBat(true);
                    try {
                      const res = await companyAPI.downloadIngestionBat();
                      const blob = new Blob([res.data], { type: 'application/octet-stream' });
                      const url = window.URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'autosecoops-ingestion.bat';
                      document.body.appendChild(a);
                      a.click();
                      a.remove();
                      window.URL.revokeObjectURL(url);
                      toast({
                        title: 'Downloaded',
                        description: 'Ingestion .bat downloaded. Share it with your company users.',
                        status: 'success',
                        duration: 3000,
                        isClosable: true,
                      });
                    } catch (err) {
                      toast({
                        title: 'Download failed',
                        description: err?.response?.data?.message || err.message || 'Unable to download .bat',
                        status: 'error',
                        duration: 3000,
                        isClosable: true,
                      });
                    } finally {
                      setIsDownloadingBat(false);
                    }
                  }}
                >
                  Download Ingestion .bat
                </Button>
              )}
            </HStack>
          </HStack>
        </CardBody>
      </Card>

      {/* Real System Database Connection */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <HStack justify="space-between" mb={4}>
            <Text fontWeight="bold">Main System Connectivity</Text>
            <Button size="xs" variant="ghost" leftIcon={<MdRefresh />} onClick={async () => {
              setSystemHealth({ ...systemHealth, db: 'checking...' });
              try { const res = await systemAPI.getHealth(); setSystemHealth(res.data); } catch(e) { setSystemHealth({db:'error'}); }
            }}>Refresh Status</Button>
          </HStack>
          <TableContainer>
            <Table size="sm">
              <Thead>
                <Tr borderBottom="1px solid" borderColor="gray.700">
                  <Th color="gray.400">Component</Th>
                  <Th color="gray.400">Connection String</Th>
                  <Th color="gray.400">Status</Th>
                </Tr>
              </Thead>
              <Tbody>
                <Tr borderBottom="1px solid" borderColor="gray.700">
                  <Td fontWeight="600">Core MongoDB (SIEM Store)</Td>
                  <Td fontFamily="mono" fontSize="xs">mongodb://localhost:27017/siem_dashboard</Td>
                  <Td>
                    <Badge variant={systemHealth.db === 'connected' ? 'success' : 'danger'}>
                      {systemHealth.db.toUpperCase()}
                    </Badge>
                  </Td>
                </Tr>
              </Tbody>
            </Table>
          </TableContainer>
          {systemHealth.db !== 'connected' && (
            <Alert status="error" mt={4} size="sm">
              <AlertIcon />
              <Text fontSize="xs">Database is unreachable. Please ensure MongoDB Server is running on your machine.</Text>
            </Alert>
          )}
        </CardBody>
      </Card>

      {/* Add New Connection */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <Text fontWeight="bold" mb={4}>Add New Connection</Text>
          
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} mb={6}>
            <FormControl>
              <FormLabel fontSize="sm">Connection Name</FormLabel>
              <Input
                placeholder="My Database"
                value={newConnection.name}
                onChange={(e) => setNewConnection({ ...newConnection, name: e.target.value })}
                bg="gray.700"
                border="1px solid"
                borderColor="gray.600"
              />
            </FormControl>

            <FormControl>
              <FormLabel fontSize="sm">Database Type</FormLabel>
              <Select
                value={newConnection.type}
                onChange={(e) => setNewConnection({ ...newConnection, type: e.target.value })}
                bg="gray.700"
                border="1px solid"
                borderColor="gray.600"
              >
                {databaseTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </Select>
            </FormControl>

            <FormControl>
              <FormLabel fontSize="sm">Host</FormLabel>
              <Input
                placeholder="localhost"
                value={newConnection.host}
                onChange={(e) => setNewConnection({ ...newConnection, host: e.target.value })}
                bg="gray.700"
                border="1px solid"
                borderColor="gray.600"
              />
            </FormControl>

            <FormControl>
              <FormLabel fontSize="sm">Port</FormLabel>
              <Input
                placeholder="5432"
                value={newConnection.port}
                onChange={(e) => setNewConnection({ ...newConnection, port: e.target.value })}
                bg="gray.700"
                border="1px solid"
                borderColor="gray.600"
              />
            </FormControl>

            <FormControl>
              <FormLabel fontSize="sm">Database Name</FormLabel>
              <Input
                placeholder="security_db"
                value={newConnection.database}
                onChange={(e) => setNewConnection({ ...newConnection, database: e.target.value })}
                bg="gray.700"
                border="1px solid"
                borderColor="gray.600"
              />
            </FormControl>

            <FormControl>
              <FormLabel fontSize="sm">Username</FormLabel>
              <Input
                placeholder="username"
                value={newConnection.username}
                onChange={(e) => setNewConnection({ ...newConnection, username: e.target.value })}
                bg="gray.700"
                border="1px solid"
                borderColor="gray.600"
              />
            </FormControl>

            <FormControl>
              <FormLabel fontSize="sm">Password</FormLabel>
              <InputGroup>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="password"
                  value={newConnection.password}
                  onChange={(e) => setNewConnection({ ...newConnection, password: e.target.value })}
                  bg="gray.700"
                  border="1px solid"
                  borderColor="gray.600"
                />
                <InputRightElement>
                  <IconButton
                    icon={showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                    size="sm"
                    variant="ghost"
                    onClick={() => setShowPassword(!showPassword)}
                  />
                </InputRightElement>
              </InputGroup>
            </FormControl>

            <FormControl>
              <FormLabel fontSize="sm">SSL Connection</FormLabel>
              <Checkbox
                isChecked={newConnection.ssl}
                onChange={(e) => setNewConnection({ ...newConnection, ssl: e.target.checked })}
              >
                Enable SSL
              </Checkbox>
            </FormControl>
          </SimpleGrid>

          {connectionStatus && (
            <Alert status={connectionStatus} mb={4}>
              <AlertIcon />
              {connectionStatus === 'success' 
                ? 'Connection successful! You can now select tables to import.'
                : 'Connection failed. Please check your credentials and try again.'
              }
            </Alert>
          )}

          <HStack spacing={3} mb={6}>
            <Button 
              leftIcon={isConnecting ? <Spinner size="sm" /> : <MdCheck />}
              onClick={handleTestConnection}
              isLoading={isConnecting}
              loadingText="Testing..."
            >
              Test Connection
            </Button>
            
            {connectionStatus === 'success' && (
              <Button leftIcon={<MdAdd />} onClick={handleSaveConnection}>
                Save Connection
              </Button>
            )}
          </HStack>

          {/* Table Preview */}
          {previewTables.length > 0 && (
            <Box>
              <Text fontWeight="bold" mb={3}>Available Tables</Text>
              <TableContainer>
                <Table size="sm">
                  <Thead>
                    <Tr borderBottom="1px solid" borderColor="gray.700">
                      <Th color="gray.400">Select</Th>
                      <Th color="gray.400">Table Name</Th>
                      <Th color="gray.400">Rows</Th>
                      <Th color="gray.400">Columns</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {previewTables.map(table => (
                      <Tr key={table.name} borderBottom="1px solid" borderColor="gray.700">
                        <Td>
                          <Checkbox
                            isChecked={selectedTables.has(table.name)}
                            onChange={() => handleTableSelection(table.name)}
                          />
                        </Td>
                        <Td fontWeight="600">{table.name}</Td>
                        <Td>{table.rows.toLocaleString()}</Td>
                        <Td>
                          <Text fontSize="xs" color="gray.400">
                            {table.columns.join(', ')}
                          </Text>
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </TableContainer>
              
              {selectedTables.size > 0 && (
                <Text fontSize="sm" color="brand.400" mt={2}>
                  {selectedTables.size} table(s) selected for import
                </Text>
              )}
            </Box>
          )}
        </CardBody>
      </Card>
    </VStack>
  );
};

export default ConnectDatabase;