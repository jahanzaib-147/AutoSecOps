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

const MetricCard = ({ icon, label, value, change, trend = 'up', isLoading = false }) => {
  return (
    <Card
      bg="gray.800"
      borderColor="gray.700"
      border="1px solid"
      transition="all 0.3s"
      _hover={{ borderColor: 'brand.500', boxShadow: '0 0 20px rgba(6, 182, 212, 0.1)' }}
    >
      <CardBody>
        <HStack justify="space-between" mb={4}>
          <Box
            bg={trend === 'up' ? 'brand.600' : 'danger'}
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
  const [metrics] = useState({
    logVolume: '2.5M',
    activeAlerts: '24',
    topSources: '187',
    systemHealth: '99.2%',
  });
  const [chartData, setChartData] = useState([]);
  const [severityData, setSeverityData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const COLORS = ['#ef4444', '#f59e0b', '#0ea5e9', '#10b981'];

  // Mock data generation
  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      // Mock log volume chart data
      const logVolumeData = Array.from({ length: 24 }, (_, i) => ({
        time: `${i}:00`,
        volume: Math.floor(Math.random() * 150000) + 50000,
      }));
      setChartData(logVolumeData);

      // Mock severity distribution
      setSeverityData([
        { name: 'Critical', value: 24 },
        { name: 'High', value: 89 },
        { name: 'Medium', value: 156 },
        { name: 'Low', value: 342 },
      ]);

      setIsLoading(false);
    }, 500);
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
          value={metrics.topSources}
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
                      stroke="#0EA5E9"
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
                {[
                  { ip: '192.168.1.100', country: '🇨🇳 China', attacks: 452 },
                  { ip: '10.0.0.50', country: '🇷🇺 Russia', attacks: 389 },
                  { ip: '172.16.0.25', country: '🇰🇵 North Korea', attacks: 276 },
                  { ip: '203.0.113.42', country: '🇮🇷 Iran', attacks: 198 },
                  { ip: '198.51.100.89', country: '🇻🇳 Vietnam', attacks: 156 },
                ].map((source, idx) => (
                  <HStack key={idx} w="100%" justify="space-between" p={3} bg="gray.700" borderRadius="lg">
                    <VStack align="flex-start" spacing={0}>
                      <Text fontSize="sm" fontWeight="600">
                        {source.ip}
                      </Text>
                      <Text fontSize="xs" color="gray.400">
                        {source.country}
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
