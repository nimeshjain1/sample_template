const port = process.env.PORT || 8080;

const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ service: '${{ values.name }}', status: 'ok' }));
});

server.listen(port, () => {
  console.log(`listening on ${port}`);
});
