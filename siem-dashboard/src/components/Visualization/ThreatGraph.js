import React, { useMemo, useState } from 'react';
import { Box, Text, Tooltip, HStack, VStack, Flex, useTheme } from '@chakra-ui/react';

// Lightweight interactive SVG node graph (no external deps)
// Nodes glow lightning blue, links are white. Hover shows mock MITRE/Kill Chain info.

const mockNodes = [
  { id: 'n1', label: 'Firewall', type: 'source', mitre: 'T1071', stage: 'Delivery' },
  { id: 'n2', label: 'Web Server', type: 'source', mitre: 'T1190', stage: 'Exploitation' },
  { id: 'n3', label: 'User Device', type: 'source', mitre: 'T1059', stage: 'Execution' },
  { id: 'n4', label: 'C2 Server', type: 'threat', mitre: 'T1071.001', stage: 'Command & Control' },
  { id: 'n5', label: 'Database', type: 'target', mitre: 'T1531', stage: 'Action on Objectives' },
];

const mockLinks = [
  { source: 'n1', target: 'n2' },
  { source: 'n2', target: 'n3' },
  { source: 'n2', target: 'n4' },
  { source: 'n4', target: 'n5' },
];

const WIDTH = 900;
const HEIGHT = 360;
const NODE_R = 12;

function useLayout(nodes) {
  // simple radial layout for clarity
  return useMemo(() => {
    const centerX = WIDTH / 2;
    const centerY = HEIGHT / 2;
    const radius = Math.min(WIDTH, HEIGHT) / 3;
    return nodes.map((n, i) => {
      const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 4;
      return {
        ...n,
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
      };
    });
  }, [nodes]);
}

const Node = ({ node, activity = 0, onHover, onLeave, onClick, accent }) => {
  return (
    <g transform={`translate(${node.x}, ${node.y})`} style={{ cursor: 'pointer' }} className="node-group" onMouseEnter={(e) => onHover(node, e)} onMouseLeave={onLeave} onClick={() => onClick(node)}>
      <circle
        r={NODE_R}
        fill="#071015"
        stroke={accent}
        strokeWidth={1.2}
        style={{ filter: `drop-shadow(0 0 6px ${accent}33)` }}
        aria-label={`Node ${node.label}`}
      />
      <text x={0} y={NODE_R + 12} className="node-text">{node.label}</text>
    </g>
  );
};

const ThreatGraph = () => {
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);
  const theme = useTheme();
  const brand = theme.colors.brand?.[500] || '#00ffff';
  const nodes = useLayout(mockNodes);
  // mock activity per node (number of recent alerts)
  const activityMap = useMemo(() => ({ n1: 2, n2: 7, n3: 1, n4: 12, n5: 3 }), []);
  const alertActivity = useMemo(() => Array.from({ length: 12 }).map((_, i) => Math.floor(Math.random() * 12)), []);

  const nodeById = useMemo(() => {
    const m = {};
    nodes.forEach(n => (m[n.id] = n));
    return m;
  }, [nodes]);

  return (
    <Box bg="gray.800" borderRadius="md" p={4} position="relative" border="1px solid" borderColor="gray.700">
      <Text fontWeight="bold" mb={2} color="white">Threat Connections</Text>
      <Flex direction={{ base: 'column', md: 'row' }} align="flex-start" gap={4}>
        <svg width="100%" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Threat connections graph">
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <style>{`
          .node-text { font-family: Inter, Arial, sans-serif; fill: ${theme.colors.gray?.[200] || '#cbd5e1'}; font-size: 11px; }
          .link-line { stroke: ${theme.colors.gray?.[100] || '#ffffff'}; stroke-linecap: round; transition: stroke-width 220ms ease, filter 220ms ease, stroke 220ms ease; }
          .link-active { animation: link-pulse 1.2s ease-in-out infinite; stroke: #ffffff; filter: drop-shadow(0 0 10px rgba(255,255,255,0.85)); stroke-width: 2.6px; }
          @keyframes link-pulse { 0% { stroke-width: 1.2px; opacity: 0.9 } 50% { stroke-width: 3.2px; opacity: 1 } 100% { stroke-width: 1.2px; opacity: 0.9 } }
        `}</style>

        {/* links */}
        {mockLinks.map((l, idx) => {
          const s = nodeById[l.source];
          const t = nodeById[l.target];
          if (!s || !t) return null;
          const isActive = hovered && hovered.node && (hovered.node.id === l.source || hovered.node.id === l.target);
          return (
            <line
              key={idx}
              x1={s.x}
              y1={s.y}
              x2={t.x}
              y2={t.y}
              className={`link-line ${isActive ? 'link-active' : ''}`}
              strokeOpacity={0.95}
            />
          );
        })}

        {/* nodes */}
        {nodes.map((n) => (
          <Node
            key={n.id}
            node={n}
            activity={activityMap[n.id] || 0}
            accent={brand}
            onHover={(node, e) => setHovered({ node, x: e.clientX, y: e.clientY })}
            onLeave={() => setHovered(null)}
            onClick={(node) => setSelected(node)}
          />
        ))}
        </svg>

        {/* Compact Alert Activity mini-chart (moved below on small screens) */}
        <VStack w={{ base: '100%', md: '220px' }} align="stretch" spacing={2}>
          <Text fontSize="sm" color="gray.200" fontWeight="600">Alert Activity</Text>
          <Box h="80px" px={2} bg={theme.colors.gray?.[900] || '#071015'} borderRadius="md" display="flex" alignItems="flex-end" gap={2}>
            {alertActivity.map((v, i) => {
              const max = Math.max(...alertActivity);
              const h = max === 0 ? 4 : Math.max(4, Math.round((v / max) * 72));
              const active = v > 0;
              return (
                <Box key={i} w="8px" h={`${h}px`} bg={active ? brand : theme.colors.gray?.[700]} borderRadius="2px" />
              );
            })}
          </Box>
          <Text fontSize="xs" color="gray.400">Recent alerts over time</Text>
        </VStack>
      </Flex>

      {/* Hover info */}
      {hovered && (
        <Box position="absolute" left={4} top={4} pointerEvents="none" bg="gray.900" color="white" px={3} py={2} borderRadius="md" boxShadow="0 4px 20px rgba(0,0,0,0.6)">
          <Text fontSize="sm" fontWeight="600">{hovered.node.label}</Text>
          <Text fontSize="xs">MITRE: {hovered.node.mitre}</Text>
          <Text fontSize="xs">Stage: {hovered.node.stage}</Text>
        </Box>
      )}

      {selected && (
        <Box mt={3} p={3} bg="gray.900" borderRadius="md" color="#cbd5e1" border="1px solid" borderColor="gray.700">
          <Text fontWeight="600">Selected: {selected.label}</Text>
          <Text fontSize="sm">Technique: {selected.mitre}</Text>
          <Text fontSize="sm">Kill Chain Stage: {selected.stage}</Text>
        </Box>
      )}
    </Box>
  );
};

export default ThreatGraph;
