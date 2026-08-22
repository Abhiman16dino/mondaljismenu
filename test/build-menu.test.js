const test = require('node:test');
const assert = require('node:assert/strict');
const { parseMenuYaml, validateMenu } = require('../scripts/build-menu.js');

test('parses category items and featured flags', () => {
  const menu = parseMenuYaml(`categories:\n  - name: Tea\n    icon: tea\n    items:\n      - name: Small Tea\n        price: 5\n        featured: true\n`);
  assert.deepEqual(menu.categories[0], {
    name: 'Tea', icon: 'tea', items: [{ name: 'Small Tea', price: 5, featured: true }]
  });
});

test('rejects non-positive item prices', () => {
  assert.throws(() => validateMenu({ categories: [{ name: 'Tea', items: [{ name: 'Small Tea', price: 0 }] }] }), /positive numeric price/);
});
