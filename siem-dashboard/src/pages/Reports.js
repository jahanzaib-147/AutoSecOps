import React, { useState, useEffect } from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Checkbox,
  Select,
  Input,
  Card,
  CardBody,
} from '@chakra-ui/react';

// Simple Reports page — select logs/alerts/incidents and export JSON or HTML

const mockLogs = Array.from({ length: 12 }).map((_, i) => ({ id: `log-${i+1}`, ts: Date.now() - i * 3600 * 1000, source: `src-${i%4}`, severity: ['Low','Medium','High','Critical'][i%4], message: `Sample log message ${i+1}`}));
const mockAlerts = Array.from({ length: 8 }).map((_, i) => ({ id: `alert-${i+1}`, ts: Date.now() - i * 7200 * 1000, severity: ['Low','Medium','High','Critical'][i%4], title: `Alert ${i+1}`}));

const Reports = () => {
  const [selectedLogs, setSelectedLogs] = useState(new Set());
  const [selectedAlerts, setSelectedAlerts] = useState(new Set());
  const [timeRange, setTimeRange] = useState('24h');
  const [severity, setSeverity] = useState('all');
  const [analystNotes, setAnalystNotes] = useState('');

  useEffect(() => {}, []);

  const toggleSet = (set, id, setter) => {
    const copy = new Set(set);
    if (copy.has(id)) copy.delete(id); else copy.add(id);
    setter(copy);
  };

  const buildReport = () => {
    const logs = mockLogs.filter(l => selectedLogs.has(l.id));
    const alerts = mockAlerts.filter(a => selectedAlerts.has(a.id));
    return {
      meta: { generatedAt: new Date().toISOString(), timeRange, severity, analystNotes },
      logs,
      alerts,
    };
  };

  const exportJSON = () => {
    const data = buildReport();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `report-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportHTML = () => {
    const data = buildReport();
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Report</title><style>body{background:#0a0a0a;color:#e2e8f0;font-family:Inter,Arial;padding:20px}pre{background:#071015;padding:12px;border-radius:6px;}</style></head><body><h1>AutoSecOops Report</h1><pre>${JSON.stringify(data,null,2)}</pre></body></html>`;
    const w = window.open('', '_blank');
    if (w) {
      w.document.write(html);
      w.document.close();
    }
  };

  return (
    <VStack align="stretch" spacing={4}>
      <Card bg="gray.800" borderColor="gray.700">
        <CardBody>
          <HStack spacing={4} align="flex-start">
            <VStack align="flex-start">
              <Text fontWeight="bold">Generate Report</Text>
              <Text fontSize="sm" color="gray.400">Select items to include and export as JSON or HTML.</Text>
              <HStack>
                <Select value={timeRange} onChange={e=>setTimeRange(e.target.value)}>
                  <option value="1h">Last 1 hour</option>
                  <option value="24h">Last 24 hours</option>
                  <option value="7d">Last 7 days</option>
                </Select>
                <Select value={severity} onChange={e=>setSeverity(e.target.value)}>
                  <option value="all">All severities</option>
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </Select>
              </HStack>
              <Input placeholder="Analyst notes" value={analystNotes} onChange={e=>setAnalystNotes(e.target.value)} />
              <HStack>
                <Button colorScheme="brand" onClick={exportJSON}>Export JSON</Button>
                <Button variant="ghost" onClick={exportHTML}>Export HTML</Button>
              </HStack>
            </VStack>

            <VStack align="flex-start" spacing={3}>
              <Text fontWeight="600">Logs</Text>
              {mockLogs.map(l => (
                <HStack key={l.id} spacing={3} w="full" justify="space-between">
                  <Checkbox isChecked={selectedLogs.has(l.id)} onChange={()=>toggleSet(selectedLogs, l.id, setSelectedLogs)}>{l.id}</Checkbox>
                  <Text fontSize="sm" color="gray.300">{l.source} • {new Date(l.ts).toLocaleString()}</Text>
                </HStack>
              ))}
            </VStack>

            <VStack align="flex-start" spacing={3}>
              <Text fontWeight="600">Alerts</Text>
              {mockAlerts.map(a => (
                <HStack key={a.id} spacing={3} w="full" justify="space-between">
                  <Checkbox isChecked={selectedAlerts.has(a.id)} onChange={()=>toggleSet(selectedAlerts, a.id, setSelectedAlerts)}>{a.id}</Checkbox>
                  <Text fontSize="sm" color="gray.300">{a.title}</Text>
                </HStack>
              ))}
            </VStack>
          </HStack>
        </CardBody>
      </Card>
    </VStack>
  );
};

export default Reports;
