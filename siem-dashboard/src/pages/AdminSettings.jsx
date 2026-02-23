import React, { useState } from 'react';
import {
  Box,
  Card,
  CardBody,
  VStack,
  HStack,
  Text,
  Button,
  Switch,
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
  SimpleGrid,
} from '@chakra-ui/react';
import { MdSecurity, MdAdd, MdEdit, MdDelete } from 'react-icons/md';

const AdminSettings = () => {
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [editingRole, setEditingRole] = useState(null);

  const [roles, setRoles] = useState([
    {
      id: 1,
      name: 'Tier 1 Analyst',
      description: 'Basic monitoring and alert acknowledgment',
      permissions: {
        dashboard: true,
        logs: true,
        alerts: true,
        reports: false,
        settings: false,
        customDashboard: false,
        connectDatabase: false,
        adminSettings: false,
        support: true,
        askAi: true,
      },
    },
    {
      id: 2,
      name: 'Tier 2 Analyst',
      description: 'Advanced analysis and reporting',
      permissions: {
        dashboard: true,
        logs: true,
        alerts: true,
        reports: true,
        settings: false,
        customDashboard: true,
        connectDatabase: false,
        adminSettings: false,
        support: true,
        askAi: true,
      },
    },
    {
      id: 3,
      name: 'Tier 3 Analyst',
      description: 'Full access except admin functions',
      permissions: {
        dashboard: true,
        logs: true,
        alerts: true,
        reports: true,
        settings: true,
        customDashboard: true,
        connectDatabase: true,
        adminSettings: false,
        support: true,
        askAi: true,
      },
    },
    {
      id: 4,
      name: 'Administrator',
      description: 'Full system access',
      permissions: {
        dashboard: true,
        logs: true,
        alerts: true,
        reports: true,
        settings: true,
        customDashboard: true,
        connectDatabase: true,
        adminSettings: true,
        support: true,
        askAi: true,
      },
    },
  ]);

  const [newRole, setNewRole] = useState({
    name: '',
    description: '',
    permissions: {
      dashboard: false,
      logs: false,
      alerts: false,
      reports: false,
      settings: false,
      customDashboard: false,
      connectDatabase: false,
      adminSettings: false,
      support: false,
      askAi: false,
    },
  });

  const permissionLabels = {
    dashboard: 'Dashboard',
    logs: 'Logs',
    alerts: 'Alerts',
    reports: 'Reports',
    settings: 'Settings',
    customDashboard: 'Custom Dashboard',
    connectDatabase: 'Connect Database',
    adminSettings: 'Admin Settings',
    support: 'Support',
    askAi: 'Ask AI',
  };

  const handlePermissionToggle = (roleId, permission) => {
    setRoles(roles.map(role => 
      role.id === roleId 
        ? { ...role, permissions: { ...role.permissions, [permission]: !role.permissions[permission] } }
        : role
    ));
    
    toast({
      title: 'Permission updated',
      status: 'success',
      duration: 2000,
      isClosable: true,
    });
  };

  const handleAddRole = () => {
    if (!newRole.name.trim()) {
      toast({
        title: 'Error',
        description: 'Role name is required',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
      return;
    }

    const role = {
      id: Date.now(),
      ...newRole,
    };

    setRoles([...roles, role]);
    setNewRole({
      name: '',
      description: '',
      permissions: {
        dashboard: false,
        logs: false,
        alerts: false,
        reports: false,
        settings: false,
        customDashboard: false,
        connectDatabase: false,
        adminSettings: false,
        support: false,
        askAi: false,
      },
    });
    onClose();

    toast({
      title: 'Role created',
      status: 'success',
      duration: 2000,
      isClosable: true,
    });
  };

  const handleDeleteRole = (roleId) => {
    setRoles(roles.filter(role => role.id !== roleId));
    toast({
      title: 'Role deleted',
      status: 'success',
      duration: 2000,
      isClosable: true,
    });
  };

  return (
    <VStack align="stretch" spacing={6}>
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <HStack justify="space-between" mb={6}>
            <HStack>
              <Icon as={MdSecurity} boxSize={6} color="brand.500" />
              <VStack align="flex-start" spacing={0}>
                <Text fontWeight="bold" fontSize="lg">
                  Role-Based Access Control
                </Text>
                <Text fontSize="xs" color="gray.400">
                  Manage user roles and permissions
                </Text>
              </VStack>
            </HStack>
            <Button leftIcon={<MdAdd />} onClick={onOpen}>
              Add Role
            </Button>
          </HStack>

          <TableContainer>
            <Table size="sm">
              <Thead>
                <Tr borderBottom="1px solid" borderColor="gray.700">
                  <Th color="gray.400">Role</Th>
                  {Object.values(permissionLabels).map(label => (
                    <Th key={label} color="gray.400" textAlign="center">{label}</Th>
                  ))}
                  <Th color="gray.400">Actions</Th>
                </Tr>
              </Thead>
              <Tbody>
                {roles.map(role => (
                  <Tr key={role.id} borderBottom="1px solid" borderColor="gray.700">
                    <Td>
                      <VStack align="flex-start" spacing={1}>
                        <Text fontWeight="600" fontSize="sm">{role.name}</Text>
                        <Text fontSize="xs" color="gray.400">{role.description}</Text>
                      </VStack>
                    </Td>
                    {Object.keys(permissionLabels).map(permission => (
                      <Td key={permission} textAlign="center">
                        <Switch
                          isChecked={role.permissions[permission]}
                          onChange={() => handlePermissionToggle(role.id, permission)}
                          colorScheme="blue"
                          size="sm"
                        />
                      </Td>
                    ))}
                    <Td>
                      <HStack spacing={2}>
                        <Button size="xs" variant="ghost" leftIcon={<MdEdit />}>
                          Edit
                        </Button>
                        <Button 
                          size="xs" 
                          variant="ghost" 
                          colorScheme="red" 
                          leftIcon={<MdDelete />}
                          onClick={() => handleDeleteRole(role.id)}
                        >
                          Delete
                        </Button>
                      </HStack>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableContainer>
        </CardBody>
      </Card>

      {/* Add Role Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="xl">
        <ModalOverlay />
        <ModalContent bg="gray.800" borderColor="gray.700">
          <ModalHeader>Add New Role</ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <VStack spacing={4}>
              <Input
                placeholder="Role Name"
                value={newRole.name}
                onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                bg="gray.700"
                border="1px solid"
                borderColor="gray.600"
              />
              <Input
                placeholder="Description"
                value={newRole.description}
                onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
                bg="gray.700"
                border="1px solid"
                borderColor="gray.600"
              />
              
              <Box w="100%">
                <Text fontWeight="600" mb={3}>Permissions</Text>
                <SimpleGrid columns={2} spacing={3}>
                  {Object.entries(permissionLabels).map(([key, label]) => (
                    <HStack key={key} justify="space-between">
                      <Text fontSize="sm">{label}</Text>
                      <Switch
                        isChecked={newRole.permissions[key]}
                        onChange={(e) => setNewRole({
                          ...newRole,
                          permissions: { ...newRole.permissions, [key]: e.target.checked }
                        })}
                        colorScheme="blue"
                        size="sm"
                      />
                    </HStack>
                  ))}
                </SimpleGrid>
              </Box>

              <HStack spacing={3} w="100%" justify="flex-end">
                <Button variant="ghost" onClick={onClose}>Cancel</Button>
                <Button onClick={handleAddRole}>Create Role</Button>
              </HStack>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </VStack>
  );
};

export default AdminSettings;