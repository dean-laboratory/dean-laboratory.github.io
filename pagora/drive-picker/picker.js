// Pagora 의 Google Drive 책 고르기 페이지.
//
// Android 에는 Google Picker 가 없어서, 앱이 이 페이지를 브라우저로 열고 고른 파일 ID 를 앱으로 돌려받는다.
// 앱은 drive.file 권한 토큰과 고를 방식을 주소의 # 뒤(fragment)에 담아 연다. fragment 는 서버로 가지 않고,
// 이 페이지는 읽자마자 주소에서 지운다 (Google 스크립트를 불러오기 전에).
//
// fragment 값
//   token  drive.file 권한이 있는 액세스 토큰
//   state  앱이 만든 확인 값. 돌려줄 때 그대로 붙인다
//   pkg    돌아갈 앱 패키지 (app.pagora.android, 개발 빌드 app.pagora.android.dev)
//   parent 이 폴더에서 연다 (선택)
//   ids    이 파일들만 보여 준다, 쉼표로 구분 (선택, 기존 책 다시 고르기)
//   hl     언어 (ko, en, ja, zh-CN, zh-TW, es, fr)
//
// 돌려주는 주소: app.pagora.drive://picked?state=…&ids=a,b,c  (취소하면 ids 없이 cancelled=1)
(function () {
  'use strict';

  // Google Cloud 프로젝트(pagora-513803) 번호와 Picker API 전용 브라우저 API 키.
  // 키는 공개 값이라 여기 둔다. Cloud Console 에서 Picker API 와 apps.dean-lab.com 에서만 쓰도록 제한한다.
  var PROJECT_NUMBER = '947357373758';
  var API_KEY = 'AIzaSyAws6nw6iC_Js5nYUgHrhdlrbimvUtAfc8';

  var PACKAGES = ['app.pagora.android', 'app.pagora.android.dev'];
  var SCHEME = 'app.pagora.drive';
  var BOOK_TYPES = [
    'application/pdf',
    'application/zip',
    'application/x-zip-compressed',
    'application/x-zip',
    'application/vnd.comicbook+zip',
    'application/x-cbz',
    'application/epub+zip',
    'application/octet-stream'
  ].join(',');

  var TEXT = {
    en: { opening: 'Opening Google Drive…', returning: 'Returning to Pagora…', back: 'Back to Pagora', failed: 'Could not open Google Drive. Go back to Pagora and try again.' },
    ko: { opening: 'Google Drive를 여는 중…', returning: 'Pagora로 돌아가는 중…', back: 'Pagora로 돌아가기', failed: 'Google Drive를 열지 못했어요. Pagora로 돌아가 다시 시도해 주세요.' },
    ja: { opening: 'Google ドライブを開いています…', returning: 'Pagora に戻っています…', back: 'Pagora に戻る', failed: 'Google ドライブを開けませんでした。Pagora に戻ってもう一度お試しください。' },
    'zh-CN': { opening: '正在打开 Google 云端硬盘…', returning: '正在返回 Pagora…', back: '返回 Pagora', failed: '无法打开 Google 云端硬盘。请返回 Pagora 后重试。' },
    'zh-TW': { opening: '正在開啟 Google 雲端硬碟…', returning: '正在返回 Pagora…', back: '返回 Pagora', failed: '無法開啟 Google 雲端硬碟。請返回 Pagora 後再試一次。' },
    es: { opening: 'Abriendo Google Drive…', returning: 'Volviendo a Pagora…', back: 'Volver a Pagora', failed: 'No se pudo abrir Google Drive. Vuelve a Pagora e inténtalo de nuevo.' },
    fr: { opening: 'Ouverture de Google Drive…', returning: 'Retour à Pagora…', back: 'Revenir à Pagora', failed: "Impossible d'ouvrir Google Drive. Revenez à Pagora et réessayez." }
  };

  var params = new URLSearchParams(location.hash.slice(1));
  history.replaceState(null, '', location.pathname + location.search);

  var token = params.get('token') || '';
  var state = params.get('state') || '';
  var pkg = params.get('pkg') || '';
  var parent = params.get('parent') || '';
  var ids = params.get('ids') || '';
  var hl = params.get('hl') || navigator.language || 'en';
  var lang = TEXT[hl] ? hl : (TEXT[hl.split('-')[0]] ? hl.split('-')[0] : 'en');
  var t = TEXT[lang];
  document.documentElement.lang = lang;

  var status = document.getElementById('status');
  var back = document.getElementById('back');
  status.textContent = t.opening;
  back.textContent = t.back;

  function returnUrl(query) {
    // Android Chrome 은 intent:// 주소로 지정한 앱만 연다. 다른 브라우저를 위해 같은 내용의 앱 주소도 준비한다
    var direct = SCHEME + '://picked?' + query;
    var intent = 'intent://picked?' + query + '#Intent;scheme=' + SCHEME + ';package=' + pkg + ';end';
    return { direct: direct, intent: intent };
  }

  function finish(query, message) {
    var url = returnUrl(query);
    status.textContent = message;
    back.href = /Android/i.test(navigator.userAgent) ? url.intent : url.direct;
    back.style.display = 'inline-block';
    // 고르기를 마친 뒤 바로 앱으로 돌아간다. 브라우저가 막으면 버튼을 눌러 돌아간다
    location.href = back.href;
  }

  function fail() {
    finish('state=' + encodeURIComponent(state) + '&error=1', t.failed);
  }

  if (!token || !state || PACKAGES.indexOf(pkg) < 0 || !PROJECT_NUMBER || !API_KEY) {
    status.textContent = t.failed;
    if (PACKAGES.indexOf(pkg) >= 0 && state) fail();
    return;
  }

  function view(configure) {
    var v = new google.picker.DocsView(google.picker.ViewId.DOCS)
      .setMimeTypes(BOOK_TYPES)
      .setIncludeFolders(true)
      .setSelectFolderEnabled(false)
      // 목록 보기는 Ctrl/Shift 클릭으로만 여러 개를 고를 수 있어 터치 화면에서는 한 권씩만 골라진다.
      // 격자 보기는 누를 때마다 선택이 더해지고 빠진다
      .setMode(google.picker.DocsViewMode.GRID);
    return configure ? configure(v) : v;
  }

  function show() {
    var builder = new google.picker.PickerBuilder()
      .setAppId(PROJECT_NUMBER)
      .setDeveloperKey(API_KEY)
      .setOAuthToken(token)
      .setLocale(lang)
      .enableFeature(google.picker.Feature.MULTISELECT_ENABLED)
      .enableFeature(google.picker.Feature.NAV_HIDDEN)
      .setCallback(onPicked)
      // 창 크기는 index.html 의 CSS 가 화면 전체로 맞춘다. 여기서는 가장 크게 청한다
      .setSize(Math.max(window.innerWidth, 566), Math.max(window.innerHeight, 350));
    if (ids) {
      // 서재에 있던 책 다시 고르기: 그 파일만 보여 준다
      builder.addView(view(function (v) { return v.setFileIds(ids); }));
    } else if (parent) {
      // 고른 책이 있던 폴더에서 더 고르기
      builder.addView(view(function (v) { return v.setParent(parent); }));
    } else {
      builder.disableFeature(google.picker.Feature.NAV_HIDDEN)
        .addView(view(function (v) { return v.setOwnedByMe(true); }))
        .addView(view(function (v) { return v.setOwnedByMe(false); }))
        .addView(view(function (v) { return v.setEnableDrives(true); }));
    }
    builder.build().setVisible(true);
  }

  function onPicked(data) {
    var action = data[google.picker.Response.ACTION];
    if (action === google.picker.Action.PICKED) {
      var picked = (data[google.picker.Response.DOCUMENTS] || []).map(function (d) { return d[google.picker.Document.ID]; });
      finish('state=' + encodeURIComponent(state) + '&ids=' + picked.map(encodeURIComponent).join(','), t.returning);
    } else if (action === google.picker.Action.CANCEL) {
      finish('state=' + encodeURIComponent(state) + '&cancelled=1', t.returning);
    }
  }

  var script = document.createElement('script');
  script.src = 'https://apis.google.com/js/api.js';
  script.onload = function () { gapi.load('picker', { callback: show, onerror: fail }); };
  script.onerror = fail;
  document.head.appendChild(script);
})();
