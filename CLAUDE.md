# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## 언어 및 커뮤니케이션 규칙

- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성
- **문서화**: 한국어로 작성
- **변수명/함수명**: 영어 (코드 표준 준수)

---

## 프로젝트 개요

순수 HTML/CSS/JavaScript + Tailwind CSS로 구현하는 **정적 개발자 웹 이력서**. 빌드 도구나 번들러 없이 브라우저에서 직접 실행되는 단일 페이지 구조.

---

## 기술 스택

| 역할 | 기술 |
|------|------|
| 마크업 | HTML5 (시맨틱 태그) |
| 스타일 | Tailwind CSS (CDN) + `style.css` |
| 인터랙션 | Vanilla JavaScript ES6+ (`main.js`) |
| 폰트 | Google Fonts (Inter, Noto Sans KR) |

Tailwind CSS는 CDN 방식으로 사용하므로 별도 빌드 스텝이 없다. 커스텀 유틸리티가 필요한 경우 `style.css`에 작성한다.

---

## 로컬 개발

빌드 도구가 없으므로 정적 파일 서버로 실행한다.

```bash
# VS Code Live Server 확장 사용 (권장)
# index.html 우클릭 → "Open with Live Server"

# 또는 Python 내장 서버
python -m http.server 5500

# 또는 Node.js
npx serve .
```

브라우저에서 `http://localhost:5500` 접속 후 확인.

---

## 파일 구조

```
resume/
├── index.html       # 단일 페이지 — 모든 섹션 포함
├── style.css        # Tailwind로 처리 불가한 커스텀 스타일
├── main.js          # 스크롤 애니메이션, 다크모드 토글, 타이핑 효과
└── assets/
    ├── profile.jpg  # 프로필 사진 (WebP 권장)
    └── favicon.ico
```

---

## 아키텍처 및 섹션 구성

`index.html` 은 다음 순서로 `<section>` 을 배치한다. 각 섹션은 `id` 속성으로 네비게이션 앵커와 연결된다.

| id | 섹션 | 비고 |
|----|------|------|
| `#hero` | 이름 / 직함 / 프로필 사진 | 타이핑 효과 적용 |
| `#about` | 자기소개 | |
| `#skills` | 기술 스택 (카테고리별) | Progress bar 애니메이션 |
| `#experience` | 경력 (타임라인) | |
| `#projects` | 프로젝트 카드 | hover 효과 |
| `#education` | 학력 | |
| `#contact` | 연락처 링크 | |

---

## main.js 주요 기능

- **Intersection Observer** — 뷰포트 진입 시 섹션 `fade-in` 클래스 추가
- **다크모드 토글** — `<html>` 에 `dark` 클래스를 추가/제거, `localStorage` 로 상태 유지
- **타이핑 효과** — `#hero` 직함 텍스트를 문자 단위로 순차 출력
- **네비게이션 배경** — 스크롤 위치에 따라 `nav` 에 배경색 클래스 토글
- **상단 스크롤 버튼** — 뷰포트 기준 일정 스크롤 이후 표시

---

## 스타일 규칙

- Tailwind 유틸리티 클래스를 우선 사용한다. 반복되는 조합은 `@apply` 로 컴포넌트화한다.
- 다크모드는 Tailwind `dark:` variant로 처리한다 (`darkMode: 'class'` 전략).
- 반응형 breakpoint: `sm(640px)` / `md(768px)` / `lg(1024px)`.
- 커스텀 CSS가 꼭 필요할 때만 `style.css` 에 추가한다.

---

## 개발 로드맵 요약

개발 순서는 `ROADMAP.md` 를 따른다. Phase 1(환경 설정) → Phase 2(섹션 구현) → Phase 3(반응형) → Phase 4(애니메이션) → Phase 5(콘텐츠) → Phase 6(최적화) → Phase 7(배포).

---

## 배포

GitHub Pages 또는 Vercel/Netlify에 정적 파일로 배포한다. 빌드 커맨드는 필요 없고 루트 디렉터리를 publish 디렉터리로 지정한다.
