import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardBody,
  VStack,
  HStack,
  Text,
  Badge,
  Button,
  Icon,
  Skeleton,
  SimpleGrid,
  useToast,
} from '@chakra-ui/react';
import {
  MdWarning,
  MdCheckCircle,
  MdClose,
  MdTimelapse,
  MdInfo,
} from 'react-icons/md';

const AlertCard = ({ alert, onAcknowledge, onResolve }) => {
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleAcknowledge = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));
      toast({
        title: 'Alert acknowledged',
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
      onAcknowledge(alert.id);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to acknowledge alert',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResolve = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));
      toast({
        title: 'Alert resolved',
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
      onResolve(alert.id);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to resolve alert',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const severityColors = {
    critical: { bg: 'danger', text: 'CRITICAL' },
    high: { bg: 'warning', text: 'HIGH' },
    medium: { bg: 'brand.500', text: 'MEDIUM' },
    low: { bg: 'success', text: 'LOW' },
  };

  const severity = severityColors[alert.severity] || severityColors.low;

  return (
    <Card
      bg="gray.800"
      borderColor="gray.700"
      border="1px solid"
      w="100%"
      borderLeftWidth="4px"
      borderLeftColor={severity.bg}
      transition="all 0.3s"
      _hover={{ boxShadow: '0 0 20px rgba(0, 0, 0, 0.3)' }}
    >
      <CardBody>
        <VStack align="stretch" spacing={3}>
          {/* Header */}
          <HStack justify="space-between" align="flex-start">
            <HStack align="flex-start" spacing={3} flex={1}>
              <Icon
                as={alert.severity === 'critical' ? MdWarning : MdInfo}
                boxSize={6}
                color={severity.bg}
                mt={1}
                flexShrink={0}
              />
              <VStack align="flex-start" spacing={1} flex={1}>
                <HStack spacing={2} wrap="wrap">
                  <Text fontWeight="bold" fontSize="sm">
                    {alert.title}
                  </Text>
                  <Badge
                    variant={alert.severity}
                    fontSize="xs"
                  >
                    {severity.text}
                  </Badge>
                  {alert.acknowledged && (
                    <Badge bg="gray.600" color="white" fontSize="xs">
                      <HStack spacing={1}>
                        <Icon as={MdCheckCircle} boxSize={3} />
                        <Text>Acknowledged</Text>
                      </HStack>
                    </Badge>
                  )}
                </HStack>
                <Text fontSize="xs" color="gray.400">
                  {alert.description}
                </Text>
              </VStack>
            </HStack>

            {!alert.resolved && (
              <Button
                size="xs"
                variant="ghost"
                color="gray.400"
                _hover={{ color: 'gray.200', bg: 'gray.700' }}
                onClick={() => handleResolve()}
                isLoading={isLoading}
              >
                <Icon as={MdClose} />
              </Button>
            )}
          </HStack>

          {/* Details */}
          <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} spacing={2}>
            <Box>
              <Text fontSize="xs" color="gray.500">Source</Text>
              <Text fontSize="xs" fontFamily="mono" color="brand.400">
                {alert.source}
              </Text>
            </Box>
            <Box>
              <Text fontSize="xs" color="gray.500">Destination</Text>
              <Text fontSize="xs" fontFamily="mono" color="gray.300">
                {alert.destination}
              </Text>
            </Box>
            <Box>
              <Text fontSize="xs" color="gray.500">Detection Time</Text>
              <Text fontSize="xs" color="gray.300">
                {new Date(alert.timestamp).toLocaleString()}
              </Text>
            </Box>
            <Box>
              <Text fontSize="xs" color="gray.500">Rule ID</Text>
              <Text fontSize="xs" fontFamily="mono" color="gray.300">
                {alert.ruleId}
              </Text>
            </Box>
          </SimpleGrid>

          {/* Action Buttons */}
          <HStack spacing={2} pt={2}>
            {!alert.acknowledged && (
              <Button
                size="xs"
                variant="solid"
                leftIcon={<MdCheckCircle />}
                onClick={handleAcknowledge}
                isLoading={isLoading}
              >
                Acknowledge
              </Button>
            )}
            {!alert.resolved && (
              <Button
                size="xs"
                variant="ghost"
                leftIcon={<MdClose />}
                onClick={handleResolve}
                isLoading={isLoading}
              >
                Resolve
              </Button>
            )}
            {alert.resolved && (
              <Badge bg="gray.600" color="white" fontSize="xs">
                Resolved
              </Badge>
            )}
          </HStack>
        </VStack>
      </CardBody>
    </Card>
  );
};

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('active');
  const toast = useToast();

  // Mock data generation
  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      const mockAlerts = [
        {
          id: 1,
          title: 'Multiple Failed Authentication Attempts',
          description: 'Brute force attack detected on SSH port 22',
          severity: 'critical',
          source: '203.0.113.42',
          destination: '192.168.1.100',
          timestamp: new Date(Date.now() - 5 * 60000),
          ruleId: 'RULE-001',
          acknowledged: true,
          resolved: false,
        },
        {
          id: 2,
          title: 'SQL Injection Attempt Blocked',
          description: 'Malicious SQL query detected in web form submission',
          severity: 'high',
          source: '198.51.100.89',
          destination: '10.0.0.50',
          timestamp: new Date(Date.now() - 15 * 60000),
          ruleId: 'RULE-042',
          acknowledged: false,
          resolved: false,
        },
        {
          id: 3,
          title: 'Unusual Outbound Connection',
          description: 'High-volume data transfer to suspicious destination',
          severity: 'high',
          source: '192.168.1.50',
          destination: '203.0.113.99',
          timestamp: new Date(Date.now() - 30 * 60000),
          ruleId: 'RULE-087',
          acknowledged: false,
          resolved: false,
        },
        {
          id: 4,
          title: 'Cross-Site Scripting (XSS) Detected',
          description: 'Potential XSS payload detected in HTTP request',
          severity: 'medium',
          source: '192.168.100.200',
          destination: '10.0.0.80',
          timestamp: new Date(Date.now() - 45 * 60000),
          ruleId: 'RULE-056',
          acknowledged: true,
          resolved: false,
        },
        {
          id: 5,
          title: 'Port Scan Detected',
          description: 'Sequential port scan from single source IP',
          severity: 'medium',
          source: '172.16.0.25',
          destination: '192.168.1.0/24',
          timestamp: new Date(Date.now() - 60 * 60000),
          ruleId: 'RULE-012',
          acknowledged: false,
          resolved: false,
        },
        {
          id: 6,
          title: 'Suspicious File Upload',
          description: 'Executable file uploaded to document directory',
          severity: 'high',
          source: '192.168.1.75',
          destination: '10.0.0.45',
          timestamp: new Date(Date.now() - 2 * 60 * 60000),
          ruleId: 'RULE-098',
          acknowledged: true,
          resolved: true,
        },
        {
          id: 7,
          title: 'Unusual Database Access Pattern',
          description: 'Abnormal query frequency and resource consumption',
          severity: 'medium',
          source: '192.168.1.120',
          destination: '10.0.0.25',
          timestamp: new Date(Date.now() - 3 * 60 * 60000),
          ruleId: 'RULE-073',
          acknowledged: false,
          resolved: false,
        },
        {
          id: 8,
          title: 'DDoS Attack Detected',
          description: 'High volume of requests from multiple sources',
          severity: 'critical',
          source: 'Multiple IPs',
          destination: '192.168.1.10',
          timestamp: new Date(Date.now() - 4 * 60 * 60000),
          ruleId: 'RULE-002',
          acknowledged: false,
          resolved: true,
        },
      ];

      setAlerts(mockAlerts);
      setIsLoading(false);
    }, 500);
  }, []);

  const handleAcknowledge = (alertId) => {
    setAlerts(
      alerts.map((alert) =>
        alert.id === alertId ? { ...alert, acknowledged: true } : alert
      )
    );
  };

  const handleResolve = (alertId) => {
    setAlerts(
      alerts.map((alert) =>
        alert.id === alertId ? { ...alert, resolved: true } : alert
      )
    );
  };

  const filteredAlerts = alerts.filter((alert) => {
    if (filter === 'critical') return alert.severity === 'critical';
    if (filter === 'active') return !alert.resolved;
    if (filter === 'unacknowledged') return !alert.acknowledged && !alert.resolved;
    if (filter === 'resolved') return alert.resolved;
    return true;
  });

  const statistics = {
    total: alerts.length,
    critical: alerts.filter((a) => a.severity === 'critical' && !a.resolved).length,
    unacknowledged: alerts.filter((a) => !a.acknowledged && !a.resolved).length,
    active: alerts.filter((a) => !a.resolved).length,
  };

  return (
    <VStack align="stretch" spacing={6} w="100%" maxW="1200px" mx="auto">
      {/* Statistics Cards */}
      <SimpleGrid columns={{ base: 2, sm: 4 }} spacing={4}>
        <Card
          bg="gray.800"
          borderColor={filter === 'active' ? 'brand.500' : 'gray.700'}
          border="1px solid"
          cursor="pointer"
          onClick={() => setFilter('active')}
          transition="all 0.2s"
          _hover={{ borderColor: 'brand.500' }}
        >
          <CardBody>
            <VStack spacing={2}>
              <Icon as={MdTimelapse} boxSize={6} color="brand.500" />
              <Box textAlign="center">
                <Text fontSize="2xl" fontWeight="bold">
                  {statistics.active}
                </Text>
                <Text fontSize="xs" color="gray.400">
                  Active
                </Text>
              </Box>
            </VStack>
          </CardBody>
        </Card>

        <Card
          bg="gray.800"
          borderColor={filter === 'critical' ? 'danger' : 'gray.700'}
          border="1px solid"
          cursor="pointer"
          onClick={() => setFilter('critical')}
          transition="all 0.2s"
          _hover={{ borderColor: 'danger' }}
        >
          <CardBody>
            <VStack spacing={2}>
              <Icon as={MdWarning} boxSize={6} color="danger" />
              <Box textAlign="center">
                <Text fontSize="2xl" fontWeight="bold" color="danger">
                  {statistics.critical}
                </Text>
                <Text fontSize="xs" color="gray.400">
                  Critical
                </Text>
              </Box>
            </VStack>
          </CardBody>
        </Card>

        <Card
          bg="gray.800"
          borderColor={filter === 'unacknowledged' ? 'warning' : 'gray.700'}
          border="1px solid"
          cursor="pointer"
          onClick={() => setFilter('unacknowledged')}
          transition="all 0.2s"
          _hover={{ borderColor: 'warning' }}
        >
          <CardBody>
            <VStack spacing={2}>
              <Icon as={MdInfo} boxSize={6} color="warning" />
              <Box textAlign="center">
                <Text fontSize="2xl" fontWeight="bold" color="warning">
                  {statistics.unacknowledged}
                </Text>
                <Text fontSize="xs" color="gray.400">
                  Unacknowledged
                </Text>
              </Box>
            </VStack>
          </CardBody>
        </Card>

        <Card
          bg="gray.800"
          borderColor={filter === 'resolved' ? 'success' : 'gray.700'}
          border="1px solid"
          cursor="pointer"
          onClick={() => setFilter('resolved')}
          transition="all 0.2s"
          _hover={{ borderColor: 'success' }}
        >
          <CardBody>
            <VStack spacing={2}>
              <Icon as={MdCheckCircle} boxSize={6} color="success" />
              <Box textAlign="center">
                <Text fontSize="2xl" fontWeight="bold" color="success">
                  {alerts.filter((a) => a.resolved).length}
                </Text>
                <Text fontSize="xs" color="gray.400">
                  Resolved
                </Text>
              </Box>
            </VStack>
          </CardBody>
        </Card>
      </SimpleGrid>

      {/* Alerts List */}
      <Box>
        <HStack mb={4}>
          <Text fontWeight="bold" fontSize="lg">
            {filter.charAt(0).toUpperCase() + filter.slice(1)} Alerts
          </Text>
          <Badge bg="gray.700" color="gray.300">
            {filteredAlerts.length}
          </Badge>
        </HStack>

        {isLoading ? (
          <VStack spacing={3}>
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} h="150px" w="100%" />
            ))}
          </VStack>
        ) : filteredAlerts.length > 0 ? (
          <VStack spacing={3}>
            {filteredAlerts.map((alert) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                onAcknowledge={handleAcknowledge}
                onResolve={handleResolve}
              />
            ))}
          </VStack>
        ) : (
          <Card bg="gray.800" borderColor="gray.700" border="1px solid" w="100%">
            <CardBody textAlign="center" py={12}>
              <Icon as={MdCheckCircle} boxSize={12} color="success" mb={4} />
              <Text fontSize="lg" fontWeight="bold" mb={2}>
                No alerts found
              </Text>
              <Text fontSize="sm" color="gray.400">
                {filter === 'active'
                  ? 'Great! No active alerts at the moment.'
                  : filter === 'resolved'
                  ? 'No resolved alerts found.'
                  : 'No alerts match your filters.'}
              </Text>
            </CardBody>
          </Card>
        )}
      </Box>
    </VStack>
  );
};

export default Alerts;
