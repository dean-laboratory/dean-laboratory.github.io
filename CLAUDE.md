# 저장소 지침

파일 구성과 페이지별 규칙은 `README.md`를 따른다.

## sitemap.xml

- 페이지가 바뀌면 그 페이지의 `<lastmod>`를 PR을 올린 날짜(`YYYY-MM-DD`)로 고친다.
- 페이지를 추가하면 `sitemap.xml`에 `<url>` 항목을 추가한다. `<loc>`과 `<lastmod>`를 넣고, 다른 언어 버전이 있으면 `xhtml:link` hreflang 항목도 넣는다.
- 페이지를 없애면 `sitemap.xml`에서 그 `<url>` 항목을 지운다. 다른 항목의 `xhtml:link`가 그 주소를 가리키고 있으면 함께 지운다.
