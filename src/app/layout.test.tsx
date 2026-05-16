import { expect, test } from 'vitest'
import { metadata, viewport } from './layout'

test('Metadata should contain PWA fields', () => {
  expect(metadata.manifest).toBe('/manifest.json')
  expect(viewport.themeColor).toBe('#000000')
})
