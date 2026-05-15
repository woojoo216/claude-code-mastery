# 개발자 웹 이력서 개발 로드맵

## 기술 스택
- HTML5
- CSS3
- JavaScript (ES6+)
- Tailwind CSS

---

## Phase 1 — 프로젝트 초기 설정

- [ ] 프로젝트 폴더 구조 생성
- [ ] `index.html` 기본 뼈대 작성
- [ ] Tailwind CSS CDN 또는 CLI 설치
- [ ] 폰트 설정 (Google Fonts — Inter, Noto Sans KR 등)
- [ ] 기본 색상 팔레트 및 디자인 토큰 정의
- [ ] `favicon.ico` 준비

```
resume/
├── index.html
├── style.css
├── main.js
└── assets/
    ├── profile.jpg
    └── favicon.ico
```

---

## Phase 2 — 레이아웃 및 섹션 구성

### 2-1. 헤더 / 히어로 섹션
- [ ] 이름, 직함(포지션) 표시
- [ ] 프로필 사진
- [ ] 한 줄 자기소개 (tagline)
- [ ] 연락처 링크 (이메일, GitHub, LinkedIn)

### 2-2. About Me (소개)
- [ ] 3~4줄 자기소개 텍스트
- [ ] 현재 관심 분야 / 목표

### 2-3. Skills (기술 스택)
- [ ] 카테고리별 기술 목록 (Frontend / Backend / Tools)
- [ ] 뱃지 또는 아이콘 형태로 시각화
- [ ] 숙련도 표시 (Progress bar 또는 레벨 태그)

### 2-4. Experience (경력)
- [ ] 타임라인 형태 레이아웃
- [ ] 회사명, 포지션, 재직 기간
- [ ] 주요 업무 및 성과 bullet point

### 2-5. Projects (프로젝트)
- [ ] 카드 형태 레이아웃
- [ ] 프로젝트명, 설명, 사용 기술
- [ ] GitHub 링크 / 라이브 데모 링크
- [ ] 대표 이미지 또는 스크린샷

### 2-6. Education (학력)
- [ ] 학교명, 전공, 졸업 연도
- [ ] 관련 수상 / 활동 (선택)

### 2-7. Contact (연락처)
- [ ] 이메일, GitHub, LinkedIn 아이콘 링크
- [ ] 간단한 문의 폼 (선택)

### 2-8. 푸터
- [ ] 저작권 표시
- [ ] 상단으로 스크롤 버튼

---

## Phase 3 — UI/UX 구현

- [ ] 반응형 레이아웃 구현 (모바일 / 태블릿 / 데스크탑)
- [ ] 다크 모드 / 라이트 모드 토글 (Tailwind `dark:` 클래스 활용)
- [ ] 네비게이션 바 — 섹션 앵커 링크
- [ ] 모바일 햄버거 메뉴
- [ ] Smooth Scroll 구현 (CSS `scroll-behavior: smooth`)

---

## Phase 4 — 인터랙션 및 애니메이션

- [ ] 스크롤 시 섹션 Fade-in 애니메이션 (Intersection Observer API)
- [ ] 스킬 Progress bar 애니메이션
- [ ] 프로젝트 카드 hover 효과
- [ ] 상단 네비게이션 스크롤 시 배경 변화
- [ ] 타이핑 효과 (히어로 섹션 직함 텍스트)

---

## Phase 5 — 콘텐츠 작성

| 섹션 | 내용 |
|------|------|
| 이름 | 홍길동 |
| 직함 | Frontend Developer |
| 소개 | 사용자 경험을 중시하는 프론트엔드 개발자 |
| 경력 | 2년 이상 웹 서비스 개발 경험 |
| 기술 | HTML, CSS, JavaScript, React, Tailwind CSS |
| 프로젝트 | 개인/팀 프로젝트 3~5개 |
| 학력 | 컴퓨터공학과 졸업 |
| 연락처 | 이메일, GitHub, LinkedIn |

---

## Phase 6 — 최적화 및 마무리

- [ ] 이미지 최적화 (WebP 변환, 적절한 크기)
- [ ] HTML 시맨틱 태그 검토 (접근성)
- [ ] meta 태그 작성 (OG 태그 포함 — SNS 공유용)
- [ ] 크로스 브라우저 테스트 (Chrome, Safari, Firefox, Edge)
- [ ] 모바일 기기 실제 테스트
- [ ] Lighthouse 성능 점수 확인 (목표: 90점 이상)

---

## Phase 7 — 배포

- [ ] GitHub 저장소 생성 및 코드 push
- [ ] **GitHub Pages** 또는 **Vercel** / **Netlify** 배포
- [ ] 커스텀 도메인 연결 (선택)
- [ ] HTTPS 설정 확인

---

## 진행 일정 (예상)

| Phase | 내용 | 예상 기간 |
|-------|------|-----------|
| Phase 1 | 초기 설정 | 0.5일 |
| Phase 2 | 섹션 구성 | 2일 |
| Phase 3 | 반응형 / UI | 1일 |
| Phase 4 | 애니메이션 | 1일 |
| Phase 5 | 콘텐츠 작성 | 0.5일 |
| Phase 6 | 최적화 | 0.5일 |
| Phase 7 | 배포 | 0.5일 |
| **합계** | | **약 6일** |
