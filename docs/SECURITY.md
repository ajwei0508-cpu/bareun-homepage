# 바른한의원 대전본점 · 보안, 잠금 & 위협 모델 (`docs/SECURITY.md`)

> 이 문서는 AI 전담팀(6인)과 자동화 스크립트가 **절대 건드리지 말아야 할 잠금 영역**과 **안전하게 자동 실행해도 되는 정상 영역**의 경계를 명확히 규정한 보안·안전 기준서입니다.

---

## 1. 10대 절대 동결 파일 (원장님 사전 경고장 + 명시적 승인 필수)

아래 10개 파일은 검색 노출(SEO·AEO·GEO), 색인, 2일 주기 자동 발행의 핵심 엔진입니다. 어떤 에이전트도 **사전 경고장 출력 + 원장님 명시적 승인 없이 1바이트도 임의 수정할 수 없습니다** (`p0-verify.js` 및 GitHub 자동 안전문에서 매번 검증).

1. `homepage/seo-master-config.js`
2. `homepage/geo-entity-dossier.js`
3. `homepage/auto-blog-engine.js`
4. `homepage/disease-blog-seed-data.js`
5. `homepage/body-3d-auto-notes-data.js`
6. `homepage/llms.txt`
7. `homepage/llms-full.txt`
8. `homepage/wp-published-posts-map.json`
9. `homepage/wp-plugin/bareun-member-private-qna/bareun-member-private-qna.php`
10. `homepage/deploy-cafe24.js`

---

## 2. 본점 vs B2B 파이프라인 완전 격리

- **본점 공식 홈페이지 (`www.bareunhaniwon.com`)**: `bundle-wp.js` → `p0-verify.js --mode=local` → `git push` → `deploy-cafe24.js` → `p0-verify.js --mode=live`.
- **B2B 메디웹 (`ajwei0508-cpu.github.io/bareun-homepage/`)**: `b2b-standalone/bundle-and-deploy-b2b.js` → `p0-verify.js --mode=local` → `git push` (**카페24 본점 미배포**).
- 모든 `b2b-*.html` 파일은 `<meta name="robots" content="noindex, nofollow">`를 유지하고, 본점 검색 인증 메타(`naver-site-verification`, `google-site-verification`)나 본점 canonical을 포함하지 않습니다.

---

## 3. 유료 API 과금 원천 차단 (0원 안전선)

- **스크립트 유료 호출 전면 금지**: 어떤 에이전트도 사용자의 개인 유료 API 키(`GEMINI_API_KEY`, `googleApiKey`, `falKey`, `OPENAI_API_KEY`, `.env`, `settings.json`, `homepage-ai-keys.json`)를 Node/Python/curl 스크립트로 호출해 이미지를 생성하지 않습니다.
- **내장 무료 도구 전용**: 에이전트가 이미지를 만들거나 고칠 때는 오직 Antigravity 내장 `image-generator`(비용 0원)만 사용합니다.
- **429/402 즉시 중단**: 카페24 서버 자동 발행 중 한도 초과(`HTTP 429`) 또는 선불 크레딧 소진(`HTTP 402`) 발생 시 폴백 모델로 연쇄 재시도하지 않고 즉시 중단·기록합니다.

---

## 4. 비밀키 · 개인정보(Zero-PII) · 연락처 위생

- **비밀 파일 커밋 영구 차단 (`.gitignore` + `p0-verify.js`)**:
  - `.env`, `alimtalk-keys.json`, `solapi-keys.json`, `wp-reporter-creds.json`, `homepage-ai-keys.json`, `reservations.json`, `private-qna-db.json`, `b2b-inquiries.json`, `korean-patient-history.json` 등 인증키·환자/문의 개인정보 파일은 절대 Git에 올리지 않으며, 클라이언트 HTML/JS에 키 원문이 1글자도 포함되지 않도록 검사합니다.
- **구 유선번호 `042-` 0건 유지**: 모든 본점·B2B 화면과 번들에서 옛 `042-` 번호를 전면 차단하고 `010-5631-1275`로 통일합니다.
- **의료법 제56조 안전 게이트**: 자동 발행 건강글은 3단계 검수를 통과해 금지어 0%를 유지하며, 이미 발행·색인된 글의 URL(슬러그)은 순위 하락 방지를 위해 임의 변경·삭제하지 않습니다.

---

## 5. 위협 모델 — 불필요한 과잉 차단 방지 기준

- **정상 허용 영역 (불필요하게 막지 않는 작업)**:
  - `http://localhost:3000` 로컬 미리보기 서버(`serve.js`) 실행 및 `p0-verify.js` 로컬/실서버 검증
  - `www.bareunhaniwon.com` 공개 페이지·공개 REST API(`wp/v2/posts`, `bareun/v1/body-notes`)의 읽기 전용 상태 점검 (`monthly-seo-policy-check.js`, `weekly-healthnote-check.js`)
  - 일반 HTML/CSS/JS 수정 후 검증·GitHub 자동 푸시·적정 트랙 실서버 배포
- **절대 금지 영역 (항상 차단)**:
  - 원장님 승인 없는 10대 동결 파일 수정
  - B2B 페이지를 카페24 본점 워드프레스에 배포하거나 본점 사이트맵/RSS에 혼입
  - 개인 유료 API 키를 사용한 이미지·영상 배치 생성
  - 비밀키·환자 개인정보·런타임 임시 로그 파일 커밋
