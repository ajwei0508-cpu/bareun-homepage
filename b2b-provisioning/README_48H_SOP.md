# (주)바른컨설팅 · 신규 한의원 48시간 납품 표준 절차서 (SOP v2.0)

> **목적**: 계약 체결 후 **48시간 이내**에 신규 원장님 명의 카페24 워드프레스에 **본점 데이터 누출 0건 · 데드링크 0건 · 멀티페이지 완비** 홈페이지를 오픈합니다.

---

## 티어별 자동 생성 페이지 수
| 플랜 | 기본 페이지 (3개) | 선택 진료과목 페이지 | 총 납품 HTML / WP 블록 |
| :--- | :--- | :--- | :--- |
| **기본 · 에센셜 (`essential_99` · 99만)** | `index`, `director`, `location` | 3과목 선택 | **6페이지 + 6개 `wp/` 블록** |
| **고급 · 시그니처 (`signature_149` · 149만)** | `index`, `director`, `location` | 6과목 선택 | **9페이지 + 9개 `wp/` 블록** |

---

## Phase 1. 접수 & 원장님 명의 인프라 세팅 (0 ~ 6시간)
1. **15분 체크리스트 수령**: 상호, 대표원장 성함/경력/학력, 사업자등록번호, 주소/주차, 진료시간, 전화번호, 네이버 플레이스/카카오톡 URL, 비급여 고지표, **선택 진료과목(3개 또는 6개)**, 원장님 프로필 사진·원내 실사.
2. **원장님 명의 카페24 호스팅·도메인 개설**: 업체 종속 0% 원칙에 따라 반드시 원장님 본인 명의로 개설 후 SSL(HTTPS) 활성화.
3. **JSON 설정 파일 복제**: `b2b-provisioning/client-intake-template.json`을 `<slug>.json`으로 복사해 실제 정보 입력 (`images.directorProfile`, `images.gallery` 미입력 시 원본 한의원 사진 대신 안전한 기본 엠블럼/갤러리 미노출 처리).

## Phase 2. 원클릭 멀티페이지 빌드 & 누출 감사 (6 ~ 24시간)
```bash
node b2b-provisioning/provision-clinic.js \
  --config=b2b-provisioning/<slug>.json \
  --out=b2b-provisioning/dist/<slug>
```
자동 생성 산출물:
- 정적 HTML 페이지 세트 (`index.html`, `director.html`, `location.html`, `<과목>.html`)
- 카페24 워드프레스 붙여넣기 블록 (`wp/wordpress-*.html`)
- SEO 기본 파일 (`robots.txt`, `sitemap.xml`)
- 구독 권한 매니페스트 (`subscription-manifest.json`, `license-gate.js` — 스텝페이 연동 전 `unconfigured` 정직 표기)
- 납품 체크리스트 (`DEPLOY_CHECKLIST.md`)

**필수 통과 기준**: 출력 로그에서 **`Leaks: 0 (CLEAN)`**, **`Dead links: 0`**, **`JS OK`** 반드시 확인.

## Phase 3. 카페24 반영 · 검수 · 인계 (24 ~ 48시간)
1. `wp/` 폴더의 각 HTML 블록을 원장님 카페24 워드프레스 해당 페이지(Custom HTML 블록)에 붙여넣기.
2. `robots.txt`, `sitemap.xml` 업로드 후 네이버 서치어드바이저·구글 서치콘솔 제출.
3. PC(`1440px`) / 모바일(`390px`) 가로 넘침 0px, 전화/카톡/네이버 예약 3채널 실클릭, 비급여 고지표 최종 확인.
4. `(주)바른컨설팅` 증빙 발행(계좌: 전자세금계산서 / 카드: 매출전표) 및 원장님께 스튜디오 사용법 인계.

## Phase 4. 구독 잠금 제어 & Threads 10분 온보딩
1. **컨트롤 서버 테넌트 등록** (`studioKey` 1회 발급):
   ```bash
   node b2b-control-plane/cli.js register --config=b2b-provisioning/<slug>.json
   ```
2. **구독 상태 변경(잠금/해제)** — `PAUSED` / `CANCELLED` 시 셀프 수정 스튜디오 및 스레드 자동화 즉시 차단(기본 홈페이지는 원장님 카페24에 100% 유지):
   ```bash
   node b2b-control-plane/cli.js set-status --slug=<slug> --status=PAUSED --reason="미납 일시중지"
   node b2b-control-plane/cli.js check-gate --slug=<slug> --feature=studio
   ```
3. **스레드(Threads) 계정 연결**: 원장님께 `homepage/b2b-threads-onboarding.html` 링크 전달 (운영자 절차서: `b2b-control-plane/THREADS_ONBOARDING_SOP.md`).
4. **결제 자동화(보류)**: 통신판매업 신고 완료 후 스텝페이(StepPay) 웹훅을 `set-status` API에 연결합니다.
