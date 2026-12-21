import javaIcon from "../../assets/icons/java.svg"
import reactIcon from "../../assets/icons/react.svg"
import javascriptIcon from "../../assets/icons/javascript.svg"
import html5Icon from "../../assets/icons/html5.svg"
import css3Icon from "../../assets/icons/css3.svg"
import mysqlIcon from "../../assets/icons/mysql.svg"
import awsIcon from "../../assets/icons/aws.svg"
import npmIcon from "../../assets/icons/npm.svg"
import gitIcon from "../../assets/icons/git.svg"
import githubIcon from "../../assets/icons/github.svg"
import intellijIcon from "../../assets/icons/intellij.svg"
import springBootIcon from "../../assets/icons/spring-boot.svg"
import springIcon from "../../assets/icons/spring.svg"
import vscodeIcon from "../../assets/icons/vscode.svg"

import "./TechStack.css"

function TechIcon({ src, size = 24, className }) {
    return (
        <img
            className={className}
            src={src}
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
            { name: "Java", icon: <TechIcon src={javaIcon} /> },
            {
                name: "Spring Boot",
                icon: (
                    <img src={springBootIcon} alt="" width={24} height={24} />
                ),
            },
            { name: "Spring", icon: <TechIcon src={springIcon} /> },
            { name: "MyBatis" },
            { name: "JPA" },
        ],
    },
    {
        category: "Frontend",
        skills: [
            { name: "React", icon: <TechIcon src={reactIcon} /> },
            { name: "JavaScript", icon: <TechIcon src={javascriptIcon} /> },
            { name: "HTML5", icon: <TechIcon src={html5Icon} /> },
            { name: "CSS3", icon: <TechIcon src={css3Icon} /> },
        ],
    },
    {
        category: "Database",
        skills: [
            { name: "MySQL", icon: <TechIcon src={mysqlIcon} size={30} /> },
        ],
    },
    {
        category: "DevOps",
        skills: [
            { name: "AWS", icon: <TechIcon src={awsIcon} className="tech-icon-aws" /> },
        ],
    },
    {
        category: "Tools",
        skills: [
            { name: "npm", icon: <TechIcon src={npmIcon} size={30} /> },
            { name: "Git", icon: <TechIcon src={gitIcon} /> },
            { name: "GitHub", icon: <TechIcon src={githubIcon} className="tech-icon-github" /> },
            { name: "IntelliJ IDEA", icon: <TechIcon src={intellijIcon} /> },
            { name: "VS Code", icon: <img src={vscodeIcon} alt="" width={24} height={24} /> },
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
