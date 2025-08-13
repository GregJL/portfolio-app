import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "../lib/utils";

export const ThemeToggle = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    useEffect(() => {
        const darkMode = localStorage.getItem("darkMode");
        if (darkMode === "true") {
            setIsDarkMode(true);
            document.documentElement.classList.add("dark");
        }
    }, []);
    const toggleTheme = () => {
        document.documentElement.classList.toggle("dark");
        setIsDarkMode(!isDarkMode);
        localStorage.setItem("darkMode", !isDarkMode);
    }
    return (
        <button
            onClick={toggleTheme}
            className={cn(
                "fixed max-sm:hidden top-5 right-5 z-50 p-2 rounded-full transition-colors duration-300",
                "focus:outline-hidden"
            )}>
            {isDarkMode ? (
                <Sun className="h-6 w-6 text-yellow-300" /> 
            ) : (
                <Moon className="h-6 w-6 text-blue-900" />
            )}
        </button>
    );
}