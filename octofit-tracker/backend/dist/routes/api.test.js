import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createApp } from '../server.js';
test('API preflight requests return CORS headers', async () => {
    const app = createApp();
    const server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    try {
        const address = server.address();
        if (!address || typeof address === 'string') {
            throw new Error('Server did not bind to a TCP port');
        }
        const response = await fetch(`http://127.0.0.1:${address.port}/api/users/`, {
            method: 'OPTIONS',
            headers: {
                Origin: 'http://localhost:5173',
                'Access-Control-Request-Method': 'GET',
            },
        });
        assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:5173');
        assert.match(response.headers.get('access-control-allow-methods') || '', /GET/i);
    }
    finally {
        server.close();
    }
});
