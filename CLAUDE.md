# 저장소 지침

파일 구성과 페이지별 규칙은 `README.md`를 따른다.

## sitemap.xml

- 페이지가 바뀌면 그 페이지의 `<lastmod>`를 PR을 올린 날짜(`YYYY-MM-DD`)로 고친다.
- 페이지를 추가하면 `sitemap.xml`에 `<url>` 항목을 추가한다. `<loc>`과 `<lastmod>`를 넣고, 다른 언어 버전이 있으면 `xhtml:link` hreflang 항목도 넣는다.
- 페이지를 없애면 `sitemap.xml`에서 그 `<url>` 항목을 지운다. 다른 항목의 `xhtml:link`가 그 주소를 가리키고 있으면 함께 지운다.

## rss.xml

- `sitemap.xml`의 페이지를 루트만 빼고 같은 순서로 `<item>`에 넣는다. 페이지를 추가하거나 없애면 `<item>`도 함께 추가하거나 지운다.
- `<title>`은 페이지의 `<title>`, `<description>`은 페이지의 meta description을 쓴다. meta description이 없는 페이지는 내용을 페이지 언어로 한 문장으로 요약한다.
- `<pubDate>`는 그 페이지의 `<lastmod>`와 같은 날짜의 한국 시간 0시를 RFC 822 형식(`Mon, 21 Dec 2026 00:00:00 +0900`)으로 쓴다. `<lastmod>`를 고치면 `<pubDate>`도 함께 고친다.
