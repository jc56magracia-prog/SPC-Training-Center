"use client"

import { createContext, useContext, type ReactNode } from "react"

interface ThemeContextValue {
  theme: "monochrome"
}

const ThemeContext = createContext<ThemeContextValue>({ theme: "monochrome" })

export function useTheme() {
  return useContext(ThemeContext)
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeContext.Provider value={{ theme: "monochrome" }}>
      {children}
    </ThemeContext.Provider>
  )
}
