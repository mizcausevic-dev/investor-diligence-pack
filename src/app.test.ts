import request from "supertest";
import { describe, expect, it } from "vitest";

import { createApp } from "./app.js";

describe("investor-diligence-pack app", () => {
  it("serves each html route", async () => {
    const htmlRoutes = ["/", "/diligence-lane", "/risk-register", "/benchmark-pack", "/investment-story", "/verification", "/docs"];
    const app = createApp();

    for (const route of htmlRoutes) {
      const response = await request(app).get(route);
      expect(response.status).toBe(200);
      expect(response.type).toMatch(/html/);
    }
  });

  it("serves each json route", async () => {
    const apiRoutes = [
      "/api/dashboard/summary",
      "/api/diligence-lane",
      "/api/risk-register",
      "/api/benchmark-pack",
      "/api/investment-story",
      "/api/verification",
      "/api/sample"
    ];
    const app = createApp();

    for (const route of apiRoutes) {
      const response = await request(app).get(route);
      expect(response.status).toBe(200);
      expect(response.type).toMatch(/json/);
    }
  });
});
