const express = require('express');
const app = express();
const PORT = 8080;

app.get('/', (req, res) => {
  res.json({
    message: 'Hello from Dockerized Node.js App!',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime()
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
