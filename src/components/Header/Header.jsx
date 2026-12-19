import { useRef, useState } from "react";
import { MdClose, MdMenu } from "react-icons/md";
import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuButton = useRef(null);
    const closeMenu = () => setMenuOpen(false);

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
                        <button className="header-theme-button" type="button" disabled>
                            다크모드
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;
