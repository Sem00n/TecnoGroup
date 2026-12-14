"use client"

import { useTheme } from "next-themes"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faToggleOn, faToggleOff } from "@fortawesome/free-solid-svg-icons"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      onClick={() =>
        setTheme(resolvedTheme === "dark" ? "light" : "dark")
      }
    >
      <FontAwesomeIcon
        icon={resolvedTheme === "dark" ? faToggleOn : faToggleOff}
        className="text-3xl"
      />
    </button>
  )
}