// @vitest-environment node

import * as React from 'react'
import { renderToString } from 'react-dom/server'
import { describe, expect, test } from 'vitest'

import { ThemeProvider } from '../src/index'

describe('server rendering', () => {
  test('keeps the init script executable (no type attribute)', () => {
    const html = renderToString(
      <ThemeProvider defaultTheme="light">
        <p>hello</p>
      </ThemeProvider>
    )

    const script = html.match(/<script[^>]*>/)?.[0] ?? ''
    expect(script).toBeTruthy()
    expect(script).not.toContain('type=')
  })
})
