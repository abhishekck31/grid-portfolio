"use client"

import * as React from "react"
import { useTheme } from "next-themes"

export function ModeToggle() {
  const { setTheme, theme } = useTheme()

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="p-2 border rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
    >
      Toggle Theme
    </button>
  )
}