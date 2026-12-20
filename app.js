const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.set('trust proxy', true);

app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[ACCESS] ${timestamp} | IP: ${req.ip} | ${req.method} ${req.originalUrl}`);
  next();
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
