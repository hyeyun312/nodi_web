# NODI GitHub Pages

업로드한 NODI 디자인에서 최종 시안 18개를 분리하고 화면 이동 경로를 연결한 데스크톱 체험용 웹사이트입니다. 기존 화면의 탭, 검색 창, 할 일 체크 등 인터랙션을 유지합니다. 와이어프레임과 중복 시안은 사이트 이동 흐름에서 제외했습니다.

## GitHub에 올리기

1. ZIP 압축을 풉니다.
2. GitHub에서 새 Public 저장소를 만듭니다. 예: nodi-web
3. Add file → Upload files를 선택합니다.
4. 압축을 푼 폴더 **안의 내용 전체**를 업로드합니다. index.html과 assets 폴더가 저장소의 최상위에 있어야 합니다. ZIP 파일 자체나 바깥 폴더를 통째로 올리지 마세요.
5. Commit changes를 누릅니다.
6. Settings → Pages → Source: Deploy from a branch → Branch: main → /(root) → Save.
7. 배포 완료 후 Pages에 표시되는 주소를 엽니다.

기존 NODI 저장소를 사용하면 기존 사이트 파일이 바뀔 수 있으므로, 첫 확인은 새 저장소에서 진행하세요.

## 화면과 수정 위치

| 파일 | 화면 |
|---|---|
| index.html | 로그인 · 사이트 첫 화면 |
| onboarding-apps.html | 앱 선택 |
| onboarding-scope.html | 기록 범위 |
| home.html | 홈 |
| projects.html | 프로젝트 우선순위 |
| folders.html | 프로젝트 폴더 |
| project-poster.html | 졸업전시 포스터 |
| project-ux.html | UX 리서치 |
| project-video.html | 영상 편집 |
| project-brand.html | 브랜딩 |
| timeline.html | 작업 기록 |
| team-changes.html | 공동작업 변경 확인 |
| team-handoff.html | 인계 |
| team-requests.html | 요청 및 피드백 |
| settings.html | 설정 |
| resume-opening.html | 이어하기 이동 |
| resume.html | 앱 위 안내 |
| pause.html | 중단 기록 |
| assets/site.css | 공통 스타일 |
| assets/site.js | 화면 크기 조절, 로그인 안내 |

페이지 이동은 HTML과 해당 페이지 하단의 컴포넌트 스크립트에 들어 있는 상대 경로로 연결됩니다. 예: `<a href="home.html">홈</a>`. 파일명을 바꾸면 연결된 경로도 함께 바꾸세요.

## 사용 범위

- 계정 정보를 입력하지 않고 로그인 버튼으로 체험할 수 있습니다. 실제 비밀번호는 입력하지 마세요.
- 실제 계정 인증, 학교 계정 연동, 다른 기기와의 데이터 동기화, 실시간 팀 공유, 포토샵 등 외부 프로그램 실행은 구현되어 있지 않습니다.
- 프로젝트와 작업 기록은 예시 데이터입니다. 대부분의 화면 변경은 새로고침하거나 페이지를 이동하면 초기화됩니다. 중단 화면의 메모는 해당 브라우저의 로컬 저장소에만 남습니다.
- 원본의 1600×900 데스크톱 구도를 유지하고 작은 창에서는 비율을 줄입니다. 휴대폰 전용 레이아웃은 포함되어 있지 않습니다.
- 이미지와 실행 스크립트는 assets 폴더에 포함되어 있습니다. Google Fonts에 연결되지 않으면 시스템 대체 글꼴로 표시됩니다.
- 기존에 생성된 ChatGPT Sites 배포와 별개인 GitHub 업로드용 파일이며, 이 ZIP을 만든 것으로 기존 배포가 변경되지는 않습니다.
