import React, { useState } from 'react';
import { Box, Input, Button, VStack, Text, Spinner, Alert, AlertIcon } from '@chakra-ui/react';
import { virusTotalAPI } from '../services/api';

const VirusTotalScan = () => {
  const [ip, setIp] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleScan = async () => {
    if (!ip) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data } = await virusTotalAPI.scanIp(ip);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Unexpected error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box p={6} maxW="800px" mx="auto">
      <VStack spacing={4} align="stretch">
        <Text fontSize="2xl" fontWeight="bold">VirusTotal IP Scan</Text>
        <Input
          placeholder="Enter IP address"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
        />
        <Button colorScheme="teal" onClick={handleScan} isDisabled={loading}>
          {loading ? <Spinner size="sm" mr={2} /> : 'Scan'}
        </Button>
        {error && (
          <Alert status="error">
            <AlertIcon />
            {error}
          </Alert>
        )}
        {result && (
          <Box bg="gray.800" p={4} borderRadius="md" overflowX="auto">
            <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{JSON.stringify(result, null, 2)}</pre>
          </Box>
        )}
      </VStack>
    </Box>
  );
};

export default VirusTotalScan;
