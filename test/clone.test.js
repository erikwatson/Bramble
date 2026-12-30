import assert from 'node:assert/strict'
import test from 'node:test'
import { clone } from '../src/utils/object.ts'

test('deep clones an array and its objects independently', () => {
  const points = [{ x: 1 }, { x: 2 }]
  const copy = clone(points)

  assert.deepEqual(copy, points)
  copy[0].x = 3
  copy.push({ x: 4 })
  assert.deepEqual(points, [{ x: 1 }, { x: 2 }])
})

test('preserves nested arrays, empty arrays and null values', () => {
  const grid = { rows: [[1, null], []] }
  const copy = clone(grid)

  assert.deepEqual(copy, grid)
  assert.notEqual(copy.rows, grid.rows)
  assert.notEqual(copy.rows[0], grid.rows[0])
  assert.notEqual(copy.rows[1], grid.rows[1])
})

test('preserves holes, including those at the end of an array', () => {
  const slots = new Array(4)
  slots[1] = undefined

  assert.deepEqual(clone(slots), slots)
})
