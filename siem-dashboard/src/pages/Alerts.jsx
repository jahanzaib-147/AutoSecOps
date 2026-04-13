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
import { alertsAPI, userAPI } from '../services/api';
import { useAuth } from '../auth/AuthContext';
import { Select } from '@chakra-ui/react';

const AlertCard = ({ alert, onAcknowledge, onResolve, onAssign, analysts }) => {
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleAcknowledge = async () => {
    setIsLoading(true);
    try {
      await onAcknowledge(alert._id || alert.id);
      toast({
        title: 'Alert acknowledged',
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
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
      await onResolve(alert._id || alert.id);
      toast({
        title: 'Alert resolved',
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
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
                {alert?.source?.ip || alert.source}
              </Text>
            </Box>
            <Box>
              <Text fontSize="xs" color="gray.500">Destination</Text>
              <Text fontSize="xs" fontFamily="mono" color="gray.300">
                {alert?.destination?.ip || alert.destination}
              </Text>
            </Box>
            <Box>
              <Text fontSize="xs" color="gray.500">Detection Time</Text>
              <Text fontSize="xs" color="gray.300">
                {new Date(alert.timestamp || Date.now()).toLocaleString()}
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
          <HStack spacing={4} pt={2} align="center" wrap="wrap">
            <HStack spacing={2}>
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
            </HStack>

            {!alert.resolved && analysts.length > 0 && (
              <HStack spacing={2}>
                <Text fontSize="xs" color="gray.500">Assign To:</Text>
                <Select
                  size="xs"
                  w="150px"
                  placeholder={alert.assigneeId ? "Change Assignee" : "Select Analyst"}
                  defaultValue={alert.assigneeId || ''}
                  bg="gray.700"
                  borderColor="gray.600"
                  onChange={(e) => onAssign(alert._id || alert.id, e.target.value)}
                >
                  {analysts.map(u => (
                    <option key={u._id} value={u._id} style={{ backgroundColor: '#2D3748' }}>
                      {u.name} ({u.roleId?.roleKey || 'analyst'})
                    </option>
                  ))}
                </Select>
              </HStack>
            )}

            {alert.assigneeId && (
              <Badge colorScheme="purple" variant="outline" fontSize="10px">
                Assigned
              </Badge>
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
  const [analysts, setAnalysts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('active');
  const { user } = useAuth();
  const toast = useToast();

  useEffect(() => {
    fetchAnalysts();
  }, []);

  const fetchAnalysts = async () => {
    try {
      const res = await userAPI.list();
      // Filter only analysts/admins
      const filtered = res.data.filter(u => ['analyst', 'admin'].includes(u.roleId?.roleKey));
      setAnalysts(filtered);
    } catch (e) {
      console.error("Failed to fetch analysts", e);
    }
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setIsLoading(true);
      try {
        const status =
          filter === 'active'
            ? 'active'
            : filter === 'resolved'
            ? 'resolved'
            : filter === 'unacknowledged'
            ? 'unacknowledged'
            : '';
        const severity = filter === 'critical' ? 'critical' : '';

        const res = await alertsAPI.getAlerts({ page: 1, pageSize: 50, severity, status });
        if (cancelled) return;
        setAlerts(res.data.data || []);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [filter]);

  const handleAcknowledge = async (alertId) => {
    await alertsAPI.acknowledgeAlert(alertId);
    setAlerts((prev) => prev.map((a) => (String(a._id || a.id) === String(alertId) ? { ...a, acknowledged: true } : a)));
  };

  const handleResolve = async (alertId) => {
    await alertsAPI.resolveAlert(alertId);
    setAlerts((prev) => prev.map((a) => (String(a._id || a.id) === String(alertId) ? { ...a, resolved: true, status: 'resolved' } : a)));
  };

  const handleAssign = async (alertId, assigneeId) => {
    if (!assigneeId) return;
    try {
      await alertsAPI.assignAlert(alertId, assigneeId);
      setAlerts((prev) => prev.map((a) => (String(a._id || a.id) === String(alertId) ? { ...a, assigneeId } : a)));
      toast({
        title: 'Alert Assigned',
        description: 'The analyst has been notified via email.',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: 'Assignment Failed',
        description: error?.response?.data?.error || 'Could not assign alert',
        status: 'error',
      });
    }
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
                key={alert._id || alert.id}
                alert={alert}
                onAcknowledge={handleAcknowledge}
                onResolve={handleResolve}
                onAssign={handleAssign}
                analysts={analysts}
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