# 이용훈 | 웹 개발자 포트폴리오

웹 개발 프로젝트에서 맡은 기능과 설계·문제 해결 과정을 정리한 개인 포트폴리오입니다.

- [포트폴리오 방문](https://yongpro0526.github.io/)
- [포트폴리오 PDF 다운로드](https://yongpro0526.github.io/documents/portfolio.pdf)

## 프로젝트

| 프로젝트 | 소개 및 담당 기능 |
| --- | --- |
| [On-Sil](https://yongpro0526.github.io/projects/on-sil/) | 원격 스터디 플랫폼. 게시판, 일정, 마이페이지, 스터디원 관리를 담당했습니다. |
| [Java Bean](https://yongpro0526.github.io/projects/java-bean/) | 모바일 카페 웹앱. 장바구니 화면과 서버 로직, 주문 상세 연동을 담당했습니다. |
| [ChaJava](https://yongpro0526.github.io/projects/chajava/) | 자동차 리뷰 프론트엔드 실습 프로젝트. 차량 상세 화면, 찜, 리뷰 조회를 담당했습니다. |

## 포트폴리오 사이트

React, React Router, Vite로 제작했으며, 반응형 메뉴와 라이트·다크 모드를 지원합니다. 테마 선택은 브라우저에 저장됩니다.

## 로컬 실행

배포 워크플로와 동일한 Node.js 22 환경을 기준으로 실행합니다.

```bash
npm ci
npm run dev
```

- `npm run build`: 배포용 파일 생성
- `npm run lint`: ESLint 검사
- `npm run preview`: 빌드 결과 미리보기

## 배포

`main`에 푸시하면 [GitHub Actions 워크플로](.github/workflows/deploy.yml)가 빌드 결과를 GitHub Pages에 배포합니다. 빌드 후 경로별 진입 파일도 생성해 상세 주소로 직접 접속하거나 새로고침할 수 있습니다.
