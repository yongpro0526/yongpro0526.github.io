import ProjectDetailLayout from "../../../components/ProjectDetailLayout/ProjectDetailLayout";

function JavaBean() {
    const sections = {
        overview: (
            <p>
                Java Bean은 메뉴를 둘러보고 음료 옵션을 선택한 뒤 장바구니에 담아
                주문할 수 있는 모바일 카페 웹앱입니다.
            </p>
        ),
        "my-role": (
            <>
                <h3>장바구니 화면 및 서버 로직</h3>
                <p>
                    장바구니 목록을 표시하고, 사용자가 담은 상품의 수량을 변경하거나
                    삭제할 수 있도록 화면과 서버를 연결했습니다. 같은 메뉴와 옵션을
                    다시 담으면 새 항목을 만들지 않고 기존 항목의 수량을 늘리도록 처리했습니다.
                </p>

                <h3>메뉴 상세에서 주문까지 연동</h3>
                <p>
                    메뉴 상세에서 선택한 옵션과 수량을 장바구니에 전달하고,
                    장바구니에서 주문 상세로 이어지는 흐름을 연결했습니다.
                </p>

                <h3>추가 기여</h3>
                <ul>
                    <li>관리자 메뉴 관리 화면의 스타일 개선</li>
                    <li>지점 선택 및 하단 메뉴 오류 수정</li>
                </ul>
            </>
        ),
        "tech-stack": (
            <dl>
                <div>
                    <dt>서버</dt>
                    <dd>Java 17 · Spring Boot</dd>
                </div>
                <div>
                    <dt>사용자 화면</dt>
                    <dd>Thymeleaf · JavaScript · CSS</dd>
                </div>
                <div>
                    <dt>데이터 접근</dt>
                    <dd>MyBatis</dd>
                </div>
            </dl>
        ),
    };

    return (
        <ProjectDetailLayout
            title="Java Bean"
            summary="메뉴 탐색부터 주문까지 이어지는 모바일 카페 웹앱"
            sections={sections}
            actions={
                <a className="project-download" href="https://github.com/yongpro0526/pjt-01-Cafe">
                    GitHub 저장소 보기
                </a>
            }
        />
    );
}

export default JavaBean;
