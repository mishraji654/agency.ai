import React, { useEffect } from 'react'
import assets from '../assets/assets'

const ThemeToggleBtn = ({ theme, setTheme }) => {
    useEffect(() => {
        const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (!theme) {
            setTheme(prefersDarkMode ? 'dark' : 'light');
        }
    }, [theme, setTheme]);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else if (theme === 'light') {
            document.documentElement.classList.remove('dark');
        }
        if (theme) {
            localStorage.setItem('theme', theme);
        }
    }, [theme]);

    if (!theme) return null; // jab tak theme set na ho tab tak kuch render mat karo

    return (
        <button>
            {theme === 'dark' ? (
                <img
                    onClick={() => setTheme('light')}
                    src={assets.sun_icon}
                    className="w-8 h-8 p-1.5 border border-gray-500 rounded-full"
                    alt="Light Mode"
                />
            ) : (
                <img
                    onClick={() => setTheme('dark')}
                    src={assets.moon_icon}
                    className="w-8 h-8 p-1.5 border border-gray-500 rounded-full"
                    alt="Dark Mode"
                />
            )}
        </button>
    )
}

export default ThemeToggleBtn
