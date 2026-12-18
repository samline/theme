// @vitest-environment node
import { expect, it } from 'vitest'
import { createTheme } from '../src/index'

it('supports the default system mode in a server process', () => {
  for (const theme of [createTheme(), createTheme({ defaultMode: 'system' })]) {
    expect(theme.mode).toBe('system')
    expect(theme.theme).toBe('light')
    theme.toggle()
    expect(theme.theme).toBe('light')
    theme.destroy()
  }
})
