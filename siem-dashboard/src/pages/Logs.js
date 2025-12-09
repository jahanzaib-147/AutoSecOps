import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardBody,
  VStack,
  HStack,
  Text,
  Input,
  Select,
  Button,
  Badge,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Icon,
  Flex,
  Skeleton,
  SimpleGrid,
  useBreakpointValue,
} from '@chakra-ui/react';
import { MdSearch, MdFilterList, MdChevronLeft, MdChevronRight } from 'react-icons/md';

const SeverityBadge = ({ level }) => {
  const variants = {
    critical: 'critical',
    high: 'high',
    medium: 'medium',
    low: 'low',
  };

  return <Badge variant={variants[level] || 'low'}>{level.toUpperCase()}</Badge>;
};

const Logs = () => {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    source: 'all',
    severity: 'all',
    timeRange: '24h',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const itemsPerPage = 10;
  const isMobile = useBreakpointValue({ base: true, md: false });

  // Mock data generation
  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      const mockLogs = Array.from({ length: 127 }, (_, i) => ({
        id: i + 1,
        timestamp: new Date(Date.now() - Math.random() * 86400000).toISOString(),
        source: `192.168.1.${Math.floor(Math.random() * 254) + 1}`,
        destination: `10.0.0.${Math.floor(Math.random() * 254) + 1}`,
        port: [22, 80, 443, 3306, 5432][Math.floor(Math.random() * 5)],
        severity: ['critical', 'high', 'medium', 'low'][
          Math.floor(Math.random() * 4)
        ],
        event: [
          'Failed login attempt',
          'Port scan detected',
          'Suspicious activity detected',
          'Malware signature match',
          'SQL injection attempt',
          'Cross-site scripting detected',
          'DDoS attack detected',
          'Unauthorized access attempt',
        ][Math.floor(Math.random() * 8)],
        message: 'Multiple authentication failures from source IP',
      }));
      setLogs(mockLogs);
      setFilteredLogs(mockLogs);
      setIsLoading(false);
    }, 500);
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = logs.filter((log) => {
      const matchesSearch =
        searchQuery === '' ||
        log.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.event.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.message.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesSource =
        filters.source === 'all' || log.source === filters.source;
      const matchesSeverity =
        filters.severity === 'all' || log.severity === filters.severity;

      return matchesSearch && matchesSource && matchesSeverity;
    });

    setFilteredLogs(filtered);
    setCurrentPage(1);
  }, [searchQuery, filters, logs]);

  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);

  const uniqueSources = [...new Set(logs.map((log) => log.source))].slice(0, 10);

  return (
    <VStack align="stretch" spacing={6}>
      {/* Filters */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid">
        <CardBody>
          <VStack align="stretch" spacing={4}>
            <HStack>
              <Icon as={MdFilterList} boxSize={5} color="brand.500" />
              <Text fontWeight="bold">Filters & Search</Text>
            </HStack>

            <SimpleGrid
              columns={{ base: 1, md: 2, lg: 4 }}
              spacing={4}
              w="100%"
            >
              {/* Search Bar */}
              <Box>
                <Text fontSize="xs" color="gray.400" mb={2}>
                  Search
                </Text>
                <Box position="relative">
                  <Icon
                    as={MdSearch}
                    position="absolute"
                    left={3}
                    top="50%"
                    transform="translateY(-50%)"
                    color="gray.500"
                  />
                  <Input
                    placeholder="Source, event, message..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    pl={10}
                    bg="gray.700"
                    border="1px solid"
                    borderColor="gray.600"
                    _focus={{
                      borderColor: 'brand.500',
                      boxShadow: '0 0 0 1px brand.500',
                    }}
                  />
                </Box>
              </Box>

              {/* Source Filter */}
              <Box>
                <Text fontSize="xs" color="gray.400" mb={2}>
                  Source IP
                </Text>
                <Select
                  value={filters.source}
                  onChange={(e) =>
                    setFilters({ ...filters, source: e.target.value })
                  }
                  bg="gray.700"
                  border="1px solid"
                  borderColor="gray.600"
                  _focus={{
                    borderColor: 'brand.500',
                    boxShadow: '0 0 0 1px brand.500',
                  }}
                >
                  <option value="all">All Sources</option>
                  {uniqueSources.map((source) => (
                    <option key={source} value={source}>
                      {source}
                    </option>
                  ))}
                </Select>
              </Box>

              {/* Severity Filter */}
              <Box>
                <Text fontSize="xs" color="gray.400" mb={2}>
                  Severity
                </Text>
                <Select
                  value={filters.severity}
                  onChange={(e) =>
                    setFilters({ ...filters, severity: e.target.value })
                  }
                  bg="gray.700"
                  border="1px solid"
                  borderColor="gray.600"
                  _focus={{
                    borderColor: 'brand.500',
                    boxShadow: '0 0 0 1px brand.500',
                  }}
                >
                  <option value="all">All Severities</option>
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </Select>
              </Box>

              {/* Time Range Filter */}
              <Box>
                <Text fontSize="xs" color="gray.400" mb={2}>
                  Time Range
                </Text>
                <Select
                  value={filters.timeRange}
                  onChange={(e) =>
                    setFilters({ ...filters, timeRange: e.target.value })
                  }
                  bg="gray.700"
                  border="1px solid"
                  borderColor="gray.600"
                  _focus={{
                    borderColor: 'brand.500',
                    boxShadow: '0 0 0 1px brand.500',
                  }}
                >
                  <option value="1h">Last 1 Hour</option>
                  <option value="24h">Last 24 Hours</option>
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days</option>
                </Select>
              </Box>
            </SimpleGrid>

            <HStack>
              <Text fontSize="xs" color="gray.400">
                Showing {paginatedLogs.length} of {filteredLogs.length} logs
              </Text>
            </HStack>
          </VStack>
        </CardBody>
      </Card>

      {/* Logs Table */}
      <Card bg="gray.800" borderColor="gray.700" border="1px solid" overflowX="auto">
        <CardBody>
          {isLoading ? (
            <VStack spacing={3} w="100%">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} h="50px" w="100%" />
              ))}
            </VStack>
          ) : paginatedLogs.length > 0 ? (
            <TableContainer>
              <Table size="sm">
                <Thead>
                  <Tr borderBottom="1px solid" borderColor="gray.700">
                    <Th color="gray.400" fontSize="xs">Timestamp</Th>
                    <Th color="gray.400" fontSize="xs">Source</Th>
                    <Th color="gray.400" fontSize="xs">Destination</Th>
                    <Th color="gray.400" fontSize="xs">Port</Th>
                    <Th color="gray.400" fontSize="xs">Severity</Th>
                    <Th color="gray.400" fontSize="xs">Event</Th>
                    {!isMobile && <Th color="gray.400" fontSize="xs">Message</Th>}
                  </Tr>
                </Thead>
                <Tbody>
                  {paginatedLogs.map((log) => (
                    <Tr
                      key={log.id}
                      borderBottom="1px solid"
                      borderColor="gray.700"
                      _hover={{ bg: 'gray.700' }}
                      transition="background 0.2s"
                    >
                      <Td fontSize="xs" color="gray.300">
                        {new Date(log.timestamp).toLocaleString()}
                      </Td>
                      <Td fontSize="xs" fontFamily="mono" color="brand.400">
                        {log.source}
                      </Td>
                      <Td fontSize="xs" fontFamily="mono" color="gray.400">
                        {log.destination}
                      </Td>
                      <Td fontSize="xs">{log.port}</Td>
                      <Td>
                        <SeverityBadge level={log.severity} />
                      </Td>
                      <Td fontSize="xs">{log.event}</Td>
                      {!isMobile && (
                        <Td fontSize="xs" color="gray.400" noOfLines={1}>
                          {log.message}
                        </Td>
                      )}
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableContainer>
          ) : (
            <Text textAlign="center" color="gray.400" py={8}>
              No logs found
            </Text>
          )}
        </CardBody>
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <Flex justify="center" align="center" gap={2}>
          <Button
            leftIcon={<MdChevronLeft />}
            isDisabled={currentPage === 1}
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            variant="ghost"
            size="sm"
          >
            Previous
          </Button>

          {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
            const pageNum = i + 1;
            return (
              <Button
                key={pageNum}
                variant={currentPage === pageNum ? 'solid' : 'ghost'}
                size="sm"
                onClick={() => setCurrentPage(pageNum)}
              >
                {pageNum}
              </Button>
            );
          })}

          <Button
            rightIcon={<MdChevronRight />}
            isDisabled={currentPage === totalPages}
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            variant="ghost"
            size="sm"
          >
            Next
          </Button>
        </Flex>
      )}
    </VStack>
  );
};

export default Logs;
