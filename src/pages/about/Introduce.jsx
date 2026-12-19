import profilePhoto from "../../assets/images/profile.jpg";
import "./Introduce.css";

function Introduce() {
    return (
        <section className="introduce">
            <h1>Introduce</h1>

            <div className="introduce-content">
                <img
                    className="introduce-photo"
                    src={profilePhoto}
                    alt="이용훈 프로필 사진"
                    width={455}
                    height={593}
                />
                <div className="introduce-copy">
                    <p className="introduce-lead">
                        안녕하세요. 웹 개발자 이용훈입니다.
                    </p>

                    <p>
                        저는 웹 서비스를 개발하면서 기능을 구현하는 것에 그치지 않고,
                        요구사항 변화에 대응할 수 있는 구조와 유지보수성을 고려하는 개발을
                        중요하게 생각합니다.
                    </p>

                    <p>
                        프로젝트를 진행하며 화면, API, 데이터 구조가 서로 연결되어 있다는 점을
                        체감했고, 작은 구조 변경이 이후 기능 확장과 협업에 큰 영향을 준다는
                        것을 배웠습니다.
                    </p>

                    <p>
                        앞으로도 새로운 기술을 꾸준히 익히며, 안정적으로 운영할 수 있는 웹
                        서비스를 만드는 개발자로 성장하고 싶습니다.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Introduce;
