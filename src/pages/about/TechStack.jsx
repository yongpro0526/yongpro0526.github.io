import { VscVscode } from "react-icons/vsc"

import "./TechStack.css"

function Devicon({ asset, size = 24 }) {
    return (
        <img
            src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${asset}.svg`}
            alt=""
            width={size}
            height={size}
        />
    );
}

const techStacks = [
    {
        category: "Backend",
        skills: [
            { name: "Java", icon: <Devicon asset="java/java-original" /> },
            {
                name: "Spring Boot",
                icon: (
                    <svg fill="#6DB33F" viewBox="0 0 24 24" width={24} height={24}>
                        <path d="m23.693 10.7058-4.73-8.1844c-.4094-.7106-1.4166-1.2942-2.2402-1.2942H7.2725c-.819 0-1.8308.5836-2.2402 1.2942L.307 10.7058c-.4095.7106-.4095 1.873 0 2.5837l4.7252 8.189c.4094.7107 1.4166 1.2943 2.2402 1.2943h9.455c.819 0 1.826-.5836 2.2402-1.2942l4.7252-8.189c.4095-.7107.4095-1.8732 0-2.5838zM10.9763 5.7547c0-.5365.4377-.9742.9742-.9742s.9742.4377.9742.9742v5.8217c0 .5366-.4377.9742-.9742.9742s-.9742-.4376-.9742-.9742zm.9742 12.4294c-3.6427 0-6.6077-2.965-6.6077-6.6077.0047-2.0896.993-4.0521 2.6685-5.304a.8657.8657 0 0 1 1.2142.1788.8657.8657 0 0 1-.1788 1.2143c-2.1602 1.6048-2.612 4.6592-1.0072 6.8194 1.6049 2.1603 4.6593 2.612 6.8195 1.0072 1.2378-.9177 1.9673-2.372 1.9673-3.9157a4.8972 4.8972 0 0 0-1.9861-3.925c-.386-.2824-.466-.8284-.1836-1.2143.2824-.386.8283-.466 1.2143-.1835 1.6895 1.2471 2.6826 3.2238 2.6873 5.3228 0 3.6474-2.965 6.6077-6.6077 6.6077z" />
                    </svg>
                ),
            },
            { name: "MyBatis" },
            { name: "JPA" },
        ],
    },
    {
        category: "Frontend",
        skills: [
            { name: "React", icon: <Devicon asset="react/react-original" /> },
            { name: "JavaScript", icon: <Devicon asset="javascript/javascript-plain" /> },
            { name: "HTML5", icon: <Devicon asset="html5/html5-original" /> },
            { name: "CSS3", icon: <Devicon asset="css3/css3-original" /> },
        ],
    },
    {
        category: "Database",
        skills: [
            { name: "MySQL", icon: <Devicon asset="mysql/mysql-original-wordmark" size={30} /> },
        ],
    },
    {
        category: "DevOps",
        skills: [
            { name: "AWS", icon: <Devicon asset="amazonwebservices/amazonwebservices-original" /> },
        ],
    },
    {
        category: "Tools",
        skills: [
            { name: "npm", icon: <Devicon asset="npm/npm-original-wordmark" size={30} /> },
            { name: "Git", icon: <Devicon asset="git/git-original" /> },
            { name: "GitHub", icon: <Devicon asset="github/github-original" /> },
            { name: "IntelliJ IDEA", icon: <Devicon asset="intellij/intellij-original" /> },
            { name: "VS Code", icon: <VscVscode />, color: "#0078b9" },
        ]
    }
];

function TechStack() {
    return (
        <section className="tech-stack-page">
            <h1>Tech Stack</h1>

            <div className="tech-category-grid">
                {techStacks.map((group) => (
                    <section className="tech-category" key={group.category}>
                        <h2>{group.category}</h2>

                        <ul className="tech-list">
                            {group.skills.map((skill) => (
                                <li className="tech-item" key={skill.name}>
                                    {skill.icon && (
                                        <span
                                            className="tech-icon"
                                            aria-hidden="true"
                                            style={{ color: skill.color }}
                                        >
                                            {skill.icon}
                                        </span>
                                    )}
                                    <span className="tech-name">{skill.name}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </section>
    );
}

export default TechStack;
