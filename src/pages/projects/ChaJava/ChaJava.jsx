import ProjectDetailLayout from "../../../components/ProjectDetailLayout/ProjectDetailLayout";

function ChaJava() {
    const sections = {
        overview: (
            <p>
                ChaJava는 당시 배운 HTML, CSS, JavaScript로 만든 프론트엔드 실습
                프로젝트입니다. 별도 백엔드 없이 차종별 이미지와 제원을 보여주고,
                브라우저에 저장된 찜 목록과 리뷰를 확인할 수 있도록 구성했습니다.
            </p>
        ),
        "my-role": (
            <p>
                차량 상세 페이지의 프론트엔드를 담당했습니다. 선택한 차종에 맞는 정보를
                화면에 표시하고, 차량 찜과 저장된 리뷰 조회를 상세 화면에 연결했습니다.
            </p>
        ),
        "tech-stack": (
            <p>HTML · CSS · JavaScript</p>
        ),
        features: (
            <>
                <section>
                    <h3>차량 상세 정보 표시</h3>
                    <p>
                        URL에서 제조사와 모델을 읽어 해당 차량의 이미지와 제원을 표시했습니다.
                        일치하는 차량이 없으면 안내 문구를 보여주도록 처리했습니다.
                    </p>
                </section>
                <section>
                    <h3>차량 찜 추가·삭제</h3>
                    <p>
                        찜 목록을 브라우저의 localStorage에 저장하고,
                        저장 상태에 맞춰 하트 표시가 바뀌도록 구현했습니다.
                    </p>
                </section>
                <section>
                    <h3>리뷰와 별점 표시</h3>
                    <p>
                        브라우저에 저장된 차종별 리뷰와 항목별 별점을 표시했습니다.
                        리뷰 작성 버튼은 로그인 상태에 따라 로그인 화면 또는 작성 화면으로 연결했습니다.
                    </p>
                </section>
            </>
        ),
    };

    return (
        <ProjectDetailLayout
            title="ChaJava"
            summary="HTML·CSS·JavaScript로 만든 자동차 리뷰 프론트엔드 프로젝트"
            sections={sections}
        />
    );
}

export default ChaJava;
