import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/server.js";

describe('GET /:productId/trend', () => {
  it('should return 400 if days is a negative number', async () => {
    const response = await request(app).get('/api/products/101/trend?days=-5');

    expect(response.status).toBe(400);
    expect(response.body.error).toContain('positive number');
  });
});
