const assert = require('node:assert/strict');
const { test } = require('node:test');
const bcrypt = require('bcrypt');
const { verifyPassword } = require('../app/lib/passwords.ts');
const { authConfig } = require('../auth.config.ts');

test('accepts a correct bcrypt password and rejects the wrong password', async () => {
    const password = 'test-password-only';
    const hash = await bcrypt.hash(password, 10);
    assert.equal(await verifyPassword(password, hash), true);
    assert.equal(await verifyPassword('wrong-password', hash), false);
});

test('rejects plaintext and malformed stored passwords', async () => {
    assert.equal(await verifyPassword('test-plaintext', 'test-plaintext'), false);
    assert.equal(await verifyPassword('test-password-only', '$2b$12$invalid'), false);
});

test('rejects bcrypt truncation and UTF-8 inputs over 72 bytes', async () => {
    const prefix = 'a'.repeat(72);
    const hash = await bcrypt.hash(prefix, 10);
    assert.equal(await verifyPassword(prefix, hash), true);
    assert.equal(await verifyPassword(prefix + 'b', hash), false);
    assert.equal(await verifyPassword('á'.repeat(37), hash), false);
});

test('dashboard authorization denies missing users and fail-open auth objects', () => {
    const authorize = authConfig.callbacks.authorized;
    const request = { nextUrl: new URL('http://localhost/dashboard/document') };
    assert.equal(authorize({ auth: null, request }), false);
    assert.equal(authorize({ auth: { error: 'misconfigured' }, request }), false);
    assert.equal(authorize({ auth: { user: {} }, request }), false);
    assert.equal(authorize({ auth: { user: { email: 'test@example.invalid' } }, request }), true);
});

test('public login remains accessible when unauthenticated', () => {
    const request = { nextUrl: new URL('http://localhost/') };
    assert.equal(authConfig.callbacks.authorized({ auth: null, request }), true);
});
