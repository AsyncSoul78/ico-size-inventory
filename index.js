const fs = require('node:fs')

function inventory(data) {
  if (data.length < 6 || data.readUInt32LE(0) !== 65536) throw Error('Expected an ICO header')
  const count = data.readUInt16LE(4)
  const end = 6 + count * 16
  if (!count || end > data.length) throw Error('Incomplete directory')
  const sizes = []
  for (let i = 6; i < end; i += 16) {
    const length = data.readUInt32LE(i + 8)
    const offset = data.readUInt32LE(i + 12)
    if (!length || offset < end || offset + length > data.length) throw Error('Invalid image range at byte ' + i)
    sizes.push((data[i] || 256) + 'x' + (data[i+1] || 256))
  }
  return sizes
}

module.exports = inventory
if (require.main === module) {
  try { console.log(inventory(fs.readFileSync(process.argv[2])).join(', ')) }
  catch (error) { console.error(error.message); process.exitCode = 1 }
}
