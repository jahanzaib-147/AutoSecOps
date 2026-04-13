import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardBody,
  VStack,
  HStack,
  Text,
  Button,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Badge,
  Icon,
  useToast,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Input,
  Select,
  Spinner,
  Flex,
  FormControl,
  FormLabel,
} from '@chakra-ui/react';
import { MdSecurity, MdAdd, MdHistory, MdPerson } from 'react-icons/md';
import { auditAPI, userAPI } from '../services/api';

const AdminSettings = () => {
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  
  const [auditLogs, setAuditLogs] = useState([]);
  const [users, setUsers] = useState([]);
  
  const [isAuditLoading, setIsAuditLoading] = useState(true);
  const [isUsersLoading, setIsUsersLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    roleKey: 'analyst',
  });

  useEffect(() => {
    fetchAuditLogs();
    fetchUsers();
  }, []);

  const fetchAuditLogs = async () => {
    setIsAuditLoading(true);
    try {
      const res = await auditAPI.list();
      setAuditLogs(res.data || []);
    } catch (err) {
      toast({ title: 'Error loading audit logs', status: 'error' });
    } finally {
      setIsAuditLoading(false);
    }
  };

  const fetchUsers = async () => {
    setIsUsersLoading(true);
    try {
      const res = await userAPI.list();
      setUsers(res.data || []);
    } catch (err) {
      toast({ title: 'Error loading users', status: 'error' });
    } finally {
      setIsUsersLoading(false);
    }
  };

  const handleCreateUser = async () => {
    if (!newUser.name || !newUser.email || !newUser.password) {
      return toast({ title: 'Please fill all fields', status: 'warning' });
    }
    
    setIsCreating(true);
    try {
      await userAPI.createAnalyst(newUser);
      toast({ title: 'Analyst account created successfully', status: 'success' });
      onClose();
      fetchUsers();
      fetchAuditLogs();
      setNewUser({ name: '', email: '', password: '', roleKey: 'analyst' });
    } catch (e) {
      toast({
        title: 'Failed to create user',
        description: e?.response?.data?.error || 'Unknown error',
        status: 'error',
      });
    } finally {
      setIsCreating(false);
    }
  };

  const getActionColor = (action) => {
    if (action.includes('CREATED')) return 'green';
    if (action.includes('DELETED')) return 'red';
    if (action.includes('UPDATED')) return 'blue';
    return 'gray';
  };

  return (
    <VStack align="stretch" spacing={6}>
      <VStack align="flex-start" spacing={0}>
        <Text fontSize="2xl" fontWeight="bold">Admin Control Panel</Text>
        <Text color="gray.400">Manage analysts, roles, and system audit trails.</Text>
      </VStack>

      {/* User Management (Real Data) */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <HStack justify="space-between" mb={6}>
            <HStack>
              <Icon as={MdSecurity} boxSize={6} color="brand.400" />
              <VStack align="flex-start" spacing={0}>
                <Text fontWeight="bold">Organization Users</Text>
                <Text fontSize="xs" color="gray.400">Manage system access for analysts</Text>
              </VStack>
            </HStack>
            <Button size="sm" leftIcon={<MdAdd />} onClick={onOpen} colorScheme="blue">
              Create Analyst
            </Button>
          </HStack>

          {isUsersLoading ? (
            <Flex justify="center" py={10}><Spinner color="brand.500" /></Flex>
          ) : (
            <TableContainer>
              <Table size="sm">
                <Thead>
                  <Tr borderBottom="1px solid" borderColor="gray.700">
                    <Th color="gray.500">Name</Th>
                    <Th color="gray.500">Email</Th>
                    <Th color="gray.500">Role</Th>
                    <Th color="gray.500">Status</Th>
                    <Th color="gray.500">Created</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {users.map(u => (
                    <Tr key={u._id} borderBottom="1px solid" borderColor="gray.700" _hover={{ bg: 'gray.700' }}>
                      <Td fontWeight="bold" fontSize="sm">{u.name}</Td>
                      <Td fontSize="xs" color="gray.400">{u.email}</Td>
                      <Td>
                        <Badge colorScheme={u.roleId?.roleKey === 'admin' ? 'purple' : 'blue'}>
                          {u.roleId?.name || 'Unknown'}
                        </Badge>
                      </Td>
                      <Td><Badge colorScheme={u.status === 'active' ? 'green' : 'red'}>{u.status}</Badge></Td>
                      <Td fontSize="xs" color="gray.500">{new Date(u.createdAt).toLocaleDateString()}</Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableContainer>
          )}
        </CardBody>
      </Card>

      {/* System Audit Logs (REAL DATA) */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <HStack justify="space-between" mb={6}>
            <HStack>
              <Icon as={MdHistory} boxSize={6} color="brand.400" />
              <VStack align="flex-start" spacing={0}>
                <Text fontWeight="bold">System Audit Logs</Text>
                <Text fontSize="xs" color="gray.400">Tracking all administrative actions</Text>
              </VStack>
            </HStack>
            <Button size="xs" variant="ghost" onClick={fetchAuditLogs} leftIcon={<Icon as={MdHistory} />}>Refresh</Button>
          </HStack>

          {isAuditLoading ? (
            <Flex justify="center" py={10}><Spinner color="brand.500" /></Flex>
          ) : (
            <TableContainer>
              <Table size="sm">
                <Thead>
                  <Tr borderBottom="1px solid" borderColor="gray.700">
                    <Th color="gray.500">Timestamp</Th>
                    <Th color="gray.500">User</Th>
                    <Th color="gray.500">Action</Th>
                    <Th color="gray.500">Resource</Th>
                    <Th color="gray.500">IP Address</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {auditLogs.length > 0 ? auditLogs.map((log) => (
                    <Tr key={log._id} borderBottom="1px solid" borderColor="gray.700" _hover={{ bg: 'gray.700' }}>
                      <Td fontSize="xs" color="gray.400">
                        {new Date(log.timestamp).toLocaleString()}
                      </Td>
                      <Td>
                        <HStack spacing={2}>
                          <Icon as={MdPerson} color="gray.500" />
                          <VStack align="flex-start" spacing={0}>
                            <Text fontSize="xs" fontWeight="bold">{log.user_id?.name || 'Unknown'}</Text>
                            <Text fontSize="10px" color="gray.500">{log.user_id?.email || 'N/A'}</Text>
                          </VStack>
                        </HStack>
                      </Td>
                      <Td>
                        <Badge colorScheme={getActionColor(log.action)} fontSize="10px" variant="subtle">
                          {log.action}
                        </Badge>
                      </Td>
                      <Td fontSize="xs" fontWeight="500">{log.resource}</Td>
                      <Td fontSize="xs" color="gray.500" fontFamily="mono">{log.ipAddress || '127.0.0.1'}</Td>
                    </Tr>
                  )) : (
                    <Tr><Td colSpan={5} textAlign="center" py={4} color="gray.500">No audit logs found.</Td></Tr>
                  )}
                </Tbody>
              </Table>
            </TableContainer>
          )}
        </CardBody>
      </Card>

      {/* Create Analyst Modal */}
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent bg="gray.800" borderColor="gray.700">
          <ModalHeader>Create Analyst Account</ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel fontSize="sm">Full Name</FormLabel>
                <Input
                  value={newUser.name}
                  onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                  bg="gray.700" borderColor="gray.600"
                />
              </FormControl>
              
              <FormControl isRequired>
                <FormLabel fontSize="sm">Email Address</FormLabel>
                <Input
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                  bg="gray.700" borderColor="gray.600"
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel fontSize="sm">Initial Password</FormLabel>
                <Input
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                  bg="gray.700" borderColor="gray.600"
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel fontSize="sm">Role Level</FormLabel>
                <Select
                  value={newUser.roleKey}
                  onChange={(e) => setNewUser({...newUser, roleKey: e.target.value})}
                  bg="gray.700" borderColor="gray.600"
                >
                  <option value="analyst">Tier 1/2 Analyst</option>
                  <option value="viewer">Read-Only Viewer</option>
                  <option value="admin">Administrator</option>
                </Select>
              </FormControl>

              <Button 
                colorScheme="blue" 
                w="full" 
                mt={4} 
                onClick={handleCreateUser}
                isLoading={isCreating}
              >
                Create Account
              </Button>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </VStack>
  );
};

export default AdminSettings;