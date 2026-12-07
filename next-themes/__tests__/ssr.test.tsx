// @vitest-environment node

import * as React from 'react'
import { renderToString } from 'react-dom/server'
import { afterEach, expect, test, vi } from 'vitest'

import { ThemeProvider } from '../src/index'

afterEach(() => {
  vi.restoreAllMocks()
})

test('renders on the server without warnings', () => {
  const consoleSpy = vi.spyOn(console, 'error')

  const html = renderToString(
    <ThemeProvider>
      <p>content</p>
    </ThemeProvider>
  )

  expect(html).toContain('<p>content</p>')
  expect(consoleSpy).not.toHaveBeenCalled()
})
