# 우리들의 하와이 — 2027 가족 오아후 여행 가이드

2027년 2월 8일 – 15일(7박 8일 · 11명) 가족 하와이 여행을 위한 **모바일 최적화 원페이지 웹사이트**입니다.  
별도의 서버나 빌드 과정 없이 **GitHub Pages**에 그대로 올려 바로 공유할 수 있는 정적 웹(HTML/CSS/JS) 구조로 구성되어 있습니다.

## 폴더 구조

```text
hawaii-family-trip/
├── index.html          # 모바일 원페이지 메인 레이아웃 (일정 / 예약·차량 / 기획자 뷰)
├── styles.css          # 휴양지 감성 모바일 최적화 스타일시트
├── data.js             # Day 1~8 세부 일정, 참가자, 차량, 예약 체크리스트 데이터
├── app.js              # 일정 필터, 카드별 댓글창, 기획자 대시보드, CSV/JSON 백업 로직
└── assets/photos/      # 히어로 이미지 및 오아후 현지 사진 25장
```

## GitHub Pages 배포 방법

1. GitHub에서 새 저장소(Repository)를 만든 뒤, 이 폴더 안의 모든 파일(`index.html`, `styles.css`, `data.js`, `app.js`, `assets/`)을 업로드(Push)합니다.
2. 저장소 상단 **Settings → Pages** 메뉴로 이동합니다.
3. **Build and deployment → Source**에서 `Deploy from a branch`, 브랜치 `main` / `/ (root)`를 선택하고 **Save**를 누릅니다.
4. 약 1분 후 생성되는 `https://<아이디>.github.io/<저장소명>/` 주소를 가족 단톡방에 공유하면 됩니다.

## 가족 의견 수집 팁 (정적 호스팅 기준)

- 기본 상태에서는 브라우저 `localStorage`에 즉시 저장되며, **기획자 뷰**에서 **엑셀(CSV) 내보내기 / JSON 백업·불러오기**로 의견을 정리할 수 있습니다.
- 가족 각자의 휴대폰에서 제출한 댓글을 한곳에 실시간으로 모으고 싶다면, `app.js` 상단의 `SYNC_ENDPOINT`에 무료 **Google Apps Script 웹 앱 URL**이나 **Formspree** 엔드포인트를 연결해 확장할 수 있습니다.
