import { MdDownload } from "react-icons/md";
import calendarScreenshot from "../../../assets/images/on-sil-calendar.png";
import ProjectDetailLayout from "../../../components/ProjectDetailLayout/ProjectDetailLayout";

function OnSil() {
    const sections = {
        overview: (
            <>
                <dl>
                    <div>
                        <dt>개발 기간</dt>
                        <dd>2026.01 ~ 2026.02</dd>
                    </div>

                    <div>
                        <dt>팀 구성</dt>
                        <dd>6명</dd>
                    </div>

                    <div>
                        <dt>담당 역할</dt>
                        <dd>게시판, 일정, 마이페이지, 스터디원 관리</dd>
                    </div>

                    <div>
                        <dt>주요 기술</dt>
                        <dd>React, Spring Boot, MyBatis, MySQL, AWS</dd>
                    </div>
                </dl>
                <p>스터디룸에서 게시판, 일정, 출석, 과제 기능을 이용할 수 있습니다.</p>
            </>
        ),
        "my-role": (
            <>
                <p>
                    프로젝트에서 게시판, 일정, 마이페이지, 스터디원 관리 기능을 담당하며
                    프론트엔드와 백엔드 개발을 함께 수행했습니다.
                    게시판과 일정 기능은 데이터베이스 테이블 설계부터 API, 화면 구현까지
                    전반적인 개발을 담당했으며, 이후 기존 구조를 활용해 마이페이지와
                    스터디원 관리 기능을 추가 구현했습니다.
                </p>

                <h3>핵심 담당 기능</h3>
                <ul>
                    <li>게시판(Board) 기능 설계 및 구현</li>
                    <li>일정(Calendar) 기능 설계 및 구현</li>
                    <li>마이페이지(My Page) 기능 구현</li>
                    <li>스터디원 관리 및 탈퇴 기능 구현</li>
                </ul>

                <h3>주요 개발 업무</h3>
                <ul>
                    <li>React 기반 화면 개발</li>
                    <li>Spring Boot REST API 설계 및 개발</li>
                    <li>MyBatis Mapper 및 SQL 작성</li>
                    <li>프론트엔드 · 백엔드 API 연동</li>
                    <li>권한 검증 로직 구현</li>
                    <li>데이터 구조 및 API 응답 구조 개선</li>
                    <li>AWS S3 파일 업로드 기능 구현</li>
                </ul>
            </>
        ),
        "tech-stack": (
            <div className="project-tech-list">
                <div className="project-tech-category">
                    <h3>프론트엔드</h3>

                    <div className="project-tech-item">
                        <strong>React</strong>
                        <p>
                            게시판, 일정, 마이페이지 등 사용자 화면을 구현하고
                            REST API를 연동하는 데 사용했습니다.
                        </p>
                    </div>
                </div>

                <div className="project-tech-category">
                    <h3>백엔드</h3>

                    <div className="project-tech-item">
                        <strong>Spring Boot</strong>
                        <p>
                            게시판, 일정, 사용자 기능의 REST API와
                            비즈니스 로직을 구현했습니다.
                        </p>
                    </div>

                    <div className="project-tech-item">
                        <strong>MyBatis</strong>
                        <p>
                            게시판과 일정 기능을 중심으로 SQL을 작성하고
                            데이터 조회 및 CRUD 기능을 구현했습니다.
                        </p>
                    </div>
                </div>

                <div className="project-tech-category">
                    <h3>데이터베이스</h3>

                    <div className="project-tech-item">
                        <strong>MySQL</strong>
                        <p>
                            사용자, 스터디, 게시판, 일정 등
                            프로젝트의 주요 데이터를 저장하고 관리했습니다.
                        </p>
                    </div>
                </div>

                <div className="project-tech-category">
                    <h3>인프라</h3>

                    <div className="project-tech-item">
                        <strong>AWS</strong>
                        <p>
                            프로젝트를 배포하고 S3를 활용한
                            첨부파일 업로드 기능을 구현했습니다.
                        </p>
                    </div>
                </div>

                <div className="project-tech-category">
                    <h3>협업 도구</h3>

                    <div className="project-tech-item">
                        <strong>Git / GitHub</strong>
                        <p>
                            브랜치 기반으로 버전을 관리하고
                            팀원들과 코드를 공유하며 협업했습니다.
                        </p>
                    </div>
                </div>
            </div>
        ),
        architecture: (
            <>
                <h3>전체 구조</h3>
                <p>
                    On-Sil은 React 프론트엔드와 Spring Boot 백엔드가 REST API로 통신하고,
                    MyBatis를 통해 MySQL 데이터베이스와 연동되는 구조로 구현했습니다.
                </p>

                <h3>권한 구조</h3>
                <p>
                    사용자의 상태를 Guest, User, Member, Host로 구분하고,
                    스터디룸 참여 여부와 방장 여부에 따라 접근 가능한 기능을 분리했습니다.
                </p>

                <h3>핵심 설계</h3>
                <p>
                    게시판은 게시글, 댓글, 첨부파일 테이블을 분리하여 관리했고,
                    게시판 메뉴는 작성자나 방장에게만 표시하고, 서버에서는 요청자와
                    저장된 작성자·방장 정보를 비교해 권한이 없는 요청을 거절했습니다.
                </p>
                <p>
                    출석 연계 요구사항을 반영해 제목·기간·유형 중심의 일반 일정과
                    회차·스터디 시간·출석 기준을 담는 스터디 일정을 분리했습니다.
                    서버에서 두 일정 데이터를 공통 이벤트 응답으로 변환해,
                    화면에서는 FullCalendar로 같은 형식의 일정을 표시하도록 구현했습니다.
                </p>
                <figure className="on-sil-screenshot">
                    <img
                        src={calendarScreenshot}
                        alt="왼쪽 월간 달력과 오른쪽 일정 목록에 일반 일정과 회차별 스터디 일정이 표시된 화면"
                        width={1631}
                        height={750}
                        loading="lazy"
                    />
                    <figcaption>일반 일정과 스터디 일정을 함께 보여주는 월간 달력</figcaption>
                </figure>
            </>
        ),
        features: (
            <>
                <section>
                    <h3>게시판</h3>

                    <p>
                        공지, 일반, 질문, 자료 게시판을 구분하여
                        스터디 운영에 필요한 게시판 기능을 구현했습니다.
                    </p>

                    <ul>
                        <li>공지글 상단 고정</li>
                        <li>댓글 및 대댓글</li>
                        <li>첨부파일 업로드</li>
                        <li>검색 및 페이지네이션</li>
                        <li>권한별 작성·수정·삭제</li>
                    </ul>
                </section>

                <section>
                    <h3>일정 관리</h3>

                    <p>
                        일반 일정과 스터디 일정을 구분하여
                        스터디 운영에 필요한 일정을 관리할 수 있도록 구현했습니다.
                    </p>

                    <ul>
                        <li>일반 일정 / 스터디 일정 분리</li>
                        <li>6주 고정 달력</li>
                        <li>회차 및 시간 표시</li>
                        <li>방장 전용 일정 관리</li>
                    </ul>
                </section>

                <section>
                    <h3>마이페이지</h3>

                    <p>
                        스터디룸별 닉네임과 최근 활동을 확인하고
                        정보를 수정할 수 있도록 구현했습니다.
                    </p>

                    <ul>
                        <li>방별 닉네임 관리</li>
                        <li>최근 게시글 및 댓글 조회</li>
                        <li>프로필 정보 확인</li>
                    </ul>
                </section>

                <section>
                    <h3>스터디원 관리</h3>

                    <p>
                        방장이 스터디원을 관리하고,
                        멤버가 스터디를 탈퇴할 수 있도록 구현했습니다.
                    </p>

                    <ul>
                        <li>스터디원 조회</li>
                        <li>방장 위임</li>
                        <li>강퇴 기능</li>
                        <li>스터디 탈퇴</li>
                    </ul>
                </section>
            </>
        ),
        troubleshooting: (
            <>
                <section>
                    <h3>게시글 조회수가 두 번 증가하는 문제</h3>
                    <p>
                        개발 환경에서 게시글 상세 조회 시 조회수가 두 번 증가했습니다.
                        React의 StrictMode로 관련 요청이 중복 실행되는 것을 확인했고,
                        당시에는 StrictMode를 제거해 개발 환경의 현상을 해소했습니다.
                        중복 요청에도 조회수가 의도대로 집계되도록 서버에서 처리하는 것은
                        추가 개선 과제로 남겼습니다.
                    </p>
                </section>

                <section>
                    <h3>게시글 작성 시간이 다르게 표시되는 문제</h3>
                    <p>
                        게시글 작성 시간이 예상과 다르게 표시되어 API 응답부터 화면까지
                        시간 처리 과정을 확인했습니다. 화면에서 별도로 시간을 보정하면서
                        표시값이 달라진 것을 확인해 해당 보정 로직을 제거했습니다.
                    </p>
                </section>
            </>
        ),
        retrospective: (
            <>
                <p>
                    On-Sil 프로젝트를 통해 단순히 기능을 구현하는 것에서 끝나는 것이 아니라,
                    요구사항 변화에 대응할 수 있는 구조를 설계하고 유지보수성을 고려하는 개발의
                    중요성을 배웠습니다.
                </p>

                <p>
                    특히 게시판과 일정 기능을 직접 설계하고 구현하면서 데이터 구조와 API 설계가
                    이후 기능 확장과 협업에 큰 영향을 준다는 점을 체감했습니다.
                </p>

                <p>
                    앞으로도 새로운 기술을 꾸준히 학습하며, 기능 구현뿐 아니라 설계와
                    유지보수성까지 고려하는 개발자로 성장하고 싶습니다.
                </p>
            </>
        ),
    };

    return (
        <ProjectDetailLayout
            title="On-Sil"
            summary="스터디 모집부터 참여 후 학습 관리까지 연결하는 온라인 스터디 플랫폼입니다."
            sections={sections}
            actions={
                <a
                    className="project-download"
                    href={`${import.meta.env.BASE_URL}documents/portfolio.pdf`}
                    download
                >
                    <MdDownload aria-hidden="true" />
                    포트폴리오 PDF 다운로드
                </a>
            }
        />
    );
}

export default OnSil;
