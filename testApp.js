// server.js
const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to log requests
app.use((req, res, next) => {
  console.log(`${req.method} request for '${req.url}'`);
  next();
});

// Root route
app.get("/", (req, res) => {
  res.send("🚀 Express server is running successfully!");
});

// Test route
app.get("/test", (req, res) => {
  res.json({ message: "This is a test route", status: "ok" });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});
