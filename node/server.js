const fs = require("fs");
const path = require("path");
const express = require("express");

const logDir = "/var/log/node";
fs.mkdirSync(logDir, { recursive: true });

const logStream = fs.createWriteStream(
  path.join(logDir, "app.log"),
  { flags: "a" }
);

const app = express();

app.use((req, res, next) => {
  logStream.write(`${new Date().toISOString()} ${req.method} ${req.url}\n`);
  next();
});

app.get("/", (req, res) => {
  res.send("Hello from Node.js");
});

app.listen(3000);

