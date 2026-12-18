const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const publicDir = path.join(__dirname, 'public');

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8'
};

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
}

function createServer() {
  return http.createServer((request, response) => {
    const url = new URL(request.url, 'http://localhost');

    if (url.pathname === '/health') {
      sendJson(response, 200, { status: 'ok' });
      return;
    }

    if (url.pathname === '/api/message') {
      sendJson(response, 200, {
        message: 'Hello from Azure Pipelines CI practice!',
        buildId: process.env.BUILD_BUILDID || 'local'
      });
      return;
    }

    const requestedPath = url.pathname === '/' ? '/index.html' : url.pathname;
    const filePath = path.normalize(path.join(publicDir, requestedPath));

    if (!filePath.startsWith(publicDir)) {
      sendJson(response, 403, { error: 'Forbidden' });
      return;
    }

    fs.readFile(filePath, (error, content) => {
      if (error) {
        sendJson(response, 404, { error: 'Not found' });
        return;
      }

      const contentType = contentTypes[path.extname(filePath)] || 'application/octet-stream';
      response.writeHead(200, { 'Content-Type': contentType });
      response.end(content);
    });
  });
}

function add_num(x, y) {
  return x + y;
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  createServer().listen(port, () => {
    console.log(`Web app is running at http://localhost:${port}`);
  });
}

module.exports = { createServer, add_num};
