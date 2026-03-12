const http = require('http');
const config = require('./config');
const { handleCreditRoutes } = require('./routes/credit');
const { handleAdvisoryRoutes } = require('./routes/advisory');

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.url.startsWith(`${config.apiPrefix}/credit`)) {
    return handleCreditRoutes(req, res);
  }

  if (req.url.startsWith(`${config.apiPrefix}/advisory`)) {
    return handleAdvisoryRoutes(req, res);
  }

  res.writeHead(200);
  res.end(JSON.stringify({ message: 'Street Credit Advisory API', version: '1.0.0' }));
});

server.listen(config.port, () => {
  console.log(`Street Credit Advisory server running on port ${config.port}`);
});

module.exports = server;
