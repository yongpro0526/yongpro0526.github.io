import { NavLink, useLocation } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
    const location = useLocation();

    const isProjects = location.pathname.startsWith("/projects");
    const isAbout = location.pathname.startsWith("/about");
    const isContact = location.pathname.startsWith("/contact");

    let title = "";
    let items = [];

    if (isProjects) {
        title = "프로젝트";
        items = [
            { label: "On-Sil", path: "/projects/on-sil" },
            { label: "Java Bean", path: "/projects/java-bean" },
            { label: "ChaJava", path: "/projects/chajava" },
        ];
    }

    if (isAbout) {
        title = "소개";
        items = [
            { label: "자기소개", path: "/about/introduce" },
            { label: "기술 스택", path: "/about/tech-stack" },
            { label: "포트폴리오 제작기", path: "/about/portfolio-story" },
        ];
    }

    if (isContact) {
        title = "연락처";
        items = [
            { label: "연락처 정보", path: "/contact" }
        ]
    }

    return (
        <aside className="sidebar">
            <h2 className="sidebar-title">{title}</h2>

            <nav aria-label={`${title} 메뉴`}>
                <ul className="sidebar-menu">
                    {items.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                className="sidebar-link"
                            >
                                {item.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}

export default Sidebar;
