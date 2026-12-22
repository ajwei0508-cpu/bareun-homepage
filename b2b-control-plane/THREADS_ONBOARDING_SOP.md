# (주)바른컨설팅 · 멀티테넌트 Threads 공식 API 온보딩 표준 절차서 (SOP)

> **목적**: 고객 한의원(기본·고급 구독 공통)의 Meta Threads 계정을 **비밀번호 수집 없이** 안전하게 연결하고, **60일 장기 토큰 자동 연장** 및 **구독 해지(`PAUSED`/`CANCELLED`) 시 자동 발행 즉시 차단**을 운영합니다.

---

## 1. Meta Developer 앱 1회 초기 세팅 (`(주)바른컨설팅` 운영자)

1. [Meta for Developers](https://developers.facebook.com/) 접속 → **내 앱 → 앱 만들기**
2. 사용 사례(Use Case): **Threads API 액세스** 선택
3. **리디렉션 콜백 URI** 등록 (실서버 배포 주소 기준):
   `https://<컨트롤서버-도메인>/api/b2b/threads/callback`
4. 필수 권한(Scopes) 확인:
   - `threads_basic` (계정 기본 프로필 조회)
   - `threads_content_publish` (주간 건강글 연계 게시물 발행)
   - `threads_read_replies`, `threads_manage_replies`, `threads_manage_mentions`, `threads_manage_insights` (답글·인사이트 확장용)
5. 컨트롤 서버 환경변수 설정 (**절대 Git 커밋 금지**):
   ```bash
   B2B_CONTROL_PORT=3100
   B2B_TOKEN_SECRET=<32바이트 이상 랜덤 문자열>
   B2B_ADMIN_KEY=<관리자 전용 긴 비밀키>
   THREADS_APP_ID=<Meta Threads App ID>
   THREADS_APP_SECRET=<Meta Threads App Secret>
   THREADS_REDIRECT_URI=https://<컨트롤서버-도메인>/api/b2b/threads/callback
   ```

---

## 2. 고객 한의원 온보딩 2가지 경로

### Path A · 초기 1~10호 고객 (Meta App Review 심사 전 · 개발 모드)
1. 운영자가 Meta 앱 대시보드 → **앱 역할(Roles) → Threads 테스터 추가**에 원장님 스레드 `@아이디` 입력.
2. 원장님이 스마트폰 스레드 앱 → **설정 → 계정 → 웹사이트 권한 → 초대 수락** 클릭 (1분).
3. 원장님이 안내 페이지(`homepage/b2b-threads-onboarding.html`)에서 본인의 `slug` + 발급받은 `studioKey` 입력 후 **원클릭 OAuth 연결** 또는 **테스터 토큰 등록** 완료.

### Path B · Meta App Review 승인 후 (Live Mode)
- 테스터 초대 절차 없이, 모든 신규 원장님이 `b2b-threads-onboarding.html`에서 **[공식 Meta 권한 동의하기]** 버튼 한 번으로 **10분 이내** 즉시 연결 완료.

---

## 3. 토큰 암호화 · 자동 연장 · 만료 알림

- **저장 방식**: 원장님 `access_token`은 평문으로 저장하지 않으며 **`AES-256-GCM`**으로 암호화해 `b2b-control-plane/data/tenants.json`에 보관합니다 (`.gitignore` 제외 완료).
- **7일 주기 자동 연장**: 크론 또는 스케줄러에서 하루 1회 아래 관리 API를 호출합니다.
  ```bash
  curl -X POST https://<컨트롤서버-도메인>/api/b2b/admin/threads/refresh-due \
    -H "X-Admin-Key: $B2B_ADMIN_KEY" \
    -H "Content-Type: application/json" \
    -d '{"minAgeDays": 7}'
  ```
- **자동 스킵 원칙**: `PAUSED` 또는 `CANCELLED` 상태인 한의원은 연장·발행 모두 자동 스킵(`skipped_inactive`)됩니다.
- **만료 10일 전 경보**: `GET /api/b2b/threads/status?slug=<slug>` 응답의 `expiringSoon: true` (`daysLeft <= 10`) 감지 시 원장님께 재연결 안내를 발송합니다.

---

## 4. 구독 상태 변경 시 즉시 잠금 테스트 명령

```bash
# 신규 한의원 등록 (studioKey 1회 발급)
node b2b-control-plane/cli.js register --config=b2b-provisioning/<slug>.json

# 해지 시 스튜디오·스레드 자동화 즉시 잠금
node b2b-control-plane/cli.js set-status --slug=<slug> --status=CANCELLED --reason="구독 해지 요청"

# 잠금 여부 검증 (종료코드 2 = 차단됨)
node b2b-control-plane/cli.js check-gate --slug=<slug> --feature=studio
node b2b-control-plane/cli.js check-gate --slug=<slug> --feature=threads_auto

# 재구독 시 즉시 복구
node b2b-control-plane/cli.js set-status --slug=<slug> --status=ACTIVE --reason="재구독 결제 확인"
```

> ※ 외부 플랫폼(Meta/Threads)의 API 정책 변경·권한 회수·계정 제한은 `(주)바른컨설팅`의 통제 범위를 벗어나며, 표준계약서 제9조에 명시된 면책 기준이 적용됩니다.
