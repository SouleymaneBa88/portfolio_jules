import assert from 'node:assert/strict'
import { test } from 'node:test'
import { bandOf, drawBand, lettersOf } from './weave.js'

test('une bande par lettre, sans accent ni signe', () => {
  assert.equal(lettersOf('Souleymane BA').length, 12)
  assert.equal(lettersOf('AgriMétéo').join(''), 'AGRIMETEO')
})

test('chaque lettre donne un motif visible et symétrique', () => {
  const drawings = new Set()
  for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
    const band = bandOf(letter)
    for (let y = 0; y < band.height; y++) {
      for (let x = 0; x < band.period; x++) {
        assert.equal(band.isVisible(x, y), band.isVisible(band.period - 1 - x, y))
      }
    }
    const drawing = drawBand(band, band.period)
    assert.ok(drawing)
    drawings.add(drawing)
  }
  assert.ok(drawings.size >= 24)
})
