import { useEffect, useState } from "react";

export const useTheme = () => {
    const storedTheme = localStorage.getItem("theme");

    const [theme, setTheme] = useState(
        storedTheme ? JSON.parse(storedTheme) : "light"
    );

    useEffect(() => {
        document.body.className = theme;
        localStorage.setItem("theme", JSON.stringify(theme));
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    return { theme, toggleTheme };
};
