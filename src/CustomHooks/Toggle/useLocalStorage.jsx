import { useState } from "react";

export const useToggle = (key, initialValue) => {
    let storedValue = localStorage.getItem(key);

    let [theme, setTheme] = useState(
        storedValue ? JSON.parse(storedValue) : initialValue
    );

    function update(newValue) {
        setTheme(newValue);
        localStorage.setItem(key, JSON.stringify(newValue));
    }

    return [theme, update];
};
