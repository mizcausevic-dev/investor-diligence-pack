import assert from "node:assert/strict";

import app from "../src/app.js";

const server = app.listen(0);
const address = server.address();

assert(address && typeof address === "object");
const baseUrl = `http://127.0.0.1:${address.port}`;

const htmlRoutes = ["/", "/diligence-lane", "/risk-register", "/benchmark-pack", "/investment-story", "/verification", "/docs"];
const apiRoutes = [
  "/api/dashboard/summary",
  "/api/diligence-lane",
  "/api/risk-register",
  "/api/benchmark-pack",
  "/api/investment-story",
  "/api/verification",
  "/api/sample"
];

try {
  for (const route of htmlRoutes) {
    const response = await fetch(`${baseUrl}${route}`);
    assert.equal(response.status, 200);
  }

  for (const route of apiRoutes) {
    const response = await fetch(`${baseUrl}${route}`);
    assert.equal(response.status, 200);
  }

  console.log("smoke_check: ok");
} finally {
  server.close();
}
