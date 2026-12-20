const test = require('node:test')
const assert = require('node:assert/strict')
const check = require('./index')
function icon() {
  const b = Buffer.alloc(24)
  b[2] = b[4] = 1
  b[14] = 2
  b[18] = 22
  return b
}
test('zero means 256', () => assert.deepEqual(check(icon()), ['256x256']))
test('truncated image', () => assert.throws(() => check(icon().subarray(0,23)), /range/))
test('rectangular image', () => {
  const b = icon()
  b[6]=16
  b[7]=32
  assert.deepEqual(check(b), ['16x32'])
})
test('missing directory', () => assert.throws(() => check(icon().subarray(0,6)), /directory/))
