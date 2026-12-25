import { useContext, useState, useRef, useEffect } from "react";

import { AppContext } from "../../context/AppContext";

import {
  FiSun,
  FiMoon,
  FiMonitor,
  FiChevronDown,
} from "react-icons/fi";

export default function ThemeDropdown() {

  const ctx = useContext(AppContext);

  if (!ctx) return null;

  const {
    theme,
    setTheme,
  } = ctx;

  const [open, setOpen] =
    useState(false);

  const panelRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
    if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
    }
    };

    if (open) {
    document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
    document.removeEventListener("mousedown", handleClickOutside);
    };
}, [open]);



  const themeMap = {
    light: <FiSun />,
    dark: <FiMoon />,
    system: <FiMonitor />,
  };

  return (
    <div className="theme-dropdown" ref={panelRef}>

      <button
        className="topbar-icon-btn"
        onClick={() => setOpen(!open)}
      >

        {
          themeMap[
            theme as keyof typeof themeMap
          ]
        }

        <FiChevronDown />

      </button>

      {open && (
        <div className="theme-menu">

          <button
            onClick={() => {
              setTheme("light");
              setOpen(false);
            }}
          >
            <FiSun />

            Light
          </button>

          <button
            onClick={() => {
              setTheme("dark");
              setOpen(false);
            }}
          >
            <FiMoon />

            Dark
          </button>

          <button
            onClick={() => {
              setTheme("system");
              setOpen(false);
            }}
          >
            <FiMonitor />

            System
          </button>

        </div>
      )}

    </div>
  );
}