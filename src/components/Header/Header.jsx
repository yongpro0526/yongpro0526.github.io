import { useLayoutEffect, useRef, useState } from "react";
import { MdClose, MdDarkMode, MdLightMode, MdMenu } from "react-icons/md";
import { NavLink } from "react-router-dom";
import "./Header.css";

const themeKey = "portfolio-theme";

function getInitialTheme() {
    try {
        const saved = localStorage.getItem(themeKey);
        if (saved === "dark" || saved === "light") return saved;
    } catch {
        // The toggle still works when browser storage is unavailable.
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function Header() {
    const [theme, setTheme] = useState(getInitialTheme);
    const [menuOpen, setMenuOpen] = useState(false);
    const menuButton = useRef(null);
    const closeMenu = () => setMenuOpen(false);

    useLayoutEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    function toggleTheme() {
        const nextTheme = theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
        try {
            localStorage.setItem(themeKey, nextTheme);
        } catch {
            // Keep the current-page selection even without storage.
        }
    }

    function handleKeyDown(event) {
        if (event.key === "Escape" && menuOpen) {
            closeMenu();
            menuButton.current?.focus();
        }
    }

    return (
        <header className="header" onKeyDown={handleKeyDown}>
            <NavLink to="/" end className="header-logo" onClick={closeMenu}>
                이용훈
            </NavLink>
            <button
                ref={menuButton}
                type="button"
                className="header-menu-toggle"
                aria-label={menuOpen ? "주 메뉴 닫기" : "주 메뉴 열기"}
                aria-expanded={menuOpen}
                aria-controls="header-navigation"
                onClick={() => setMenuOpen((open) => !open)}
            >
                {menuOpen ? <MdClose aria-hidden="true" /> : <MdMenu aria-hidden="true" />}
            </button>
            <nav
                id="header-navigation"
                className={menuOpen ? "header-nav is-open" : "header-nav"}
                aria-label="주 메뉴"
            >
                <ul className="header-menu">
                    <li><NavLink to="/about" onClick={closeMenu}>About</NavLink></li>
                    <li><NavLink to="/projects" onClick={closeMenu}>Projects</NavLink></li>
                    <li><NavLink to="/contact" onClick={closeMenu}>Contact</NavLink></li>
                    <li>
                        <button
                            className="header-theme-button"
                            type="button"
                            aria-label={theme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환"}
                            onClick={toggleTheme}
                        >
                            {theme === "dark" ? <MdLightMode aria-hidden="true" /> : <MdDarkMode aria-hidden="true" />}
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;
