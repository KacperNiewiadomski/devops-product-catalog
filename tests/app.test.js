
const { test } = require('node:test');
const assert = require('node:assert/strict');

const {
    renderHome,
    renderProducts
} = require('../dist/views.js');

test('Home page should contain title and products link', () => {
    const html = renderHome();

    assert.ok(html.includes('Katalog produktów'));
    assert.ok(html.includes('href="/products"'));
});

test('Products page should contain all products', () => {
    const html = renderProducts();

    assert.ok(html.includes('Tablet'));
    assert.ok(html.includes('Monitor'));
    assert.ok(html.includes('Klawiatura'));
});
