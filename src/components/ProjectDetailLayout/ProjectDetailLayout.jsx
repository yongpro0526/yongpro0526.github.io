import "./ProjectDetailLayout.css";

const projectSections = [
    {
        id: "overview",
        title: "프로젝트 개요",
    },
    {
        id: "my-role",
        title: "담당 역할",
    },
    {
        id: "tech-stack",
        title: "기술 스택",
    },
    {
        id: "architecture",
        title: "구조 설계",
    },
    {
        id: "features",
        title: "주요 기능",
    },
    {
        id: "troubleshooting",
        title: "문제 해결",
    },
    {
        id: "retrospective",
        title: "회고",
    },
];

function ProjectDetailLayout({ title, sections, summary, actions }) {
    const visibleSections = projectSections.filter(({ id }) => sections?.[id]);

    return (
        <article className="project-detail">
            <header className="project-detail-intro">
                <h1>{title}</h1>
                {summary && <p>{summary}</p>}
                {actions}
            </header>

            {visibleSections.length > 1 && (
                <nav className="project-toc" aria-label="프로젝트 목차">
                    <ul>
                        {visibleSections.map(({ id, title: sectionTitle }) => (
                            <li key={id}><a href={`#${id}`}>{sectionTitle}</a></li>
                        ))}
                    </ul>
                </nav>
            )}

            {visibleSections.map(({ id, title: sectionTitle }) => (
                <section className="project-section" id={id} key={id}>
                    <h2>{sectionTitle}</h2>
                    <div className="project-section-body">{sections[id]}</div>
                </section>
            ))}
        </article>
    );
}

export default ProjectDetailLayout;
