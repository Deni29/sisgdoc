import assert from 'node:assert/strict';

const base = process.env.SMOKE_BASE_URL ?? 'http://localhost:3000';
const login = await fetch(new URL('/', base), { redirect: 'manual' });
assert.equal(login.status, 200);
assert.match(await login.text(), /Por favor faça o login/);

for (const path of ['/dashboard', '/dashboard/document', '/dashboard/document/create',
    '/dashboard/document/test/edit', '/dashboard/reports', '/dashboard/settings', '/dashboard/user']) {
    const response = await fetch(new URL(path, base), { redirect: 'manual' });
    assert.ok([302, 303, 307, 308].includes(response.status), path + ': ' + response.status);
    assert.equal(new URL(response.headers.get('location'), base).pathname, '/', path);
}

const session = await fetch(new URL('/api/auth/session', base));
assert.equal(session.status, 200);
assert.equal(await session.json(), null);
console.log('Security smoke passed: login, seven protected routes, and unauthenticated Auth.js session.');
