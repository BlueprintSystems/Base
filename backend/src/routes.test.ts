// See https://hono.dev/docs/helpers/testing

import { testClient } from 'hono/testing';
import { describe, it, expect } from 'vitest';

import { app } from './routes.ts';

describe('GET /health', () => {
  it('should succeed (200)', async () => {
    const client = testClient(app);

    const res = await client.health.$get();

    expect(res.status).toBe(200);
  });

  it('should return "up"', async () => {
    const client = testClient(app);

    const res = await client.health.$get();

    await expect(res.text()).resolves.toBe('up');
  });
});

// Meant to be removed as soon as actual work is started
describe('GET /hello', () => {
  it('should succeed (200)', async () => {
    const client = testClient(app);

    const res = await client.hello.$get();

    expect(res.status).toBe(200);
  });

  it('should wave back', async () => {
    const client = testClient(app);

    const res = await client.hello.$get();

    await expect(res.json()).resolves.toStrictEqual({ message: 'Hello world!' });
  });
});
