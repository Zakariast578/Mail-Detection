
import React, { useState, useEffect } from "react";
import { Sun, Moon, Mail } from "lucide-react";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark";
    }
    return true;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <nav className="w-full bg-slate-900/90 dark:bg-slate-950/90 shadow-lg px-4 py-3 flex items-center justify-between sticky top-0 z-50 backdrop-blur-md">
      <div className="flex items-center gap-2 text-indigo-400 font-bold text-xl">
        <Mail className="h-6 w-6" />
        <span>Spam Protection</span>
      </div>
      <div className="flex items-center gap-4">
        <a href="#" className="text-slate-300 hover:text-indigo-400 font-medium transition-colors">Home</a>
        <a href="#how" className="text-slate-300 hover:text-indigo-400 font-medium transition-colors">How It Works</a>
        <a href="#about" className="text-slate-300 hover:text-indigo-400 font-medium transition-colors">About</a>
        <button
          aria-label="Toggle dark mode"
          onClick={() => setDarkMode((d) => !d)}
          className="ml-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-indigo-400 transition-colors"
        >
          {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
