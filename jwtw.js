/**
 * 🧠 Middleware Implementation for Logging and Bearer Token Authentication
 *
 * 👉 Instructions to Run:
 * 1. Run:
 *      npm init -y
 *      npm install express
 * 2. Start the server:
 *      node server.js
 * 3. Test using Postman or curl:
 *      - Public route: GET http://localhost:5000/public
 *      - Protected route: GET http://localhost:5000/protected
 *        Add header: Authorization: Bearer mysecrettoken
 */

const express = require("express");
const app = express();

// ✅ Middleware 1: Logging every incoming request
function requestLogger(req, res, next) {
  const currentTime = new Date().toLocaleString();
  console.log(`[${currentTime}] ${req.method} ${req.url}`);
  next(); // move to next middleware or route
}

// ✅ Middleware 2: Bearer Token Authentication for protected routes
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(401).json({ error: "Authorization header missing" });
  }

  const token = authHeader.split(" ")[1];
  if (token === "mysecrettoken") {
    next(); // valid token → allow access
  } else {
    return res.status(403).json({ error: "Invalid or missing Bearer token" });
  }
}

// ✅ Apply logging middleware globally (for all routes)
app.use(requestLogger);

// ✅ Public route (no authentication required)
app.get("/public", (req, res) => {
  res.json({
    message: "Welcome to the Public Route — no token required!",
  });
});

// ✅ Protected route (requires Bearer token)
app.get("/protected", authenticateToken, (req, res) => {
  res.json({
    message: "Access granted to Protected Route ✅",
    info: "You are authorized using a valid Bearer token.",
  });
});

// ✅ Default route
app.get("/", (req, res) => {
  res.send("🚀 Express Middleware Example Running — visit /public or /protected");
});

// ✅ Start the server
const PORT = 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
