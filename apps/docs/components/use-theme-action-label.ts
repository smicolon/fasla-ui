"use client"

import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { useTheme } from "next-themes"

/**
 * The theme button's aria-label: what a press does, in the page's language.
 * It is set only once the page has hydrated and knows the theme in effect, so
 * the server render never guesses; until then the button keeps its sr-only
 * names, which CSS picks by theme.
 */
export function useThemeActionLabel(): string | undefined {
  const { resolvedTheme } = useTheme()
  const t = useTranslations("nav")
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!mounted || !resolvedTheme) return undefined
  return resolvedTheme === "dark" ? t("themeToLight") : t("themeToDark")
}
