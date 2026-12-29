# 바른한의원 홈페이지 전담팀 (`bareun-homepage-team`)

`D:\bareun-homepage` (바른한의원 대전본점 공식 홈페이지 & `(주)바른컨설팅` B2B 메디웹)를 전담하는 영구 Antigravity 플러그인입니다.

## 구성
- **에이전트 6인 (`agents/`)**
  1. `bareun-art-motion-director` — 하이엔드 아트·색감·60fps 모션·모바일 390px 디렉터
  2. `bareun-medical-cro-director` — 의료법(제45·56조)·비급여 심리·B2B 설득/CRO 디렉터
  3. `bareun-3d-deploy-engineer` — 3D/WebGL·WP 번들·48h 납품 CLI·Git/카페24 배포 엔지니어
  4. `bareun-qa-auditor` — `p0-verify.js` 및 Headless Edge PC/모바일 E2E QA 감사관
  5. `bareun-ai-seo-auditor` — 건강글 자동 발행 감시 · 9대 주제별 제미나이/구글 AI 검색 노출 감사관
  6. `bareun-healthnote-evolution-director` — 건강글 실물 검수 · 오류 원인 추적 · 승자/패자 역분석 · 재귀 진화 로직 연구 디렉터 (`docs/healthnote-evolution-log.md` 누적 관리)
- **오케스트레이션 스킬 1종 (`skills/`)**
  - `bareun-homepage-ops` — 작업별 에이전트 라우팅 및 10대 동결 파일 보호 체크리스트

## 다른 PC 동기화
`"3번 실행해줘"` 실행 시 이 폴더(`.agents/plugins/bareun-homepage-team`)를 `%USERPROFILE%\.gemini\config\plugins\bareun-homepage-team`으로 복사하면 어느 대화방에서나 전역으로 즉시 사용할 수 있습니다.
