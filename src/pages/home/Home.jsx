import { Link } from "react-router-dom";
import javaIcon from "../../assets/icons/java.svg";
import springBootIcon from "../../assets/icons/spring-boot.svg";
import reactIcon from "../../assets/icons/react.svg";
import mysqlIcon from "../../assets/icons/mysql.svg";
import onSilIcon from "../../assets/images/on-sil-favicon.ico";

import homeHero from "../../assets/images/home-hero.png";
import "./Home.css";

function Home() {
    return (
        <main className="home">
            <section className="home-hero">
                <img
                    src={homeHero}
                    alt="개발 작업 공간"
                    className="home-hero-image"
                />

                <div className="hero-intro">
                    <h1>이용훈</h1>

                    <p className="intro-role">
                        Web Developer
                    </p>

                    <p className="intro-description">
                        Spring Boot와 React를 활용하여 웹 서비스를 개발하며,
                        요구사항 변화에 유연하게 대응할 수 있는 구조와
                        유지보수성을 고려한 개발을 지향합니다.
                    </p>

                    <div className="intro-actions">
                        <Link to="/projects" className="intro-primary-link">
                            Projects 보기
                        </Link>

                        <Link to="/about" className="intro-secondary-link">
                            About 보기 →
                        </Link>
                    </div>
                </div>
            </section>

            <div className="home-content">
                <section className="featured-project home-section">
                    <h2>Featured Project</h2>

                    <Link
                        to="/projects/on-sil"
                        className="featured-project-link"
                    >
                        <img
                            src={onSilIcon}
                            alt="On-Sil"
                            className="featured-project-icon"
                        />

                        <div className="featured-project-info">
                            <h3>On-Sil</h3>

                            <p className="featured-project-description">
                                원격 스터디 플랫폼
                            </p>

                            <p className="featured-project-stack">
                                React · Spring Boot · MyBatis · MySQL
                            </p>

                            <span className="featured-project-more">
                                View Project →
                            </span>
                        </div>
                    </Link>
                </section>

                <section className="home-tech-stack home-section">
                    <h2>Tech Stack</h2>

                        <p className="home-tech-label">
                            주요 기술 스택
                        </p>

                    <div className="home-tech-list">
                        <div className="home-tech-item">
                            <img src={javaIcon} alt="" width={42} height={42} />
                            <span>Java</span>
                        </div>

                        <div className="home-tech-item">
                            <img src={springBootIcon} alt="" width={42} height={42} />
                            <span>Spring Boot</span>
                        </div>

                        <div className="home-tech-item">
                            <img src={reactIcon} alt="" width={42} height={42} />
                            <span>React</span>
                        </div>

                        <div className="home-tech-item">
                            <img src={mysqlIcon} alt="" width={42} height={42} />
                            <span>MySQL</span>
                        </div>
                    </div>

                    <Link
                        to="/about/tech-stack"
                        className="home-tech-more"
                    >
                        Tech Stack 자세히 보기 →
                    </Link>
                </section>
            </div>
        </main>
    );
}

export default Home;
