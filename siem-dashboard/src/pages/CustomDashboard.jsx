import React, { useState, useCallback } from 'react';
import {
  Box,
  Card,
  CardBody,
  VStack,
  HStack,
  Text,
  Button,
  Icon,
  Select,
  Input,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useDisclosure,
  Badge,
  useToast,
  Flex,
  IconButton,
  Textarea,
  FormControl,
  FormLabel,
  SimpleGrid,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Switch,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
} from '@chakra-ui/react';
import { 
  MdDashboard, 
  MdAdd, 
  MdEdit, 
  MdDelete, 
  MdSave, 
  MdDownload,
  MdUpload,
  MdBarChart,
  MdPieChart,
  MdShowChart,
  MdAreaChart,
  MdDragIndicator,
  MdSettings,
  MdRefresh,
  MdCode,
  MdDataUsage,
} from 'react-icons/md';
import { Responsive, WidthProvider } from 'react-grid-layout';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area } from 'recharts';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import '../styles/dashboard.css';
import { dashboardsAPI, kpisAPI, queryAPI } from '../services/api';

const ResponsiveGridLayout = WidthProvider(Responsive);

const CustomDashboard = () => {
  const { isOpen: isSidebarOpen, onOpen: onSidebarOpen, onClose: onSidebarClose } = useDisclosure();
  const { isOpen: isQueryOpen, onOpen: onQueryOpen, onClose: onQueryClose } = useDisclosure();
  const toast = useToast();

  const [dashboards, setDashboards] = useState([
    {
      id: 1,
      name: 'Security Overview',
      description: 'Main security metrics dashboard',
      widgets: [],
      layout: [],
    },
  ]);

  const [currentDashboard, setCurrentDashboard] = useState(dashboards[0]);
  const [widgets, setWidgets] = useState([]);
  const [layouts, setLayouts] = useState({});
  const [selectedWidget, setSelectedWidget] = useState(null);
  const [customQuery, setCustomQuery] = useState('');
  const [queryCollection, setQueryCollection] = useState('alerts');
  const [queryResults, setQueryResults] = useState([]);
  const [availableKPIs, setAvailableKPIs] = useState([
    { id: 'total_alerts', name: 'Total Alerts', field: 'alerts.count', aggregation: 'sum' },
    { id: 'critical_alerts', name: 'Critical Alerts', field: 'alerts.severity', aggregation: 'count', filter: 'severity=critical' },
    { id: 'log_volume', name: 'Log Volume', field: 'logs.volume', aggregation: 'sum' },
    { id: 'unique_sources', name: 'Unique Sources', field: 'logs.source_ip', aggregation: 'distinct' },
    { id: 'threat_count', name: 'Threat Detections', field: 'threats.count', aggregation: 'sum' },
    { id: 'active_users', name: 'Active Users', field: 'users.active', aggregation: 'avg' },
  ]);

  const [newWidget, setNewWidget] = useState({
    type: 'kpi',
    title: '',
    dataSource: 'alerts',
    chartType: 'line',
    query: '',
    refreshInterval: 30,
    config: {},
  });

  const [newKPI, setNewKPI] = useState({
    name: '',
    description: '',
    field: '',
    aggregation: 'count',
    filters: [],
    groupBy: '',
  });

  const mockData = {
    alerts: [
      { name: 'Critical', value: 24, count: 24 },
      { name: 'High', value: 89, count: 89 },
      { name: 'Medium', value: 156, count: 156 },
      { name: 'Low', value: 342, count: 342 },
    ],
    logs: Array.from({ length: 24 }, (_, i) => ({
      time: `${i}:00`,
      volume: Math.floor(Math.random() * 150000) + 50000,
      hour: i,
    })),
    threats: [
      { name: 'Malware', count: 45, severity: 'high' },
      { name: 'Phishing', count: 32, severity: 'medium' },
      { name: 'DDoS', count: 18, severity: 'critical' },
      { name: 'Intrusion', count: 67, severity: 'high' },
    ],
    users: Array.from({ length: 12 }, (_, i) => ({
      date: `2024-01-${i + 1}`,
      active: Math.floor(Math.random() * 500) + 100,
      failed_logins: Math.floor(Math.random() * 50),
    })),
  };

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [dashRes, kpiRes] = await Promise.all([dashboardsAPI.list(), kpisAPI.list()]);
        if (cancelled) return;
        const serverDashboards = dashRes?.data?.items || [];
        if (serverDashboards.length > 0) {
          setDashboards(serverDashboards);
          setCurrentDashboard(serverDashboards[0]);
        }
        const serverKpis = kpiRes?.data?.items || [];
        if (serverKpis.length > 0) {
          setAvailableKPIs((prev) => {
            const merged = [...prev];
            for (const k of serverKpis) {
              merged.push({
                id: k._id,
                name: k.name,
                field: k.field,
                aggregation: k.aggregation,
              });
            }
            return merged;
          });
        }
      } catch (e) {
        // Keep defaults
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const chartTypes = [
    { value: 'kpi', label: 'KPI Card', icon: MdDataUsage },
    { value: 'line', label: 'Line Chart', icon: MdShowChart },
    { value: 'bar', label: 'Bar Chart', icon: MdBarChart },
    { value: 'pie', label: 'Pie Chart', icon: MdPieChart },
    { value: 'area', label: 'Area Chart', icon: MdAreaChart },
  ];

  const dataSources = [
    { value: 'alerts', label: 'Security Alerts' },
    { value: 'logs', label: 'Log Volume' },
    { value: 'threats', label: 'Threat Types' },
    { value: 'users', label: 'User Activity' },
  ];

  const renderWidget = (widget) => {
    const data = mockData[widget.dataSource] || mockData.alerts;
    
    switch (widget.type) {
      case 'kpi':
        const kpiValue = widget.kpiId ? 
          availableKPIs.find(k => k.id === widget.kpiId)?.name || widget.title :
          data.reduce((sum, item) => sum + (item.value || item.count || 0), 0);
        
        return (
          <Card bg="gray.800" borderColor="gray.600" border="1px solid" h="100%" position="relative">
            <CardBody display="flex" flexDirection="column" justify="center" align="center" p={4}>
              <IconButton
                icon={<MdSettings />}
                size="xs"
                position="absolute"
                top={2}
                right={2}
                variant="ghost"
                color="gray.400"
                _hover={{ color: 'gray.200', bg: 'gray.700' }}
                onClick={() => setSelectedWidget(widget)}
              />
              <Text fontSize="3xl" fontWeight="bold" color="brand.400" mb={2}>
                {typeof kpiValue === 'number' ? kpiValue.toLocaleString() : kpiValue}
              </Text>
              <Text fontSize="sm" color="gray.300" textAlign="center" fontWeight="500">
                {widget.title}
              </Text>
              {widget.refreshInterval && (
                <Badge size="sm" bg="gray.700" color="gray.300" mt={2}>
                  Refreshes every {widget.refreshInterval}s
                </Badge>
              )}
            </CardBody>
          </Card>
        );
      
      case 'line':
        return (
          <Card bg="gray.800" borderColor="gray.600" border="1px solid" h="100%">
            <CardBody p={4}>
              <HStack justify="space-between" mb={3}>
                <Text fontWeight="600" fontSize="md" color="gray.100">{widget.title}</Text>
                <IconButton
                  icon={<MdSettings />}
                  size="xs"
                  variant="ghost"
                  color="gray.400"
                  _hover={{ color: 'gray.200', bg: 'gray.700' }}
                  onClick={() => setSelectedWidget(widget)}
                />
              </HStack>
              <ResponsiveContainer width="100%" height="calc(100% - 40px)">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                  <XAxis dataKey="time" stroke="#9CA3AF" fontSize={12} />
                  <YAxis stroke="#9CA3AF" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#2D3748', 
                      border: '1px solid #4A5568',
                      borderRadius: '6px',
                      color: '#E2E8F0'
                    }} 
                  />
                  <Line type="monotone" dataKey="volume" stroke="#3B82F6" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>
        );
      
      case 'bar':
        return (
          <Card bg="gray.800" borderColor="gray.600" border="1px solid" h="100%">
            <CardBody p={4}>
              <HStack justify="space-between" mb={3}>
                <Text fontWeight="600" fontSize="md" color="gray.100">{widget.title}</Text>
                <IconButton
                  icon={<MdSettings />}
                  size="xs"
                  variant="ghost"
                  color="gray.400"
                  _hover={{ color: 'gray.200', bg: 'gray.700' }}
                  onClick={() => setSelectedWidget(widget)}
                />
              </HStack>
              <ResponsiveContainer width="100%" height="calc(100% - 40px)">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                  <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} />
                  <YAxis stroke="#9CA3AF" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#2D3748', 
                      border: '1px solid #4A5568',
                      borderRadius: '6px',
                      color: '#E2E8F0'
                    }} 
                  />
                  <Bar dataKey="count" fill="#3B82F6" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>
        );
      
      case 'pie':
        return (
          <Card bg="gray.800" borderColor="gray.600" border="1px solid" h="100%">
            <CardBody p={4}>
              <HStack justify="space-between" mb={3}>
                <Text fontWeight="600" fontSize="md" color="gray.100">{widget.title}</Text>
                <IconButton
                  icon={<MdSettings />}
                  size="xs"
                  variant="ghost"
                  color="gray.400"
                  _hover={{ color: 'gray.200', bg: 'gray.700' }}
                  onClick={() => setSelectedWidget(widget)}
                />
              </HStack>
              <ResponsiveContainer width="100%" height="calc(100% - 40px)">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    outerRadius="80%"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={['#EF4444', '#F59E0B', '#3B82F6', '#10B981'][index % 4]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#2D3748', 
                      border: '1px solid #4A5568',
                      borderRadius: '6px',
                      color: '#E2E8F0'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>
        );

      case 'area':
        return (
          <Card bg="gray.800" borderColor="gray.600" border="1px solid" h="100%">
            <CardBody p={4}>
              <HStack justify="space-between" mb={3}>
                <Text fontWeight="600" fontSize="md" color="gray.100">{widget.title}</Text>
                <IconButton
                  icon={<MdSettings />}
                  size="xs"
                  variant="ghost"
                  color="gray.400"
                  _hover={{ color: 'gray.200', bg: 'gray.700' }}
                  onClick={() => setSelectedWidget(widget)}
                />
              </HStack>
              <ResponsiveContainer width="100%" height="calc(100% - 40px)">
                <AreaChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                  <XAxis dataKey="time" stroke="#9CA3AF" fontSize={12} />
                  <YAxis stroke="#9CA3AF" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#2D3748', 
                      border: '1px solid #4A5568',
                      borderRadius: '6px',
                      color: '#E2E8F0'
                    }} 
                  />
                  <Area type="monotone" dataKey="volume" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>
        );
      
      default:
        return null;
    }
  };

  const handleAddWidget = () => {
    if (!newWidget.title.trim()) {
      toast({
        title: 'Error',
        description: 'Widget title is required',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
      return;
    }

    const widget = {
      id: `widget-${Date.now()}`,
      ...newWidget,
    };

    const newLayout = {
      i: widget.id,
      x: (widgets.length * 2) % 12,
      y: Math.floor(widgets.length / 6) * 4,
      w: newWidget.type === 'kpi' ? 3 : 6,
      h: newWidget.type === 'kpi' ? 3 : 4,
      minW: 2,
      minH: 2,
    };

    setWidgets([...widgets, widget]);
    setLayouts({
      ...layouts,
      lg: [...(layouts.lg || []), newLayout],
    });

    setNewWidget({
      type: 'kpi',
      title: '',
      dataSource: 'alerts',
      chartType: 'line',
      query: '',
      refreshInterval: 30,
      config: {},
    });

    onSidebarClose();

    toast({
      title: 'Widget added',
      status: 'success',
      duration: 2000,
      isClosable: true,
    });
  };

  const handleDeleteWidget = (widgetId) => {
    setWidgets(widgets.filter(w => w.id !== widgetId));
    setLayouts({
      ...layouts,
      lg: layouts.lg?.filter(l => l.i !== widgetId) || [],
    });

    toast({
      title: 'Widget deleted',
      status: 'success',
      duration: 2000,
      isClosable: true,
    });
  };

  const handleLayoutChange = (layout, layouts) => {
    setLayouts(layouts);
  };

  const handleSaveDashboard = () => {
    const dashboardConfig = {
      ...currentDashboard,
      widgets,
      layouts,
      savedAt: new Date().toISOString(),
    };

    (async () => {
      try {
        await dashboardsAPI.create({
          name: dashboardConfig.name,
          description: dashboardConfig.description,
          widgets: dashboardConfig.widgets,
          layout: dashboardConfig.layouts,
        });
        toast({
          title: 'Dashboard saved',
          description: 'Saved to backend',
          status: 'success',
          duration: 3000,
          isClosable: true,
        });
      } catch (e) {
        toast({
          title: 'Save failed',
          description: e?.response?.data?.message || e.message || 'Unable to save dashboard',
          status: 'error',
          duration: 3000,
          isClosable: true,
        });
      }
    })();

  };

  const handleExportDashboard = () => {
    const exportData = {
      dashboard: currentDashboard,
      widgets,
      layouts,
      exportedAt: new Date().toISOString(),
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${currentDashboard.name.replace(/\s+/g, '_')}_dashboard.json`;
    link.click();
    URL.revokeObjectURL(url);

    toast({
      title: 'Dashboard exported',
      description: 'Dashboard configuration downloaded as JSON',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
  };

  const executeCustomQuery = async () => {
    try {
      const pipeline = JSON.parse(customQuery || '[]');
      if (!Array.isArray(pipeline)) throw new Error("Query must be an array of aggregation stages");
      
      const res = await queryAPI.aggregate({ collection: queryCollection, pipeline });
      setQueryResults(res.data.data || []);
      
      toast({
        title: 'Query executed',
        description: `Found ${res.data.data?.length || 0} results`,
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
    } catch (e) {
      toast({
        title: 'Query failed',
        description: e?.response?.data?.error || e.message || 'Invalid JSON format or server error',
        status: 'error',
        duration: 4000,
        isClosable: true,
      });
    }
  };

  return (
    <Box h="calc(100vh - 120px)" display="flex" flexDirection="column">
      {/* Header */}
      <Card bg="gray.800" borderColor="gray.600" border="1px solid" mb={4}>
        <CardBody py={4}>
          <HStack justify="space-between">
            <HStack>
              <Icon as={MdDashboard} boxSize={6} color="blue.400" />
              <VStack align="flex-start" spacing={0}>
                <Text fontWeight="600" fontSize="lg" color="gray.100">
                  Custom Dashboard Builder
                </Text>
                <Text fontSize="sm" color="gray.400">
                  Create and customize your security dashboards
                </Text>
              </VStack>
            </HStack>
            <HStack spacing={2}>
              <Button 
                leftIcon={<MdAdd />} 
                onClick={onSidebarOpen} 
                size="sm"
                bg="blue.600"
                color="white"
                _hover={{ bg: 'blue.700' }}
                _active={{ bg: 'blue.800' }}
              >
                Add Widget
              </Button>
              <Button 
                leftIcon={<MdCode />} 
                onClick={onQueryOpen} 
                size="sm"
                bg="gray.600"
                color="white"
                _hover={{ bg: 'gray.700' }}
                _active={{ bg: 'gray.800' }}
              >
                Query Editor
              </Button>
              <Button 
                leftIcon={<MdSave />} 
                onClick={handleSaveDashboard} 
                size="sm"
                bg="green.600"
                color="white"
                _hover={{ bg: 'green.700' }}
                _active={{ bg: 'green.800' }}
              >
                Save
              </Button>
              <Button 
                leftIcon={<MdDownload />} 
                onClick={handleExportDashboard} 
                size="sm"
                variant="outline"
                borderColor="gray.600"
                color="gray.300"
                _hover={{ bg: 'gray.700', borderColor: 'gray.500' }}
              >
                Export
              </Button>
            </HStack>
          </HStack>
        </CardBody>
      </Card>

      {/* Dashboard Canvas */}
      <Box flex={1} bg="gray.900" borderRadius="md" p={4} border="1px solid" borderColor="gray.700">
        <HStack mb={4} justify="space-between">
          <VStack align="flex-start" spacing={1}>
            <Text fontWeight="600" fontSize="lg" color="gray.100">{currentDashboard.name}</Text>
            <HStack>
              <Badge bg="gray.700" color="gray.300">
                {widgets.length} widgets
              </Badge>
              <Badge bg="gray.700" color="gray.300">
                Last saved: {new Date().toLocaleTimeString()}
              </Badge>
            </HStack>
          </VStack>
        </HStack>

        {widgets.length === 0 ? (
          <Flex 
            h="400px" 
            align="center" 
            justify="center" 
            border="2px dashed" 
            borderColor="gray.600" 
            borderRadius="md"
            flexDirection="column"
          >
            <Icon as={MdDashboard} boxSize={12} color="gray.500" mb={4} />
            <Text color="gray.400" fontSize="lg" mb={2}>No widgets added yet</Text>
            <Text color="gray.500" fontSize="sm" mb={4}>Start building your dashboard by adding widgets</Text>
            <Button 
              leftIcon={<MdAdd />} 
              onClick={onSidebarOpen}
              bg="blue.600"
              color="white"
              _hover={{ bg: 'blue.700' }}
            >
              Add Your First Widget
            </Button>
          </Flex>
        ) : (
          <ResponsiveGridLayout
            className="layout"
            layouts={layouts}
            onLayoutChange={handleLayoutChange}
            breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
            cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
            rowHeight={60}
            margin={[16, 16]}
            containerPadding={[0, 0]}
            useCSSTransforms={true}
            isDraggable={true}
            isResizable={true}
          >
            {widgets.map((widget) => (
              <Box key={widget.id} position="relative">
                {renderWidget(widget)}
                <IconButton
                  icon={<MdDelete />}
                  size="xs"
                  position="absolute"
                  top={2}
                  left={2}
                  colorScheme="red"
                  variant="ghost"
                  onClick={() => handleDeleteWidget(widget.id)}
                  zIndex={10}
                />
                <Box
                  position="absolute"
                  bottom={2}
                  right={2}
                  cursor="move"
                  color="gray.500"
                  _hover={{ color: 'gray.300' }}
                >
                  <Icon as={MdDragIndicator} boxSize={4} />
                </Box>
              </Box>
            ))}
          </ResponsiveGridLayout>
        )}
      </Box>

      {/* Add Widget Sidebar */}
      <Drawer isOpen={isSidebarOpen} placement="right" onClose={onSidebarClose} size="lg">
        <DrawerOverlay />
        <DrawerContent bg="gray.800" borderColor="gray.600">
          <DrawerCloseButton color="gray.400" />
          <DrawerHeader color="gray.100">Add New Widget</DrawerHeader>
          <DrawerBody>
            <Tabs variant="soft-rounded" colorScheme="brand">
              <TabList mb={4}>
                <Tab fontSize="sm" _selected={{ bg: 'brand.600', color: 'white' }}>Quick Add</Tab>
                <Tab fontSize="sm" _selected={{ bg: 'brand.600', color: 'white' }}>Custom KPI</Tab>
                <Tab fontSize="sm" _selected={{ bg: 'brand.600', color: 'white' }}>Available KPIs</Tab>
              </TabList>

              <TabPanels>
                {/* Quick Add Tab */}
                <TabPanel p={0}>
                  <VStack spacing={4} align="stretch">
                    <FormControl>
                      <FormLabel fontSize="sm" color="gray.300">Widget Title</FormLabel>
                      <Input
                        placeholder="Enter widget title"
                        value={newWidget.title}
                        onChange={(e) => setNewWidget({ ...newWidget, title: e.target.value })}
                        bg="gray.700"
                        border="1px solid"
                        borderColor="gray.600"
                        color="gray.100"
                        _focus={{ borderColor: 'blue.500' }}
                      />
                    </FormControl>

                    <FormControl>
                      <FormLabel fontSize="sm" color="gray.300">Widget Type</FormLabel>
                      <SimpleGrid columns={2} spacing={2}>
                        {chartTypes.map(type => (
                          <Button
                            key={type.value}
                            variant={newWidget.type === type.value ? 'solid' : 'outline'}
                            bg={newWidget.type === type.value ? 'blue.600' : 'transparent'}
                            borderColor="gray.600"
                            color={newWidget.type === type.value ? 'white' : 'gray.300'}
                            _hover={{ 
                              bg: newWidget.type === type.value ? 'blue.700' : 'gray.700',
                              borderColor: 'gray.500'
                            }}
                            leftIcon={<Icon as={type.icon} />}
                            onClick={() => setNewWidget({ ...newWidget, type: type.value })}
                            size="sm"
                            justifyContent="flex-start"
                          >
                            {type.label}
                          </Button>
                        ))}
                      </SimpleGrid>
                    </FormControl>

                    <FormControl>
                      <FormLabel fontSize="sm" color="gray.300">Data Source</FormLabel>
                      <Select
                        value={newWidget.dataSource}
                        onChange={(e) => setNewWidget({ ...newWidget, dataSource: e.target.value })}
                        bg="gray.700"
                        border="1px solid"
                        borderColor="gray.600"
                        color="gray.100"
                        _focus={{ borderColor: 'blue.500' }}
                      >
                        {dataSources.map(source => (
                          <option key={source.value} value={source.value} style={{ backgroundColor: '#2D3748' }}>
                            {source.label}
                          </option>
                        ))}
                      </Select>
                    </FormControl>

                    <FormControl>
                      <FormLabel fontSize="sm" color="gray.300">Refresh Interval (seconds)</FormLabel>
                      <NumberInput
                        value={newWidget.refreshInterval}
                        onChange={(value) => setNewWidget({ ...newWidget, refreshInterval: parseInt(value) })}
                        min={5}
                        max={3600}
                      >
                        <NumberInputField 
                          bg="gray.700"
                          border="1px solid"
                          borderColor="gray.600"
                          color="gray.100"
                          _focus={{ borderColor: 'blue.500' }}
                        />
                        <NumberInputStepper>
                          <NumberIncrementStepper color="gray.400" />
                          <NumberDecrementStepper color="gray.400" />
                        </NumberInputStepper>
                      </NumberInput>
                    </FormControl>

                    <Button 
                      onClick={handleAddWidget} 
                      bg="blue.600"
                      color="white"
                      _hover={{ bg: 'blue.700' }}
                      _active={{ bg: 'blue.800' }}
                      size="md"
                      w="full"
                    >
                      Add Widget
                    </Button>
                  </VStack>
                </TabPanel>

                {/* Custom KPI Tab */}
                <TabPanel p={0}>
                  <VStack spacing={4} align="stretch">
                    <FormControl>
                      <FormLabel fontSize="sm" color="gray.300">KPI Name</FormLabel>
                      <Input
                        placeholder="e.g., Failed Login Rate"
                        value={newKPI.name}
                        onChange={(e) => setNewKPI({ ...newKPI, name: e.target.value })}
                        bg="gray.700"
                        border="1px solid"
                        borderColor="gray.600"
                        color="gray.100"
                        _focus={{ borderColor: 'blue.500' }}
                      />
                    </FormControl>

                    <FormControl>
                      <FormLabel fontSize="sm" color="gray.300">Description</FormLabel>
                      <Textarea
                        placeholder="Describe what this KPI measures"
                        value={newKPI.description}
                        onChange={(e) => setNewKPI({ ...newKPI, description: e.target.value })}
                        bg="gray.700"
                        border="1px solid"
                        borderColor="gray.600"
                        color="gray.100"
                        _focus={{ borderColor: 'blue.500' }}
                        rows={3}
                      />
                    </FormControl>

                    <FormControl>
                      <FormLabel fontSize="sm" color="gray.300">Field</FormLabel>
                      <Select
                        value={newKPI.field}
                        onChange={(e) => setNewKPI({ ...newKPI, field: e.target.value })}
                        bg="gray.700"
                        border="1px solid"
                        borderColor="gray.600"
                        color="gray.100"
                        _focus={{ borderColor: 'blue.500' }}
                      >
                        <option value="" style={{ backgroundColor: '#2D3748' }}>Select field</option>
                        <option value="alerts.severity" style={{ backgroundColor: '#2D3748' }}>Alert Severity</option>
                        <option value="logs.source_ip" style={{ backgroundColor: '#2D3748' }}>Source IP</option>
                        <option value="users.login_status" style={{ backgroundColor: '#2D3748' }}>Login Status</option>
                        <option value="threats.type" style={{ backgroundColor: '#2D3748' }}>Threat Type</option>
                      </Select>
                    </FormControl>

                    <FormControl>
                      <FormLabel fontSize="sm" color="gray.300">Aggregation</FormLabel>
                      <Select
                        value={newKPI.aggregation}
                        onChange={(e) => setNewKPI({ ...newKPI, aggregation: e.target.value })}
                        bg="gray.700"
                        border="1px solid"
                        borderColor="gray.600"
                        color="gray.100"
                        _focus={{ borderColor: 'blue.500' }}
                      >
                        <option value="count" style={{ backgroundColor: '#2D3748' }}>Count</option>
                        <option value="sum" style={{ backgroundColor: '#2D3748' }}>Sum</option>
                        <option value="avg" style={{ backgroundColor: '#2D3748' }}>Average</option>
                        <option value="min" style={{ backgroundColor: '#2D3748' }}>Minimum</option>
                        <option value="max" style={{ backgroundColor: '#2D3748' }}>Maximum</option>
                        <option value="distinct" style={{ backgroundColor: '#2D3748' }}>Distinct Count</option>
                      </Select>
                    </FormControl>

                    <Button 
                      bg="green.600"
                      color="white"
                      _hover={{ bg: 'green.700' }}
                      _active={{ bg: 'green.800' }}
                      size="md"
                      w="full"
                      onClick={async () => {
                        try {
                          const res = await kpisAPI.create({
                            name: newKPI.name,
                            description: newKPI.description,
                            field: newKPI.field,
                            aggregation: newKPI.aggregation,
                            filters: newKPI.filters || [],
                            groupBy: newKPI.groupBy || '',
                          });
                          const created = res?.data?.kpi;
                          if (created?._id) {
                            setAvailableKPIs((prev) => [
                              ...prev,
                              { id: created._id, name: created.name, field: created.field, aggregation: created.aggregation },
                            ]);
                          }
                          toast({ title: 'KPI created', status: 'success', duration: 2000, isClosable: true });
                        } catch (e) {
                          toast({
                            title: 'Failed to create KPI',
                            description: e?.response?.data?.message || e.message || 'Error',
                            status: 'error',
                            duration: 3000,
                            isClosable: true,
                          });
                        }
                      }}
                    >
                      Create Custom KPI
                    </Button>
                  </VStack>
                </TabPanel>

                {/* Available KPIs Tab */}
                <TabPanel p={0}>
                  <VStack spacing={3} align="stretch">
                    <Text fontSize="sm" color="gray.400" mb={2}>
                      Select from pre-built KPIs based on your data schema
                    </Text>
                    {availableKPIs.map((kpi) => (
                      <Card key={kpi.id} bg="gray.700" borderColor="gray.600" border="1px solid" cursor="pointer" _hover={{ bg: 'gray.600' }}>
                        <CardBody p={3}>
                          <HStack justify="space-between">
                            <VStack align="flex-start" spacing={1}>
                              <Text fontWeight="600" fontSize="sm" color="gray.100">{kpi.name}</Text>
                              <Text fontSize="xs" color="gray.400">{kpi.field} • {kpi.aggregation}</Text>
                              {kpi.filter && (
                                <Badge size="sm" bg="blue.600" color="white">{kpi.filter}</Badge>
                              )}
                            </VStack>
                            <Button 
                              size="xs"
                              bg="blue.600"
                              color="white"
                              _hover={{ bg: 'blue.700' }}
                              onClick={() => {
                                setNewWidget({
                                  ...newWidget,
                                  title: kpi.name,
                                  type: 'kpi',
                                  kpiId: kpi.id,
                                });
                              }}
                            >
                              Add
                            </Button>
                          </HStack>
                        </CardBody>
                      </Card>
                    ))}
                  </VStack>
                </TabPanel>
              </TabPanels>
            </Tabs>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      {/* Query Editor Drawer */}
      <Drawer isOpen={isQueryOpen} placement="bottom" onClose={onQueryClose} size="lg">
        <DrawerOverlay />
        <DrawerContent bg="gray.800" borderColor="gray.600" maxH="60vh">
          <DrawerCloseButton color="gray.400" />
          <DrawerHeader color="gray.100">Custom Query Editor</DrawerHeader>
          <DrawerBody>
            <VStack spacing={4} align="stretch">
              <FormControl>
                <FormLabel fontSize="sm" color="gray.300">Target Collection</FormLabel>
                <Select
                  value={queryCollection}
                  onChange={(e) => setQueryCollection(e.target.value)}
                  bg="gray.900"
                  borderColor="gray.600"
                  color="gray.100"
                  mb={4}
                >
                  <option value="alerts">Alerts</option>
                  <option value="logs">Logs</option>
                </Select>
              </FormControl>

              <FormControl>
                <FormLabel fontSize="sm" color="gray.300">MongoDB Aggregation Pipeline (JSON)</FormLabel>
                <Textarea
                  placeholder={`[\n  { "$group": { "_id": "$severity", "count": { "$sum": 1 } } },\n  { "$sort": { "count": -1 } }\n]`}
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  bg="gray.900"
                  border="1px solid"
                  borderColor="gray.600"
                  color="gray.100"
                  fontFamily="mono"
                  fontSize="sm"
                  rows={6}
                  _focus={{ borderColor: 'blue.500' }}
                />
              </FormControl>

              <HStack>
                <Button 
                  leftIcon={<MdRefresh />}
                  onClick={executeCustomQuery}
                  bg="blue.600"
                  color="white"
                  _hover={{ bg: 'blue.700' }}
                  size="sm"
                >
                  Execute Query
                </Button>
                <Button 
                  variant="outline"
                  borderColor="gray.600"
                  color="gray.300"
                  _hover={{ bg: 'gray.700' }}
                  size="sm"
                >
                  Save Query
                </Button>
              </HStack>

              {queryResults.length > 0 && (
                <Box>
                  <Text fontSize="sm" color="gray.300" mb={2}>Query Results ({queryResults.length} rows)</Text>
                  <Box bg="gray.900" p={3} borderRadius="md" border="1px solid" borderColor="gray.600">
                    <pre style={{ fontSize: '12px', color: '#E2E8F0' }}>
                      {JSON.stringify(queryResults, null, 2)}
                    </pre>
                  </Box>
                </Box>
              )}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
};

export default CustomDashboard;