// After building, run with pnpm exec jest --roots test --runTestsByPath test/keyboard.test.js
const { keyboard } = require('../dist/bramble.cjs')

function press(key, code) {
  const options = { key, code, bubbles: true, cancelable: true }
  const event = new KeyboardEvent('keydown', options)
  document.activeElement.dispatchEvent(event)
  document.activeElement.dispatchEvent(new KeyboardEvent('keyup', options))
  return event.defaultPrevented
}

test('only the focused canvas prevents scrolling on arrows and space', () => {
  const input = document.createElement('input')
  const canvas = document.createElement('canvas')
  document.body.appendChild(input)
  document.body.appendChild(canvas)
  input.focus()

  keyboard.create(canvas).start()
  expect(document.activeElement).toBe(input)
  expect(press(' ', 'Space')).toBe(false)
  expect(press('ArrowLeft', 'ArrowLeft')).toBe(false)

  canvas.focus()
  expect(press(' ', 'Space')).toBe(true)
  expect(press('ArrowLeft', 'ArrowLeft')).toBe(true)
  expect(press('Tab', 'Tab')).toBe(false)

  input.focus()
  expect(press(' ', 'Space')).toBe(false)
})

test('keeps an explicit canvas tab index', () => {
  const canvas = document.createElement('canvas')
  canvas.tabIndex = -1
  keyboard.create(canvas).start()
  expect(canvas.tabIndex).toBe(-1)
})
