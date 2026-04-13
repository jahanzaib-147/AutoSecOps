import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardBody,
  VStack,
  HStack,
  Text,
  Icon,
  Skeleton,
  SimpleGrid,
} from '@chakra-ui/react';
import {
  MdFileOpen,
  MdWarning,
  MdPublic,
  MdTrendingUp,
} from 'react-icons/md';
import { LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import ThreatGraph from '../components/Visualization/ThreatGraph';
import { dashboardAPI } from '../services/api';

const MetricCard = ({ icon, label, value, change, trend = 'up', isLoading = false }) => {
  return (
    <Card
      bg="gray.800"
      borderColor="gray.700"
      border="1px solid"
      transition="all 0.3s"
      _hover={{ borderColor: 'brand.500', boxShadow: '0 0 20px rgba(0, 119, 204, 0.1)' }}
    >
      <CardBody>
        <HStack justify="space-between" mb={4}>
          <Box
            bg={trend === 'up' ? 'brand.500' : 'danger'}
            p={3}
            borderRadius="lg"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Icon as={icon} color="white" boxSize={6} />
          </Box>
          {change && (
            <HStack spacing={1}>
              <Icon
                as={MdTrendingUp}
                color={trend === 'up' ? 'success' : 'danger'}
                boxSize={4}
              />
              <Text fontSize="sm" color={trend === 'up' ? 'success' : 'danger'}>
                {change}
              </Text>
            </HStack>
          )}
        </HStack>

        <VStack align="flex-start" spacing={1}>
          <Text fontSize="xs" color="gray.400" textTransform="uppercase" letterSpacing="wider">
            {label}
          </Text>
          {isLoading ? (
            <Skeleton h="32px" w="100%" />
          ) : (
            <Text fontSize="2xl" fontWeight="bold" color="white">
              {value}
            </Text>
          )}
        </VStack>
      </CardBody>
    </Card>
  );
};

const Dashboard = () => {
  const [metrics, setMetrics] = useState({
    logVolume: '—',
    activeAlerts: '—',
    uniqueSources: '—',
    systemHealth: '—',
  });
  const [chartData, setChartData] = useState([]);
  const [severityData, setSeverityData] = useState([]);
  const [topSources, setTopSources] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const COLORS = ['#ef4444', '#f59e0b', '#0077cc', '#10b981'];

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setIsLoading(true);
      try {
        const [summaryRes, volumeRes, sevRes, topRes] = await Promise.all([
          dashboardAPI.getSummary(),
          dashboardAPI.getLogVolume('24h'),
          dashboardAPI.getSeverityDistribution(),
          dashboardAPI.getTopSources(10),
        ]);

        if (cancelled) return;
        const s = summaryRes.data;
        setMetrics({
          logVolume: s.logVolume,
          activeAlerts: String(s.activeAlerts),
          uniqueSources: String(s.uniqueSources),
          systemHealth: `${s.systemHealth}%`,
        });
        setChartData(volumeRes.data);
        setSeverityData(sevRes.data);
        setTopSources(topRes.data);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <VStack align="stretch" spacing={6}>
      {/* Metric Cards */}
      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={4}>
        <MetricCard
          icon={MdFileOpen}
          label="Log Volume (24h)"
          value={metrics.logVolume}
          change="+12.5%"
          trend="up"
          isLoading={isLoading}
        />
        <MetricCard
          icon={MdWarning}
          label="Active Alerts"
          value={metrics.activeAlerts}
          change="+3.2%"
          trend="up"
          isLoading={isLoading}
        />
        <MetricCard
          icon={MdPublic}
          label="Unique Sources"
          value={metrics.uniqueSources}
          change="-2.1%"
          trend="down"
          isLoading={isLoading}
        />
        <MetricCard
          icon={MdTrendingUp}
          label="System Health"
          value={metrics.systemHealth}
          change="+0.5%"
          trend="up"
          isLoading={isLoading}
        />
      </SimpleGrid>

      {/* Charts */}
      <Grid
        templateColumns={{ base: '1fr', lg: '2fr 1fr' }}
        gap={6}
      >
        {/* Log Volume Chart */}
        <Card bg="gray.800" borderColor="gray.700" border="1px solid">
          <CardBody>
            <VStack align="flex-start" spacing={4}>
              <Box>
                <Text fontWeight="bold" fontSize="lg">
                  Log Volume (24h)
                </Text>
                <Text fontSize="xs" color="gray.400">
                  Event ingestion over time
                </Text>
              </Box>
              {isLoading ? (
                <Skeleton h="300px" w="100%" />
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                    <XAxis
                      dataKey="time"
                      stroke="#9CA3AF"
                      style={{ fontSize: '12px' }}
                      interval={3}
                    />
                    <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #4B5563',
                        borderRadius: '8px',
                      }}
                      labelStyle={{ color: '#E5E7EB' }}
                    />
                    <Line
                      type="monotone"
                      dataKey="volume"
                      stroke="#0077CC"
                      dot={false}
                      strokeWidth={2}
                      isAnimationActive={!isLoading}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </VStack>
          </CardBody>
        </Card>

        {/* Severity Distribution */}
        <Card bg="gray.800" borderColor="gray.700" border="1px solid">
          <CardBody>
            <VStack align="flex-start" spacing={4}>
              <Box>
                <Text fontWeight="bold" fontSize="lg">
                  Alert Severity
                </Text>
                <Text fontSize="xs" color="gray.400">
                  Distribution breakdown
                </Text>
              </Box>
              {isLoading ? (
                <Skeleton h="300px" w="100%" />
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={severityData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {severityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #4B5563',
                        borderRadius: '8px',
                      }}
                      labelStyle={{ color: '#E5E7EB' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              )}
              <HStack
                spacing={4}
                pt={4}
                w="100%"
                flexWrap="wrap"
                fontSize="xs"
              >
                {severityData.map((item, idx) => (
                  <HStack key={idx} spacing={2}>
                    <Box w={2} h={2} borderRadius="full" bg={COLORS[idx]} />
                    <Text>{item.name}: {item.value}</Text>
                  </HStack>
                ))}
              </HStack>
            </VStack>
          </CardBody>
        </Card>
      </Grid>

      {/* Threat Graph (moved below activity charts) */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <ThreatGraph />
        </CardBody>
      </Card>

      {/* Top Attack Sources */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <VStack align="flex-start" spacing={4}>
            <Box>
              <Text fontWeight="bold" fontSize="lg">
                Top Attack Sources (GeoIP)
              </Text>
              <Text fontSize="xs" color="gray.400">
                Most active source IP addresses
              </Text>
            </Box>
            {isLoading ? (
              <Skeleton h="200px" w="100%" />
            ) : (
              <VStack w="100%" spacing={3}>
                {topSources.map((source, idx) => (
                  <HStack key={idx} w="100%" justify="space-between" p={3} bg="gray.700" borderRadius="lg">
                    <VStack align="flex-start" spacing={0}>
                      <Text fontSize="sm" fontWeight="600">
                        {source.ip}
                      </Text>
                      <Text fontSize="xs" color="gray.400">
                        {source.country || 'Unknown'}
                      </Text>
                    </VStack>
                    <Text fontSize="sm" fontWeight="bold" color="danger">
                      {source.attacks} attacks
                    </Text>
                  </HStack>
                ))}
              </VStack>
            )}
          </VStack>
        </CardBody>
      </Card>
    </VStack>
  );
};

export default Dashboard;