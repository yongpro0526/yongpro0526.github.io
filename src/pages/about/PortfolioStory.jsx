import "./PortfolioStory.css";

function PortfolioStory() {
    return (
        <article className="portfolio-story">
            <h1>포트폴리오 제작기</h1>

            <section>
                <h2>만든 이유</h2>
                <p>
                    기술 이름만으로는 프로젝트에서 어떤 일을 했는지 설명하기 어렵습니다.
                    On-Sil, Java Bean, ChaJava에서 맡은 기능과 구현 과정에서 내린 판단을
                    한곳에서 볼 수 있도록 개인 포트폴리오를 만들었습니다.
                </p>
            </section>

            <section>
                <h2>상세 링크의 404 해결</h2>
                <p>
                    사이트 안에서 메뉴를 눌러 이동할 때는 정상인데, 상세 링크를 직접 열거나
                    새로고침하면 404가 발생했습니다. GitHub Pages가 React Router를 실행하기 전에
                    해당 주소에서 제공할 HTML 파일을 찾기 때문이었습니다.
                </p>
                <p>
                    기존 주소를 유지하기 위해 React Router 설정은 그대로 두고, GitHub Actions에서
                    빌드가 끝난 뒤 등록된 경로마다 앱의 <code>index.html</code>을 복사하도록
                    구성했습니다. 배포 후에는 상세 주소에 직접 접속해 정상 응답을 확인했습니다.
                </p>
            </section>

            <section>
                <h2>작업 방식과 도구</h2>
                <p>
                    React와 Vite로 사이트를 만들고, VS Code와 Git으로 작업했습니다.
                    GitHub Actions로 빌드해 GitHub Pages에 배포하며,
                    Codex는 코드 작성, 수정, 동작 확인에 보조 도구로 활용했습니다.
                </p>
            </section>
        </article>
    );
}

export default PortfolioStory;
