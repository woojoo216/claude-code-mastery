# Git 개인 계정 설정 가이드

업무용 Git 계정(GCM)이 기본으로 설정된 환경에서,
특정 프로젝트에만 개인 계정(`woojoo216 / woojoo216@naver.com`)을 사용하는 방법.

---

## 배경

- 기본 인증: GCM(Git Credential Manager)에 업무 계정(`woo-sbk`) 캐시됨
- 목표: 개인 repo에서만 개인 계정을 사용하되, 다른 repo에는 영향을 주지 않음
- 방식: 프로젝트 로컬 설정(`--local`)으로 GCM을 우회하고 개인 PAT를 별도 저장

### GCM이 우선하는 이유 (개인 계정 설정이 필요한 이유)

Git은 push/pull 시 자격증명을 다음 우선순위로 조회한다.

```
1. GCM (Git Credential Manager) — 시스템 전역 설정
2. git config user.name / user.email — 커밋 author 정보
3. remote URL에 포함된 username
```

`git config --local user.email` 로 개인 이메일을 설정해도, 이것은 **커밋 author 정보**일 뿐이다.
실제 push 인증은 GCM이 담당하며, GCM은 `github.com` 전체에 대해 캐시된 자격증명 하나를 사용한다.

따라서 업무 계정(`woo-sbk`)이 GCM에 캐시된 상태에서는,
로컬에 개인 user 정보를 설정해도 **push 시 업무 계정으로 인증**되어 개인 repo에 접근이 거부된다.

```
# 실제 발생한 에러
remote: Permission to woojoo216/claude-code-mastery.git denied to woo-sbk.
fatal: unable to access '...': The requested URL returned error: 403
```

이 문제를 해결하려면 GCM을 우회하고 이 repo만의 자격증명을 별도로 저장해야 한다.

---

## 개인 PAT 발급 순서

GitHub에 개인 계정(`woojoo216`)으로 로그인 후 아래 순서로 발급한다.

```
1. 우측 상단 프로필 아이콘 클릭
2. Settings
3. (좌측 하단) Developer settings
4. Personal access tokens → Tokens (classic)
5. Generate new token → Generate new token (classic)
6. Note: 용도 메모 (예: personal-repo-push)
7. Expiration: 만료 기간 선택
8. scope: ✅ repo (전체 체크)
9. Generate token 클릭
10. 생성된 토큰 복사 (이 화면을 벗어나면 다시 볼 수 없음)
```

> 발급된 PAT는 비밀번호와 동일하게 취급한다.
> 대화창·코드·커밋에 절대 포함하지 말 것.

---

## 설정 순서

### 1단계 — 로컬 user 정보 고정

```bash
git config --local user.name  "woojoo216"
git config --local user.email "woojoo216@naver.com"
```

### 2단계 — 로컬 credential helper 설정

```bash
git config --local credential.helper "store --file .git/creds"
git config --local credential.https://github.com.username "woojoo216"
```

### 3단계 — 개인 PAT 저장

Claude Code 프롬프트에서 `!` 를 붙여 인터랙티브 터미널로 실행:

```
! printf "protocol=https\nhost=github.com\nusername=woojoo216\npassword=<개인_PAT>\n" | git credential approve
```

> PAT는 대화창이나 코드에 직접 입력하지 말 것. 터미널에서만 입력.

### 4단계 — push 확인

```bash
git push
```

---

## 수정/생성되는 파일

| 파일 | 위치 | 내용 |
|------|------|------|
| `.git/config` | 각 프로젝트 로컬 | `user.*`, `credential.*` 설정 |
| `.git/creds` | 각 프로젝트 로컬 | PAT 저장 (평문, commit 안 됨) |

두 파일 모두 `.git/` 안에 있어서 git이 추적하지 않으며, 다른 repo에 영향을 주지 않는다.

---

## PAT 교체 방법

PAT가 만료되거나 재발급한 경우 `.git/creds` 파일을 직접 열어 토큰 값만 교체한다.

```
# .git/creds 파일 형식
https://woojoo216:<PAT>@github.com
```

---

## 주의사항

- **PAT는 하나면 충분** — 여러 개인 repo에서 동일한 PAT 재사용 가능
- **업무용 repo는 영향 없음** — 이 설정을 하지 않은 repo는 기존 GCM(`woo-sbk`) 자격증명을 계속 사용
- **PAT 보안** — PAT는 비밀번호와 동일하게 취급. 대화창·코드·커밋에 절대 포함하지 말 것
