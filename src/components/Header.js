import React, { useEffect } from 'react'
import Logo from '../assets/logo.png';

export default function Header() {
    const [theme, setTheme] = React.useState(JSON.parse(localStorage.getItem('theme')) || "light");

    useEffect(() => {
        localStorage.setItem('theme', JSON.stringify(theme));
        document.documentElement.removeAttribute('class');
        document.documentElement.classList.add(theme);
    }, [theme]);

    return (
        <header>
            <div className="logo">
                <img src={Logo} alt="Taskmate Logo" />
                <span>Task mate</span>
            </div>
            <div className="themeSelector">
                <span className={theme === 'light' ? 'light activeTheme' : ''} onClick={() => setTheme("light")}></span>
                <span className={theme === 'medium' ? 'medium activeTheme' : ''} onClick={() => setTheme("medium")}></span>
                <span className={theme === 'dark' ? 'dark activeTheme' : ''} onClick={() => setTheme("dark")}></span>
                <span className={theme === 'gOne' ? 'gOne activeTheme' : ''} onClick={() => setTheme("gOne")}></span>
                <span className={theme === 'gTwo' ? 'gTwo activeTheme' : ''} onClick={() => setTheme("gTwo")}></span>
                <span className={theme === 'gThree' ? 'gThree activeTheme' : ''} onClick={() => setTheme("gThree")}  ></span>

            </div>
        </header>
    )
}
