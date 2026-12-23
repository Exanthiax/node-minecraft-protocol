/* eslint-env mocha */
const assert = require('assert')
const { createSerializer, createDeserializer } = require('minecraft-protocol')

const packets = {
  linear: { hex: '35' + '07' + '01' + '0001fffe0003', move: { onGround: true, steps: [{ dX: 1, dY: -2, dZ: 3, ticks: 0 }] } },
  stepped: { hex: '35' + '07' + '04' + '010001fffe0003' + '020004fffb0006', move: { onGround: false, steps: [{ dX: 1, dY: -2, dZ: 3, ticks: 1 }, { dX: 4, dY: -5, dZ: 6, ticks: 2 }] } }
}

describe('entityDelta', () => {
  const options = { state: 'play', version: '26.3' }
  for (const [name, { hex, move }] of Object.entries(packets)) {
    it(`round-trips ${name} movement`, () => {
      const buffer = createSerializer({ ...options, isServer: true }).createPacketBuffer({ name: 'rel_entity_move', params: { entityId: 7, move } })
      assert.strictEqual(buffer.toString('hex').slice(2), hex.slice(2))
      const { data } = createDeserializer({ ...options, isServer: false }).parsePacketBuffer(buffer)
      assert.deepStrictEqual(data.params, { entityId: 7, move })
    })
  }
})
