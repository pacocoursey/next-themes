import type { Attribute, ThemeProviderProps } from './types'

// Keep this self-contained so the inline script can use it before hydration.
export const getStoredTheme = (
  theme: string | null,
  defaultTheme: string,
  attribute: Attribute | Attribute[],
  value?: ThemeProviderProps['value']
) => {
  if (!theme) return defaultTheme

  // DOMTokenList rejects ASCII whitespace in the class after value mapping.
  const usesClass = Array.isArray(attribute) ? attribute.includes('class') : attribute === 'class'
  return usesClass && /[\t\n\f\r ]/.test(value?.[theme] || theme) ? defaultTheme : theme
}

export const script = (
  getStoredTheme,
  attribute,
  storageKey,
  defaultTheme,
  forcedTheme,
  themes,
  value,
  enableSystem,
  enableColorScheme
) => {
  const el = document.documentElement
  const systemThemes = ['light', 'dark']

  function updateDOM(theme: string) {
    const attributes = Array.isArray(attribute) ? attribute : [attribute]

    attributes.forEach(attr => {
      const isClass = attr === 'class'
      const classes = isClass && value ? themes.map(t => value[t] || t) : themes
      if (isClass) {
        el.classList.remove(...classes)
        el.classList.add(value && value[theme] ? value[theme] : theme)
      } else {
        el.setAttribute(attr, theme)
      }
    })

    setColorScheme(theme)
  }

  function setColorScheme(theme: string) {
    if (enableColorScheme && systemThemes.includes(theme)) {
      el.style.colorScheme = theme
    }
  }

  function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  if (forcedTheme) {
    updateDOM(forcedTheme)
  } else {
    try {
      const stored = localStorage.getItem(storageKey)
      const themeName = getStoredTheme(stored, defaultTheme, attribute, value)
      const isSystem = enableSystem && themeName === 'system'
      const theme = isSystem ? getSystemTheme() : themeName
      updateDOM(theme)
    } catch (e) {
      //
    }
  }
}
