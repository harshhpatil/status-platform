import "dotenv/config"
import express from "express";
import client from "prom-client";

const app = express();
const port = process.env.PORT || 3000;

// initializing the prometheus client
client.collectDefaultMetrics();

// setting up an counter for total http requests handelled by the server in lifetime
const httpRequests = new client.Counter({
  name: "http_requests_total",
  help: "total http requests",
  labelNames: ["method", "route", "status"],
});

// middleware for incrementing and loggin the requests
app.use((req, res, next) => {
  res.on("finish", () => {
    httpRequests.inc({
      method: req.method,
      route: req.path,
      status: res.statusCode,
    });
  });

  next();
});

app.get("/health", async (_req, res) => {
  res.send("hitted the health route..!!")
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(port, () => {
  console.log(`status-platform-api listing on https://127.0.0.1:${port}`);
});
