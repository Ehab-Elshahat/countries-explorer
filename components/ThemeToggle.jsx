/** @format */

"use client";
import React, { useEffect, useState } from "react";
import { FaRegMoon } from "react-icons/fa";
import { FaMoon } from "react-icons/fa";
import { useTheme } from "next-themes";

function ThemeToggle() {
  const { theme, systemTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const currentTheme = theme === "system" ? systemTheme : theme;

  return (
    <button
      onClick={() => setTheme(currentTheme === "light" ? "dark" : "light")}
      className="cursor-pointer flex items-center justify-center gap-2 text-sm font-semibold"
    >
      {currentTheme === "light" ? (
        <>
          <FaRegMoon />
          Dark Mode
        </>
      ) : (
        <>
          <FaMoon />
          Light Mode
        </>
      )}
    </button>
  );
}

export default ThemeToggle;
