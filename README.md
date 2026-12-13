# dean-laboratory.github.io

Dean Laboratory 의 조직 사이트 (GitHub Pages: https://apps.dean-lab.com/, 예전 주소 https://dean-laboratory.github.io/ 는 여기로 넘어온다).

- `CNAME`: 사용자 도메인 `apps.dean-lab.com` (저장소 Settings → Pages 의 Custom domain 이 만든 파일). DNS 는 Wix 의 CNAME `apps` → `dean-laboratory.github.io`
- `app-ads.txt`: AdMob 앱 광고 판매자 확인 파일. 광고 크롤러가 Play 스토어의 개발자 웹사이트 도메인 맨 위에서 찾으므로 이 저장소(도메인 루트)에 둔다
- `index.html`: 앱 목록과 개인정보처리방침 링크
- `pagora/`: Pagora 소개 페이지 (영어, `ko/` 한국어). Google OAuth 동의 화면의 애플리케이션 홈페이지: 앱 기능, Google 사용자 데이터 사용(권한과 이유, Limited Use), 개인정보처리방침 링크
  - 랜딩 페이지 형태: 스타일은 `pagora/landing.css` (약관 페이지는 `pagora/style.css`), 화면 이미지는 `pagora/img/<en|ko>/` (Play 스토어 스크린샷 `pagora` 저장소 `androidApp/play/v1.0.6/graphics/` 에서 휴대폰 부분만 잘라 WebP 로, `og.jpg` 는 스토어 그래픽 이미지)
  - Google 사용자 데이터 사용 섹션과 개인정보처리방침 링크는 OAuth 심사 요건이라 빼지 않는다
- `pagora/terms/`: Pagora 서비스 약관 (영어, `pagora/ko/terms/` 한국어). Google OAuth 동의 화면의 서비스 약관 링크
- `.well-known/microsoft-identity-association.json`: Microsoft Entra 게시자 도메인 확인 파일. Pagora OneDrive 앱 등록(Application ID)의 게시자 도메인을 `apps.dean-lab.com` 으로 확인할 때 쓴다. `.nojekyll` 이 있어야 `.well-known` 폴더가 배포된다
- `google87c06ba9f7072a46.html`: Google Search Console 소유권 확인 파일. 예전 주소(`dean-laboratory.github.io`)를 Search Console 에서 확인할 때 쓴 것. 새 도메인은 Search Console 의 도메인 속성(`dean-lab.com`, DNS TXT)으로 확인한다
- `pagora/privacy/`, `keymahub/privacy/`, `chatterbug/privacy/`: 앱별 개인정보처리방침. 앱 설정 화면, Play Console, Google OAuth 동의 화면에 이 주소를 넣는다
  - Pagora: 영어 기준 (`ko/`, `fr/`). 고칠 때 세 언어를 함께 고친다
  - KeymaHub: 영어 (`ko/`)
  - Chatterbug: 한국어 기준 (`en/`, `ja/`). 시행일 7일 전에 공개한다
- `pagora/drive-picker/`: Pagora 앱이 브라우저로 여는 Google Drive 책 고르기 페이지 (Google Picker). 앱은 drive.file 권한만 쓰므로 사용자가 여기서 고른 파일만 열 수 있다
  - `picker.js` 의 `PROJECT_NUMBER`(Google Cloud 프로젝트 번호)와 `API_KEY`(Picker API 와 이 사이트 주소로만 제한한 브라우저 API 키)를 채워야 동작한다
  - 고른 파일 ID 는 `app.pagora.drive://picked` 주소로 앱에 돌려준다. 검색에 나오지 않게 `noindex`
- `pagora/models.json`: Pagora 기기 안 AI 모델 목록. 앱이 하루 한 번 받는다
  - `id` 는 모델이 바뀔 때마다 바꾼다 (예전 `id` 로 분류한 책은 다시 분류한다). `url` 은 https, `sha256` 은 파일의 소문자 hex
  - `minAppVersion` 은 앱 versionCode, `priority` 는 여러 모델 중 고를 때 쓴다
- `pagora-privacy/`, `keymahub-privacy/`, `chatterbug-privacy/`: 예전 앱별 저장소(Pages)의 주소. 설치된 예전 버전 앱과 이미 등록된 외부 주소를 위해 새 주소로 넘겨 주는 페이지만 둔다
  - `pagora-privacy/models.json` 은 1.0.2 이하 앱이 받는 주소라 넘길 수 없어 복사본을 둔다. `pagora/models.json` 을 고치면 이 파일도 똑같이 고친다
