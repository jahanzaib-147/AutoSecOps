import React, { useState, useEffect } from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Select,
  Input,
  Card,
  CardBody,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  useToast,
  Spinner,
  Icon,
  Divider,
  Flex,
} from '@chakra-ui/react';
import { MdAssessment, MdHistory, MdFileDownload, MdAdd } from 'react-icons/md';
import { reportsAPI } from '../services/api';

const Reports = () => {
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [title, setTitle] = useState('');
  const [timeRange, setTimeRange] = useState('24h');
  const toast = useToast();

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setIsLoading(true);
    try {
      const res = await reportsAPI.list();
      setReports(res.data || []);
    } catch (err) {
      toast({
        title: 'Error fetching reports',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerate = async () => {
    if (!title) {
      toast({ title: 'Please enter a report title', status: 'warning' });
      return;
    }
    setIsGenerating(true);
    try {
      await reportsAPI.generate({ title, timeRange });
      toast({ title: 'Report generated successfully', status: 'success' });
      setTitle('');
      fetchReports();
    } catch (err) {
      toast({ title: 'Failed to generate report', status: 'error' });
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadReportData = async (reportId, title) => {
    try {
      const res = await reportsAPI.getData(reportId);
      const blob = new Blob([JSON.stringify(res.data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `SIEM-Report-${title.replace(/\s+/g, '-')}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      toast({ title: 'Failed to download data', status: 'error' });
    }
  };

  return (
    <VStack align="stretch" spacing={6}>
      <HStack justify="space-between">
        <VStack align="flex-start" spacing={0}>
          <Text fontSize="2xl" fontWeight="bold">Security Reports</Text>
          <Text color="gray.400">Generate and manage your SIEM data reports.</Text>
        </VStack>
      </HStack>

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
        {/* NEW REPORT FORM */}
        <Card bg="gray.800" borderColor="gray.700" border="1px solid">
          <CardBody>
            <VStack align="stretch" spacing={4}>
              <HStack>
                <Icon as={MdAdd} color="brand.500" />
                <Text fontWeight="bold">Generate New Report</Text>
              </HStack>
              <Box>
                <Text fontSize="xs" color="gray.400" mb={2}>Report Title</Text>
                <Input 
                  placeholder="e.g. Weekly Security Audit" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  bg="gray.700"
                  borderColor="gray.600"
                />
              </Box>
              <Box>
                <Text fontSize="xs" color="gray.400" mb={2}>Time Range</Text>
                <Select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} bg="gray.700" borderColor="gray.600">
                  <option value="1h">Last 1 Hour</option>
                  <option value="24h">Last 24 Hours</option>
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days</option>
                </Select>
              </Box>
              <Button 
                colorScheme="blue" 
                leftIcon={isGenerating ? <Spinner size="sm" /> : <MdAssessment />}
                onClick={handleGenerate}
                isDisabled={isGenerating}
              >
                {isGenerating ? 'Generating...' : 'Generate Report'}
              </Button>
            </VStack>
          </CardBody>
        </Card>

        {/* QUICK STATS / INFO */}
        <Card bg="gray.800" borderColor="gray.700" border="1px solid">
          <CardBody>
             <VStack align="stretch" spacing={4}>
                <HStack>
                  <Icon as={MdAssessment} color="brand.500" />
                  <Text fontWeight="bold">Report Capabilities</Text>
                </HStack>
                <Text fontSize="sm" color="gray.300">
                  Reports will aggregate real-time data from your dashboard including:
                </Text>
                <VStack align="flex-start" fontSize="xs" color="gray.400" spacing={1}>
                  <Text>• Total Ingested Logs</Text>
                  <Text>• Triggered Security Alerts</Text>
                  <Text>• Critical Vulnerability Counts</Text>
                  <Text>• Source Attribution (Multiple PCs)</Text>
                </VStack>
                <Divider borderColor="gray.700" />
                <Text fontSize="xs" color="yellow.400">
                  Note: Reports are snapshots of the current database state.
                </Text>
             </VStack>
          </CardBody>
        </Card>
      </SimpleGrid>

      {/* REPORT HISTORY */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <VStack align="stretch" spacing={4}>
            <HStack>
              <Icon as={MdHistory} color="brand.500" />
              <Text fontWeight="bold">Report History</Text>
            </HStack>

            {isLoading ? (
              <Flex justify="center" py={10}><Spinner color="brand.500" /></Flex>
            ) : reports.length > 0 ? (
              <Box overflowX="auto">
                <Table size="sm">
                  <Thead>
                    <Tr borderBottom="1px solid" borderColor="gray.700">
                      <Th color="gray.400">Title</Th>
                      <Th color="gray.400">Time Range</Th>
                      <Th color="gray.400">Stats</Th>
                      <Th color="gray.400">Generated At</Th>
                      <Th color="gray.400" isNumeric>Actions</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {reports.map((report) => (
                      <Tr key={report._id} borderBottom="1px solid" borderColor="gray.700" _hover={{ bg: 'gray.700' }}>
                        <Td fontWeight="500">{report.title}</Td>
                        <Td><Badge size="sm">{report.timeRange}</Badge></Td>
                        <Td fontSize="xs">
                          <HStack spacing={2}>
                            <Text>{report.stats.logCount} Logs</Text>
                            <Text color="red.400">{report.stats.alertCount} Alerts</Text>
                          </HStack>
                        </Td>
                        <Td fontSize="xs" color="gray.400">{new Date(report.createdAt).toLocaleString()}</Td>
                        <Td isNumeric>
                          <Button 
                            size="xs" 
                            variant="ghost" 
                            leftIcon={<MdFileDownload />} 
                            onClick={() => downloadReportData(report._id, report.title)}
                            colorScheme="blue"
                          >
                            JSON Data
                          </Button>
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </Box>
            ) : (
              <Text textAlign="center" py={10} color="gray.500">No reports generated yet.</Text>
            )}
          </VStack>
        </CardBody>
      </Card>
    </VStack>
  );
};

// Internal SimpleGrid because Chakra's one is sometimes finicky in imports
const SimpleGrid = ({ children, columns, spacing }) => (
  <Box display="grid" gridTemplateColumns={{ base: '1fr', md: `repeat(${columns.md}, 1fr)` }} gap={spacing}>
    {children}
  </Box>
);

export default Reports;