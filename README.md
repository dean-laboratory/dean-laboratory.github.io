# dean-laboratory.github.io

Dean Laboratory 의 조직 사이트 (GitHub Pages: https://apps.dean-lab.com/, 예전 주소 https://dean-laboratory.github.io/ 는 여기로 넘어온다).

- `CNAME`: 사용자 도메인 `apps.dean-lab.com` (저장소 Settings → Pages 의 Custom domain 이 만든 파일). DNS 는 Wix 의 CNAME `apps` → `dean-laboratory.github.io`
- `app-ads.txt`: AdMob 앱 광고 판매자 확인 파일. 광고 크롤러가 Play 스토어의 개발자 웹사이트 도메인 맨 위에서 찾으므로 이 저장소(도메인 루트)에 둔다
- `rss.xml`: 네이버 서치어드바이저에 제출하는 RSS 피드. `sitemap.xml` 의 페이지를 루트만 빼고 같은 순서로 담는다
- `index.html`, `ko/index.html`: Dean Laboratory 소개와 출시한 앱 목록 (앱별 소개 페이지, Google Play, 개인정보처리방침 링크). 영어가 기본이고 한국어는 `ko/`에 둔다. `<head>` 의 `naver-site-verification` 메타 태그는 네이버 서치어드바이저 소유권 확인용이라 빼지 않는다
- `favicon.ico`, `icon.png`, `apple-touch-icon.png`: 사이트 아이콘 (진저브레드 쿠키). `favicon.ico` 는 16/32/48px, `icon.png` 는 192px 투명 배경, `apple-touch-icon.png` 는 180px 흰 배경. 앱 아이콘을 따로 지정하지 않은 페이지는 브라우저가 `/favicon.ico` 를 쓴다
- `pagora/`: Pagora 소개 페이지 (영어, `ko/` 한국어). Google OAuth 동의 화면의 애플리케이션 홈페이지: 앱 기능, Google 사용자 데이터 사용(권한과 이유, Limited Use), 개인정보처리방침 링크
  - 랜딩 페이지 형태: 스타일은 `pagora/landing.css` (약관 페이지는 `pagora/style.css`), 화면 이미지는 `pagora/img/<en|ko>/` (Play 스토어 스크린샷 `pagora` 저장소 `androidApp/play/<버전>/graphics/` 에서 휴대폰 부분만 잘라 WebP 로. 모두 v1.2.0, `og.jpg` 는 스토어 그래픽 이미지)
  - Google 사용자 데이터 사용 섹션과 개인정보처리방침 링크는 OAuth 심사 요건이라 빼지 않는다
- `keymahub/companion/`: KeymaHub Companion 소개 (영어, `ko/` 한국어). 랜딩 companion 섹션의 'Companion 자세히 보기' 버튼이 여기로 온다. 다운로드(Windows는 Microsoft Store, Linux는 설치 안내), 기능, 파일 복사 흐름, 시작하기, 필요한 것. 스타일은 `keymahub/style.css`
  - 기능과 필요한 앱 버전은 앱 저장소 `docs/ANDROID_PRODUCT.md`와 출시된 버전에 맞춘다. 아직 출시되지 않은 기능은 넣지 않는다
- `keymahub/companion/linux/`: KeymaHub Companion Linux 설치 안내 (영어, `ko/` 한국어). 소개 페이지의 Linux 버튼이 여기로 온다. 스타일은 `keymahub/style.css`
  - 명령과 서명 키는 `keymahub-companion-releases` 저장소 README의 Linux 안내와 같게 둔다. 둘 중 하나를 고치면 다른 쪽도 고친다
  - 버전 표시와 AppImage, Flatpak 파일 이름에 버전이 들어 있어 Linux 릴리스마다 고친다. 다운로드 버튼은 최신 릴리스 페이지로 간다
- `pagora/terms/`: Pagora 서비스 약관 (영어, `pagora/ko/terms/` 한국어). Google OAuth 동의 화면의 서비스 약관 링크
- `.well-known/microsoft-identity-association.json`: Microsoft Entra 게시자 도메인 확인 파일. Pagora OneDrive 앱 등록(Application ID)의 게시자 도메인을 `apps.dean-lab.com` 으로 확인할 때 쓴다. `.nojekyll` 이 있어야 `.well-known` 폴더가 배포된다
- `google87c06ba9f7072a46.html`: Google Search Console 소유권 확인 파일. 예전 주소(`dean-laboratory.github.io`)를 Search Console 에서 확인할 때 쓴 것. 새 도메인은 Search Console 의 도메인 속성(`dean-lab.com`, DNS TXT)으로 확인한다
- `pagora/privacy/`, `keymahub/privacy/`, `chatterbug/privacy/`: 앱별 개인정보처리방침. 앱 설정 화면, Play Console, Google OAuth 동의 화면에 이 주소를 넣는다
  - Pagora: 영어 기준 (`ko/`, `fr/`). 고칠 때 세 언어를 함께 고친다
  - KeymaHub: 영어 (`ko/`)
  - Chatterbug: 한국어 기준 (`en/`, `ja/`). 시행일 7일 전에 공개한다
  - Chatterbug 파비콘은 앱 아이콘 `chatterbug/icon.png` (120px)
- `pagora/models.json`: Pagora 기기 안 AI 모델 목록. 앱이 하루 한 번 받는다
  - `id` 는 모델이 바뀔 때마다 바꾼다 (예전 `id` 로 분류한 책은 다시 분류한다). `url` 은 https, `sha256` 은 파일의 소문자 hex
  - `minAppVersion` 은 앱 versionCode, `priority` 는 여러 모델 중 고를 때 쓴다
