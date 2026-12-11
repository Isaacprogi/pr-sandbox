const test = require('node:test')
const assert = require('node:assert')
const { modulo } = require('../src/calc')

test('modulo', () => assert.strictEqual(modulo(7, 3), 1))
test('modulo by zero throws', () => assert.throws(() => modulo(1, 0), /Division by zero/))
