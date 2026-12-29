---
name: bareun-homepage-ops
description: Orchestration guide and safety checklist for the Bareun Korean Medicine Clinic homepage (www.bareunhaniwon.com) and (주)바른컨설팅 B2B MediWeb project (D:\bareun-homepage). Use when starting homepage design, medical copy/CRO review, 3D/bundle engineering, or QA/deployment tasks to route work across the 4 specialist agents while protecting the 10 frozen SEO/AEO files.
---

# 바른한의원 홈페이지 & B2B 메디웹 전담팀 운영 가이드

`D:\bareun-homepage` 작업 시 아래 6인 전문가 서브에이전트로 역할을 나누어 협업합니다.

## 1. 전담 에이전트 라우팅 표

| 작업 유형 | 호출 에이전트 (`TypeName`) | 핵심 책임 |
| :--- | :--- | :--- |
| 색감·타이포·60fps 모션·모바일 390px 레이아웃·이미지 아트 디렉션 | `bareun-art-motion-director` | 한지/딥그린·백자/쪽빛 품격, 모션 최적화, 0px 넘침 |
| 의료법 제45·56조 검수, 환자/원장 설득 카피, B2B 5막 데모·전환율 개선 | `bareun-medical-cro-director` | 금지어 순화, 응접실 설득, 소유효과·제로마찰 클로징 |
| Three.js/WebGL 3D, WP 번들링, B2B 48h 납품 CLI, GitHub/카페24 배포 | `bareun-3d-deploy-engineer` | 본점/B2B 파이프라인 격리, 안전한 빌드·배포·자동 푸시 |
| `p0-verify.js`(local/live) + Headless Edge PC/모바일 E2E 감사 | `bareun-qa-auditor` | 0 에러·0 깨진 이미지·0px 넘침·동결 파일 0건 검증 |
| 건강글 자동 발행 감시, 9대 주제별 제미나이/구글 AI 검색 노출·대전 확장 진단 | `bareun-ai-seo-auditor` | 발행 중단·충전금 소진 감지, 주제별 AI 노출표, 외부 교차 신뢰 진단 |
| 건강글 실물 검수·오류 해결·승자/패자 역분석·상위노출 로직 재귀 진화 | `bareun-healthnote-evolution-director` | 화보·본문 실물 검수, 오류 원인 추적, `docs/healthnote-evolution-log.md` 세대별 진화 관리 |

## 2. 절대 보호 안전 수칙
1. **10대 동결 파일 무변경**: `seo-master-config.js`, `geo-entity-dossier.js`, `auto-blog-engine.js`, `disease-blog-seed-data.js`, `body-3d-auto-notes-data.js`, `llms.txt`, `llms-full.txt`, `wp-published-posts-map.json`, `wp-plugin/bareun-member-private-qna/bareun-member-private-qna.php`, `deploy-cafe24.js`.
2. **파이프라인 완전 격리**:
   - **본점 변경**: `bundle-wp.js` → `p0-verify.js --mode=local` → `git push` → `deploy-cafe24.js` → `p0-verify.js --mode=live`.
   - **B2B 전용 변경**: `b2b-standalone/bundle-and-deploy-b2b.js` → `p0-verify.js --mode=local` → `git push` (GitHub Pages 자동 반영, **카페24 본점 미배포**).
3. **이미지 비용 0원**: Antigravity 내장 `image-generator`만 사용 (개인 유료 API 키 스크립트 호출 금지).
4. **더티 런타임 파일 정리**: 커밋 전 `auto-blog-run-log.json`, `clinic-explore-menu-config.json`, `llms.txt`, `llms-full.txt`, `cro-audit-latest.md` 제외/복원.
