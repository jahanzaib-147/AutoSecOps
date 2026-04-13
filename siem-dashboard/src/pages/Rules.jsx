import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Flex,
  Heading,
  HStack,
  Icon,
  IconButton,
  Input,
  Select,
  Stack,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useDisclosure,
  useToast,
  VStack,
  Badge,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  FormControl,
  FormLabel,
  Switch,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Divider,
} from '@chakra-ui/react';
import { MdAdd, MdDelete, MdEdit, MdSecurity, MdPlayArrow, MdSettings } from 'react-icons/md';
import { rulesAPI } from '../services/api';

const RuleModal = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    severity: 'medium',
    isEnabled: true,
    threshold: 1,
    timeWindow: 60,
    conditions: [{ field: 'message', operator: 'contains', value: '' }],
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        name: '',
        description: '',
        severity: 'medium',
        isEnabled: true,
        threshold: 1,
        timeWindow: 60,
        conditions: [{ field: 'message', operator: 'contains', value: '' }],
      });
    }
  }, [initialData, isOpen]);

  const handleAddCondition = () => {
    setFormData({
      ...formData,
      conditions: [...formData.conditions, { field: 'message', operator: 'contains', value: '' }],
    });
  };

  const handleRemoveCondition = (index) => {
    const newConditions = formData.conditions.filter((_, i) => i !== index);
    setFormData({ ...formData, conditions: newConditions });
  };

  const handleConditionChange = (index, field, value) => {
    const newConditions = [...formData.conditions];
    newConditions[index][field] = value;
    setFormData({ ...formData, conditions: newConditions });
  };

  const handleSubmit = () => {
    onSave(formData);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <ModalOverlay />
      <ModalContent bg="gray.800" color="white">
        <ModalHeader>{initialData ? 'Edit Rule' : 'Create New Rule'}</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <VStack spacing={4} align="stretch">
            <FormControl isRequired>
              <FormLabel fontSize="sm">Rule Name</FormLabel>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Brute Force Detection"
                bg="gray.700"
                border="none"
              />
            </FormControl>

            <FormControl>
              <FormLabel fontSize="sm">Description</FormLabel>
              <Input
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Briefly describe what this rule detects"
                bg="gray.700"
                border="none"
              />
            </FormControl>

            <Flex gap={4}>
              <FormControl>
                <FormLabel fontSize="sm">Severity</FormLabel>
                <Select
                  value={formData.severity}
                  onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                  bg="gray.700"
                  border="none"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </Select>
              </FormControl>
              <FormControl display="flex" alignItems="center" pt={8}>
                <FormLabel mb="0" fontSize="sm">
                  Enabled
                </FormLabel>
                <Switch
                  isChecked={formData.isEnabled}
                  onChange={(e) => setFormData({ ...formData, isEnabled: e.target.checked })}
                  colorScheme="brand"
                />
              </FormControl>
            </Flex>

            <Divider borderColor="gray.600" />

            <Heading size="xs" color="gray.400">
              Trigger Conditions (AND)
            </Heading>

            {formData.conditions.map((condition, index) => (
              <Flex key={index} gap={2} align="flex-end">
                <FormControl>
                  <FormLabel fontSize="xs">Field</FormLabel>
                  <Input
                    size="sm"
                    value={condition.field}
                    onChange={(e) => handleConditionChange(index, 'field', e.target.value)}
                    placeholder="e.g. source.ip"
                    bg="gray.700"
                    border="none"
                  />
                </FormControl>
                <FormControl>
                  <FormLabel fontSize="xs">Operator</FormLabel>
                  <Select
                    size="sm"
                    value={condition.operator}
                    onChange={(e) => handleConditionChange(index, 'operator', e.target.value)}
                    bg="gray.700"
                    border="none"
                  >
                    <option value="equals">Equals</option>
                    <option value="contains">Contains</option>
                    <option value="regex">Regex</option>
                    <option value="greater_than">Greater Than</option>
                    <option value="less_than">Less Than</option>
                  </Select>
                </FormControl>
                <FormControl>
                  <FormLabel fontSize="xs">Value</FormLabel>
                  <Input
                    size="sm"
                    value={condition.value}
                    onChange={(e) => handleConditionChange(index, 'value', e.target.value)}
                    placeholder="Value to match"
                    bg="gray.700"
                    border="none"
                  />
                </FormControl>
                {formData.conditions.length > 1 && (
                  <IconButton
                    icon={<MdDelete />}
                    size="sm"
                    colorScheme="red"
                    variant="ghost"
                    onClick={() => handleRemoveCondition(index)}
                  />
                )}
              </Flex>
            ))}

            <Button
              leftIcon={<MdAdd />}
              size="sm"
              variant="outline"
              colorScheme="brand"
              onClick={handleAddCondition}
              w="fit-content"
            >
              Add Condition
            </Button>

            <Divider borderColor="gray.600" />

            <Flex gap={4}>
              <FormControl>
                <FormLabel fontSize="sm">Threshold (Count)</FormLabel>
                <NumberInput
                  min={1}
                  value={formData.threshold}
                  onChange={(val) => setFormData({ ...formData, threshold: parseInt(val) })}
                >
                  <NumberInputField bg="gray.700" border="none" />
                  <NumberInputStepper>
                    <NumberIncrementStepper />
                    <NumberDecrementStepper />
                  </NumberInputStepper>
                </NumberInput>
                <Text fontSize="xs" color="gray.500" mt={1}>
                  Number of occurrences to trigger alert
                </Text>
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm">Time Window (Seconds)</FormLabel>
                <NumberInput
                  min={1}
                  value={formData.timeWindow}
                  onChange={(val) => setFormData({ ...formData, timeWindow: parseInt(val) })}
                >
                  <NumberInputField bg="gray.700" border="none" />
                  <NumberInputStepper>
                    <NumberIncrementStepper />
                    <NumberDecrementStepper />
                  </NumberInputStepper>
                </NumberInput>
                <Text fontSize="xs" color="gray.500" mt={1}>
                  Detect within this time frame
                </Text>
              </FormControl>
            </Flex>
          </VStack>
        </ModalBody>
        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={onClose}>
            Cancel
          </Button>
          <Button colorScheme="brand" onClick={handleSubmit}>
            {initialData ? 'Update Rule' : 'Create Rule'}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

const Rules = () => {
  const [rules, setRules] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRule, setSelectedRule] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  const fetchRules = async () => {
    setIsLoading(true);
    try {
      const resp = await rulesAPI.list();
      setRules(resp.data);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch rules',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRules();
  }, []);

  const handleSave = async (formData) => {
    try {
      if (selectedRule) {
        await rulesAPI.update(selectedRule._id, formData);
        toast({ title: 'Rule updated', status: 'success' });
      } else {
        await rulesAPI.create(formData);
        toast({ title: 'Rule created', status: 'success' });
      }
      onClose();
      fetchRules();
    } catch (error) {
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Failed to save rule',
        status: 'error',
      });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this rule?')) return;
    try {
      await rulesAPI.delete(id);
      toast({ title: 'Rule deleted', status: 'success' });
      fetchRules();
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to delete rule', status: 'error' });
    }
  };

  const getSeverityBadge = (severity) => {
    const colors = {
      critical: 'red',
      high: 'orange',
      medium: 'yellow',
      low: 'green',
    };
    return (
      <Badge colorScheme={colors[severity] || 'gray'} variant="solid">
        {severity.toUpperCase()}
      </Badge>
    );
  };

  return (
    <Box>
      <Flex justify="space-between" align="center" mb={6}>
        <HStack spacing={4}>
          <Icon as={MdSecurity} boxSize={8} color="brand.500" />
          <Heading size="lg">Rules Engine</Heading>
        </HStack>
        <Button
          leftIcon={<MdAdd />}
          colorScheme="brand"
          onClick={() => {
            setSelectedRule(null);
            onOpen();
          }}
        >
          Create Rule
        </Button>
      </Flex>

      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody p={0}>
          <Table variant="simple">
            <Thead bg="gray.700">
              <Tr>
                <Th color="gray.400">Rule Name</Th>
                <Th color="gray.400">Severity</Th>
                <Th color="gray.400">Conditions</Th>
                <Th color="gray.400">Threshold</Th>
                <Th color="gray.400">Status</Th>
                <Th color="gray.400" textAlign="right">
                  Actions
                </Th>
              </Tr>
            </Thead>
            <Tbody>
              {isLoading ? (
                <Tr>
                  <Td colSpan={6} textAlign="center" py={10}>
                    <Text color="gray.500">Loading rules...</Text>
                  </Td>
                </Tr>
              ) : rules.length === 0 ? (
                <Tr>
                  <Td colSpan={6} textAlign="center" py={10}>
                    <VStack spacing={2}>
                      <Text color="gray.500">No security rules found.</Text>
                      <Text fontSize="sm" color="gray.600">
                        Create rules to automatically generate alerts from logs.
                      </Text>
                    </VStack>
                  </Td>
                </Tr>
              ) : (
                rules.map((rule) => (
                  <Tr key={rule._id} _hover={{ bg: 'gray.750' }}>
                    <Td>
                      <VStack align="flex-start" spacing={0}>
                        <Text fontWeight="bold">{rule.name}</Text>
                        <Text fontSize="xs" color="gray.500">
                          {rule.description}
                        </Text>
                      </VStack>
                    </Td>
                    <Td>{getSeverityBadge(rule.severity)}</Td>
                    <Td>
                      <Text fontSize="xs" color="gray.400">
                        {rule.conditions?.length || 0} condition(s)
                      </Text>
                    </Td>
                    <Td>
                      <Text fontSize="xs">
                        {rule.threshold} in {rule.timeWindow}s
                      </Text>
                    </Td>
                    <Td>
                      <Badge colorScheme={rule.isEnabled ? 'green' : 'gray'} variant="outline">
                        {rule.isEnabled ? 'ACTIVE' : 'DISABLED'}
                      </Badge>
                    </Td>
                    <Td textAlign="right">
                      <HStack spacing={2} justify="flex-end">
                        <IconButton
                          icon={<MdEdit />}
                          aria-label="Edit Rule"
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setSelectedRule(rule);
                            onOpen();
                          }}
                        />
                        <IconButton
                          icon={<MdDelete />}
                          aria-label="Delete Rule"
                          size="sm"
                          variant="ghost"
                          colorScheme="red"
                          onClick={() => handleDelete(rule._id)}
                        />
                      </HStack>
                    </Td>
                  </Tr>
                ))
              )}
            </Tbody>
          </Table>
        </CardBody>
      </Card>

      <RuleModal
        isOpen={isOpen}
        onClose={onClose}
        onSave={handleSave}
        initialData={selectedRule}
      />
    </Box>
  );
};

export default Rules;
