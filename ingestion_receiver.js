const http = require('http');
const port = process.env.PORT || 3002;

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  if (req.method === 'POST' && req.url === '/api/logs') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const count = Array.isArray(payload.logs) ? payload.logs.length : 0;
        console.log(`[Receiver] ${new Date().toISOString()} Received ${count} logs, api_key=${payload.api_key}`);
        if (count > 0) console.log(JSON.stringify(payload.logs.slice(0, Math.min(3, count)), null, 2));
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'received', count }));
      } catch (err) {
        console.error('[Receiver] JSON parse error:', err);
        res.writeHead(400, { 'Content-Type': 'text/plain' });
        res.end('Invalid JSON');
      }
    });
    return;
  }

  res.writeHead(404);
  res.end();
});

server.listen(port, () => console.log(`[Receiver] Listening on http://localhost:${port}`));

process.on('SIGINT', () => {
  console.log('[Receiver] Shutting down');
  server.close(() => process.exit(0));
});
