/**
 * ============================================================================
 * BAREUN KOREAN MEDICINE — MASTER ANALYTICS DASHBOARD (LAZY-LOADED)
 * Loaded ONLY after Master authentication so patient pages stay lightweight.
 * ============================================================================
 */
(function () {
  if (window.__BAREUN_MASTER_DASHBOARD_LOADED__) return;
  window.__BAREUN_MASTER_DASHBOARD_LOADED__ = true;

  let healthReportLoading = false;

  async function loadBareunHealthPostReport(force, ctx) {
    if (healthReportLoading) return ctx.getHealthCache();
    if (ctx.getHealthCache() && !force) return ctx.getHealthCache();
    healthReportLoading = true;
    try {
      const tok = ctx.getAuthToken();
      const hdr = tok ? { 'Accept': 'application/json', 'X-Bareun-Token': tok } : { 'Accept': 'application/json' };
      const [postsRes, qnaRes] = await Promise.all([
        fetch('/wp-json/wp/v2/posts?per_page=10&_fields=id,date,link,title,content&_t=' + Date.now(), { cache: 'no-store' }),
        fetch('/wp-json/bareun/v1/qna?part=all&_t=' + Date.now(), { cache: 'no-store', credentials: 'same-origin', headers: hdr })
      ]);
      const totalPosts = Number(postsRes.headers.get('X-WP-Total') || 0);
      const rawPosts = postsRes.ok ? await postsRes.json() : [];
      const qnaData = qnaRes.ok ? await qnaRes.json() : {};
      const forbiddenRx = /(100%\s*완치|무조건\s*완치|부작용\s*전혀\s*없|최고의\s*명의)/;
      const posts = (Array.isArray(rawPosts) ? rawPosts : []).map(function (p) {
        const html = String((p.content && p.content.rendered) || '');
        const plain = html.replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
        const title = String((p.title && p.title.rendered) || '').replace(/&#8211;/g, '–').replace(/&#038;/g, '&').replace(/<[^>]+>/g, '').trim();
        return {
          id: p.id,
          date: String(p.date || '').slice(0, 10),
          dateTime: String(p.date || '').slice(0, 16).replace('T', ' '),
          title: title,
          link: p.link || '#',
          charLen: plain.length,
          has042: /042-\d{3,4}-\d{4}/.test(html),
          hasLawRisk: forbiddenRx.test(plain)
        };
      });
      let daysSince = null;
      if (posts[0] && posts[0].date) {
        const ms = Date.parse(posts[0].date + 'T00:00:00+09:00');
        if (!isNaN(ms)) daysSince = Math.max(0, Math.floor((Date.now() - ms) / 86400000));
      }
      const qnaItems = Array.isArray(qnaData.items) ? qnaData.items : [];
      const waitingQnas = qnaItems.filter(function (q) { return q.status !== 'answered'; });
      ctx.setHealthCache({
        fetchedAt: new Date().toLocaleTimeString('ko-KR'),
        totalPosts: totalPosts || posts.length,
        daysSinceLastPost: daysSince,
        posts: posts,
        waitingQnaCount: waitingQnas.length,
        waitingQnaFirst: waitingQnas[0] || null
      });
    } catch (e) {
      if (!ctx.getHealthCache()) {
        ctx.setHealthCache({ error: true, totalPosts: 0, daysSinceLastPost: null, posts: [], waitingQnaCount: 0 });
      }
    } finally {
      healthReportLoading = false;
      if (ctx.getActiveTab() === 'health_report' && ctx.getLatestStats()) {
        ctx.rerender(ctx.getLatestStats());
      }
    }
    return ctx.getHealthCache();
  }

  window.refreshBareunHealthReportTab = async function () {
    const ctx = window.__BAREUN_VT_CTX__;
    if (!ctx) return;
    await loadBareunHealthPostReport(true, ctx);
    ctx.showBareunToast('📰 건강글 발행 · 노출 리포트를 최신 실서버 데이터로 갱신했습니다.');
  };

  window.copyBareunHealthReportSms = function () {
    const ctx = window.__BAREUN_VT_CTX__;
    const el = document.getElementById('bv-health-sms-preview');
    const txt = el ? el.textContent : '';
    if (!txt) return;
    navigator.clipboard.writeText(txt).then(function () {
      if (ctx) ctx.showBareunToast('📋 건강글 · 노출 요약 리포트를 클립보드에 복사했습니다.');
    }).catch(function () {});
  };

  window.switchBareunMasterAnalyticsTab = function (tab) {
    const ctx = window.__BAREUN_VT_CTX__;
    if (!ctx) return;
    ctx.setActiveTab(tab || 'overview');
    if (ctx.getActiveTab() === 'health_report' && !ctx.getHealthCache()) {
      loadBareunHealthPostReport(false, ctx);
    }
    ctx.rerender(ctx.getLatestStats());
  };

  window.saveBareunExternalAnalyticsSettings = async function () {
    const ctx = window.__BAREUN_VT_CTX__;
    if (!ctx) return;
    const tok = ctx.getAuthToken();
    if (!tok) {
      alert('마스터 인증 상태에서만 설정을 저장할 수 있습니다.');
      return;
    }
    const payload = {
      ga4MeasurementId: (document.getElementById('bv-cfg-ga4-mid') || {}).value || '',
      naverAnalyticsId: (document.getElementById('bv-cfg-naver-id') || {}).value || '',
      ga4PropertyId: (document.getElementById('bv-cfg-ga4-pid') || {}).value || '',
      gscSiteUrl: (document.getElementById('bv-cfg-gsc-url') || {}).value || '',
      googleServiceAccountJson: (document.getElementById('bv-cfg-sa-json') || {}).value || ''
    };
    try {
      ctx.showBareunToast('⏳ 외부 통계 설정을 저장하고 실시간 연동을 점검 중입니다...');
      const res = await fetch('/wp-json/bareun/v1/analytics/settings?_t=' + Date.now(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'X-Bareun-Token': tok },
        credentials: 'same-origin',
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data && data.ok) {
        if (data.summary) {
          ctx.updateAllCounterPills(data.summary);
          ctx.rerender(data.summary);
        } else {
          const fresh = await ctx.fetchLatestVisitStats(true);
          ctx.rerender(fresh);
        }
        ctx.bootExternalAnalyticsTags();
        ctx.showBareunToast('✅ GA4 · 서치콘솔 · 네이버 애널리틱스 설정이 저장되었습니다!');
        return;
      }
      alert((data && data.message) || '설정 저장에 실패했습니다.');
    } catch (e) {
      alert('서버와 통신 중 오류가 발생했습니다.');
    }
  };

  window.saveBareunVisitBaseOffset = async function () {
    const ctx = window.__BAREUN_VT_CTX__;
    if (!ctx) return;
    const inp = document.getElementById('bv-base-offset-input');
    if (!inp) return;
    const baseOffset = Math.max(0, Number(inp.value) || 0);
    const tok = ctx.getAuthToken();
    const headers = { 'Content-Type': 'application/json', 'Accept': 'application/json' };
    if (tok) headers['X-Bareun-Token'] = tok;
    try {
      const res = await fetch('/wp-json/bareun/v1/visits/adjust?_t=' + Date.now(), {
        method: 'POST',
        headers: headers,
        credentials: 'same-origin',
        body: JSON.stringify({ baseOffset: baseOffset })
      });
      const data = await res.json();
      if (data && data.ok) {
        const fresh = await ctx.fetchLatestVisitStats(false);
        ctx.rerender(fresh);
        ctx.showBareunToast('✅ 기본 누적 보정치가 저장되었습니다.');
        return;
      }
    } catch (e) {}
    alert('보정치 저장 권한을 확인해 주세요.');
  };

  window.updateBareunUtmBuilderPreview = function () {
    const srcRaw = (document.getElementById('bv-utm-source') || {}).value || 'naver_blog|post';
    const parts = srcRaw.split('|');
    const src = parts[0] || 'naver_blog';
    const med = parts[1] || 'post';
    const landing = (document.getElementById('bv-utm-landing') || {}).value || '/growth/';
    const camp = ((document.getElementById('bv-utm-campaign') || {}).value || '').trim();
    const cont = ((document.getElementById('bv-utm-content') || {}).value || '').trim();
    const q = new URLSearchParams();
    q.set('utm_source', src);
    q.set('utm_medium', med);
    if (camp) q.set('utm_campaign', camp);
    if (cont) q.set('utm_content', cont);
    const fullUrl = 'https://www.bareunhaniwon.com' + landing + '?' + q.toString();
    const resEl = document.getElementById('bv-utm-result');
    const linkEl = document.getElementById('bv-utm-preview-link');
    if (resEl) resEl.value = fullUrl;
    if (linkEl) linkEl.setAttribute('href', fullUrl);
    return fullUrl;
  };

  window.applyBareunUtmPreset = function (sourceVal, landingVal, campVal, contentVal) {
    const ctx = window.__BAREUN_VT_CTX__;
    const srcEl = document.getElementById('bv-utm-source');
    const landEl = document.getElementById('bv-utm-landing');
    const campEl = document.getElementById('bv-utm-campaign');
    const contEl = document.getElementById('bv-utm-content');
    if (srcEl) srcEl.value = sourceVal;
    if (landEl) landEl.value = landingVal;
    if (campEl) campEl.value = campVal;
    if (contEl) contEl.value = contentVal;
    window.updateBareunUtmBuilderPreview();
    if (ctx) ctx.showBareunToast('✨ UTM 프리셋이 반영되었습니다.');
  };

  window.copyBareunUtmBuilderUrl = function () {
    const ctx = window.__BAREUN_VT_CTX__;
    const url = window.updateBareunUtmBuilderPreview();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        if (ctx) ctx.showBareunToast('📋 UTM 추적 링크가 클립보드에 복사되었습니다!');
      }).catch(function () {
        window.prompt('아래 UTM 링크를 복사해 주세요:', url);
      });
    } else {
      window.prompt('아래 UTM 링크를 복사해 주세요:', url);
    }
  };

  window.__BAREUN_RENDER_MASTER_DASHBOARD__ = function (dialog, stats, ctx) {
    const escHtml = ctx.escHtml;
    const fmtNum = ctx.fmtNum;
    const activeMasterTab = ctx.getActiveTab();
    const geoAi = stats.geoAi || { totalHumanVisits: 0, todayHumanVisits: 0, sharePct: 0, byEngine: [], topLandingPages: [], recentAiVisits: [], botStats: { totalHits: 0, todayHits: 0, byBot: [], topPaths: [], recentHits: [] } };
    const botStats = geoAi.botStats || { totalHits: 0, todayHits: 0, byBot: [], topPaths: [], recentHits: [] };
    const conv = stats.conversions || { todayTotal: 0, cumTotal: 0, byAction: [], byPlatform: [], recentEvents: [] };
    const peakHour = stats.peakHour || { hour: 20, label: '20시', pv: 0 };
    const extCfg = stats.externalConfigStatus || {};
    const demo = stats.demographics || { ga4Connected: false, ageGroups: [], genders: [], clinicalCohorts: [] };
    const kwObj = stats.searchKeywords || { capturedKeywords: [], gscKeywords: [] };

    const kpiHtml =
      '<div class="bv-kpi-grid">' +
        '<div class="bv-kpi-card highlight">' +
          '<div class="bv-kpi-label"><span>오늘 방문 조회수</span><span>🔥</span></div>' +
          '<div class="bv-kpi-value">' + fmtNum(stats.todayPv) + ' <small style="font-size:12px;">회</small></div>' +
          '<div class="bv-kpi-foot">오늘 순방문자: <strong>' + fmtNum(stats.todayUv) + '명</strong> (어제 ' + fmtNum(stats.yesterdayPv) + '회)</div>' +
        '</div>' +
        '<div class="bv-kpi-card geo-highlight">' +
          '<div class="bv-kpi-label"><span>🤖 GEO AI 검색 유입</span><span>✨</span></div>' +
          '<div class="bv-kpi-value">' + fmtNum(geoAi.totalHumanVisits) + ' <small style="font-size:12px;">건</small></div>' +
          '<div class="bv-kpi-foot">오늘 +' + fmtNum(geoAi.todayHumanVisits) + '건 · AI봇 스캔 ' + fmtNum(botStats.totalHits) + '회</div>' +
        '</div>' +
        '<div class="bv-kpi-card">' +
          '<div class="bv-kpi-label"><span>예약·길안내 클릭 전환</span><span>🎯</span></div>' +
          '<div class="bv-kpi-value" style="color:#047857;">' + fmtNum(conv.cumTotal) + ' <small style="font-size:12px;">건</small></div>' +
          '<div class="bv-kpi-foot">오늘 전환 클릭: <strong>+' + fmtNum(conv.todayTotal) + '건</strong></div>' +
        '</div>' +
        '<div class="bv-kpi-card">' +
          '<div class="bv-kpi-label"><span>최다 방문 골든타임</span><span>🕒</span></div>' +
          '<div class="bv-kpi-value" style="color:#B45309;">' + escHtml(peakHour.label || '20시') + '</div>' +
          '<div class="bv-kpi-foot">해당 시간대 누적 <strong>' + fmtNum(peakHour.pv) + '회</strong> 집중</div>' +
        '</div>' +
        '<div class="bv-kpi-card">' +
          '<div class="bv-kpi-label"><span>최근 7일 / 30일</span><span>📈</span></div>' +
          '<div class="bv-kpi-value">' + fmtNum(stats.weekPv) + ' <small style="font-size:12px;color:#64748B;">회</small></div>' +
          '<div class="bv-kpi-foot">최근 30일 합계: <strong>' + fmtNum(stats.monthPv) + '회</strong></div>' +
        '</div>' +
        '<div class="bv-kpi-card">' +
          '<div class="bv-kpi-label"><span>누적 총 조회수</span><span class="bareun-visit-live-dot"></span></div>' +
          '<div class="bv-kpi-value" style="color:#2D5A43;">' + fmtNum(stats.totalPv) + ' <small style="font-size:12px;">회</small></div>' +
          '<div class="bv-kpi-foot">실시간 활성: <strong>' + fmtNum(stats.activeNow || 1) + '명</strong> · 누적UV ' + fmtNum(stats.totalUv) + '</div>' +
        '</div>' +
      '</div>';

    const tabsNavHtml =
      '<div class="bv-master-tabs">' +
        '<button type="button" class="bv-mtab-btn' + (activeMasterTab === 'overview' ? ' active' : '') + '" onclick="window.switchBareunMasterAnalyticsTab(\'overview\')">📊 종합 · 시간대 · 플랫폼</button>' +
        '<button type="button" class="bv-mtab-btn' + (activeMasterTab === 'health_report' ? ' active' : '') + '" onclick="window.switchBareunMasterAnalyticsTab(\'health_report\')">📰 건강글 · 노출 리포트</button>' +
        '<button type="button" class="bv-mtab-btn' + (activeMasterTab === 'geo_ai' ? ' active' : '') + '" onclick="window.switchBareunMasterAnalyticsTab(\'geo_ai\')">🤖 GEO AI 검색 · 봇 분석</button>' +
        '<button type="button" class="bv-mtab-btn' + (activeMasterTab === 'keywords_demo' ? ' active' : '') + '" onclick="window.switchBareunMasterAnalyticsTab(\'keywords_demo\')">🔍 키워드 · 연령 · 성별</button>' +
        '<button type="button" class="bv-mtab-btn' + (activeMasterTab === 'conversions_ip' ? ' active' : '') + '" onclick="window.switchBareunMasterAnalyticsTab(\'conversions_ip\')">🎯 예약 전환 · 실시간 IP</button>' +
        '<button type="button" class="bv-mtab-btn' + (activeMasterTab === 'settings' ? ' active' : '') + '" onclick="window.switchBareunMasterAnalyticsTab(\'settings\')">⚙️ GA4 · 서치콘솔 · 네이버 연동</button>' +
      '</div>';

    let tabPaneHtml = '';

    if (activeMasterTab === 'overview') {
      const hourly = Array.isArray(stats.hourlySeries) ? stats.hourlySeries : [];
      const maxHourPv = Math.max(5, ...hourly.map(function (h) { return h.pv || 0; }));
      const hourBarsHtml = hourly.map(function (h) {
        const isPeak = h.hour === peakHour.hour && (h.pv || 0) > 0;
        const pct = Math.max(5, Math.round(((h.pv || 0) / maxHourPv) * 100));
        return (
          '<div class="bv-hbar-col' + (isPeak ? ' is-peak' : '') + '" title="' + escHtml(h.label) + ' : 누적 ' + fmtNum(h.pv) + '회 (오늘 +' + fmtNum(h.todayPv || 0) + ')">' +
            '<span style="font-size:9px;font-weight:800;color:' + (isPeak ? '#D97706' : '#475569') + ';">' + fmtNum(h.pv) + '</span>' +
            '<div class="bv-hbar-fill" style="height:' + pct + '%;"></div>' +
            '<span class="bv-hbar-lbl">' + String(h.hour).padStart(2, '0') + '</span>' +
          '</div>'
        );
      }).join('');

      const pb = stats.periodBuckets || { morning: 0, afternoon: 0, evening: 0, night: 0 };
      const pbTot = Math.max(1, (pb.morning || 0) + (pb.afternoon || 0) + (pb.evening || 0) + (pb.night || 0));

      const plats = Array.isArray(stats.platforms) ? stats.platforms : [];
      const maxPlatCnt = Math.max(1, ...plats.map(function (p) { return p.count || 0; }));
      const platsHtml = plats.map(function (p, i) {
        const w = Math.max(5, Math.round(((p.count || 0) / maxPlatCnt) * 100));
        const isGeo = String(p.platform || '').includes('GEO AI');
        return (
          '<div class="bv-page-row">' +
            '<div class="bv-page-top">' +
              '<span><strong>' + (i + 1) + '.</strong> ' + escHtml(p.platform) + '</span>' +
              '<span style="color:' + (isGeo ? '#1D4ED8' : '#047857') + ';font-variant-numeric:tabular-nums;">' + fmtNum(p.count) + '건 (' + escHtml(p.pct || 0) + '%) <small style="color:#64748B;">오늘 +' + fmtNum(p.todayCount || 0) + '</small></span>' +
            '</div>' +
            '<div class="bv-page-track"><div class="bv-page-bar" style="width:' + w + '%;' + (isGeo ? 'background:linear-gradient(90deg,#2563EB,#60A5FA);' : '') + '"></div></div>' +
          '</div>'
        );
      }).join('') || '<div style="font-size:12.5px;color:#64748B;">집계된 플랫폼 유입 데이터가 없습니다.</div>';

      const wdays = Array.isArray(stats.weekdaySeries) ? stats.weekdaySeries : [];
      const wdaysHtml = wdays.map(function (w) {
        return '<div class="bv-stat-chip" style="flex:1 1 calc(25% - 8px);min-width:105px;"><span>📅 ' + escHtml(w.label) + '</span><strong style="color:#2D5A43;">' + fmtNum(w.pv) + '회</strong></div>';
      }).join('');

      const devs = Array.isArray(stats.devices) ? stats.devices : [];
      const devLabelMap = { mobile: '📱 모바일(스마트폰)', desktop: '💻 데스크톱(PC)', tablet: '📟 태블릿' };
      const devsHtml = devs.map(function (d) {
        return '<div class="bv-stat-chip"><span>' + escHtml(devLabelMap[d.device] || d.device) + '</span><strong style="color:#047857;">' + fmtNum(d.count) + '건 (' + escHtml(d.pct || 0) + '%)</strong></div>';
      }).join('');

      const daily = Array.isArray(stats.dailySeries) ? stats.dailySeries : [];
      const maxDailyPv = Math.max(10, ...daily.map(function (d) { return d.pv || 0; }));
      const barsHtml = daily.map(function (d, idx) {
        const isToday = idx === daily.length - 1;
        const pct = Math.max(8, Math.round(((d.pv || 0) / maxDailyPv) * 100));
        return (
          '<div class="bv-bar-col' + (isToday ? ' is-today' : '') + '" title="' + escHtml(d.date) + ' : 조회 ' + fmtNum(d.pv) + '회 (순방문자 ' + fmtNum(d.uv) + '명)">' +
            '<span class="bv-bar-num">' + fmtNum(d.pv) + '</span>' +
            '<div class="bv-bar-fill" style="height:' + pct + '%;"></div>' +
            '<span class="bv-bar-date">' + (isToday ? '오늘' : escHtml(d.label)) + '</span>' +
          '</div>'
        );
      }).join('');

      const pages = Array.isArray(stats.topPages) ? stats.topPages.slice(0, 10) : [];
      const maxPagePv = Math.max(1, ...pages.map(function (p) { return p.pv || 0; }));
      const pagesHtml = pages.map(function (p, i) {
        const w = Math.max(6, Math.round(((p.pv || 0) / maxPagePv) * 100));
        return (
          '<div class="bv-page-row">' +
            '<div class="bv-page-top">' +
              '<span><strong>' + (i + 1) + '위.</strong> ' + escHtml(p.title) + '</span>' +
              '<span style="color:#047857;font-variant-numeric:tabular-nums;">총 ' + fmtNum(p.pv) + '회 <small style="color:#64748B;">(오늘 +' + fmtNum(p.todayPv || 0) + ')</small></span>' +
            '</div>' +
            '<div class="bv-page-track"><div class="bv-page-bar" style="width:' + w + '%;"></div></div>' +
          '</div>'
        );
      }).join('');

      tabPaneHtml =
        '<div class="bv-panel">' +
          '<div class="bv-panel-head">' +
            '<span class="bv-panel-title">🕒 24시간 시간대별 유입 분포 (00시 ~ 23시 KST · 피크타임 자동 강조)</span>' +
            '<span class="bv-panel-badge" style="background:#FEF3C7;color:#92400E;">골든타임: ' + escHtml(peakHour.label) + ' (' + fmtNum(peakHour.pv) + '회)</span>' +
          '</div>' +
          '<div style="overflow-x:auto;"><div class="bv-hour-bars">' + hourBarsHtml + '</div></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;font-size:12px;font-weight:700;color:#334155;">' +
            '<span style="background:#F8FAFC;border:1px solid #E2E8F0;padding:5px 11px;border-radius:999px;">🌅 오전(06~12시): <strong>' + Math.round(((pb.morning || 0) / pbTot) * 100) + '%</strong> (' + fmtNum(pb.morning) + '회)</span>' +
            '<span style="background:#F8FAFC;border:1px solid #E2E8F0;padding:5px 11px;border-radius:999px;">☀️ 오후(12~18시): <strong>' + Math.round(((pb.afternoon || 0) / pbTot) * 100) + '%</strong> (' + fmtNum(pb.afternoon) + '회)</span>' +
            '<span style="background:#FFFBEB;border:1px solid #FDE68A;padding:5px 11px;border-radius:999px;color:#92400E;">🌙 저녁·야간(18~24시): <strong>' + Math.round(((pb.evening || 0) / pbTot) * 100) + '%</strong> (' + fmtNum(pb.evening) + '회)</span>' +
            '<span style="background:#F8FAFC;border:1px solid #E2E8F0;padding:5px 11px;border-radius:999px;">🌌 심야·새벽(00~06시): <strong>' + Math.round(((pb.night || 0) / pbTot) * 100) + '%</strong> (' + fmtNum(pb.night) + '회)</span>' +
          '</div>' +
        '</div>' +

        '<div class="bv-mid-grid">' +
          '<div class="bv-panel">' +
            '<div class="bv-panel-head"><span class="bv-panel-title">🧭 세부 플랫폼별 유입 순위 (14대 채널 + GEO AI 정밀 분류)</span><span class="bv-panel-badge">실시간 1차 집계</span></div>' +
            '<div class="bv-page-list" style="max-height:270px;">' + platsHtml + '</div>' +
          '</div>' +
          '<div class="bv-panel">' +
            '<div class="bv-panel-head"><span class="bv-panel-title">🏆 클리닉 · 3D · 건강노트 인기 조회 순위 TOP 10</span><span class="bv-panel-badge">마스터 전용</span></div>' +
            '<div class="bv-page-list" style="max-height:270px;">' + pagesHtml + '</div>' +
          '</div>' +
        '</div>' +

        '<div class="bv-mid-grid">' +
          '<div class="bv-panel">' +
            '<div class="bv-panel-head"><span class="bv-panel-title">📊 최근 14일 일별 방문 조회수 추이</span><span class="bv-panel-badge">일별 추세</span></div>' +
            '<div class="bv-chart-bars">' + barsHtml + '</div>' +
          '</div>' +
          '<div class="bv-panel">' +
            '<div class="bv-panel-head"><span class="bv-panel-title">📅 요일별 방문 분포 &amp; 📱 기기 비중</span><span class="bv-panel-badge">요일 · 디바이스</span></div>' +
            '<div class="bv-chip-list" style="margin-bottom:12px;">' + wdaysHtml + '</div>' +
            '<div class="bv-chip-list">' + devsHtml + '</div>' +
          '</div>' +
        '</div>';
    }

    else if (activeMasterTab === 'health_report') {
      if (!ctx.getHealthCache() && !healthReportLoading) {
        loadBareunHealthPostReport(false, ctx);
      }
      const hr = ctx.getHealthCache();
      const byBot = Array.isArray(botStats.byBot) ? botStats.byBot : [];
      const getBotCnt = function (kw) {
        const f = byBot.find(function (b) { return String(b.bot || '').toLowerCase().indexOf(kw) >= 0; });
        return f ? Number(f.total || 0) : 0;
      };
      const platArr = Array.isArray(stats.platforms) ? stats.platforms : [];
      const getPlatCnt = function (kw) {
        const f = platArr.find(function (p) { return String(p.platform || '').indexOf(kw) >= 0; });
        return f ? Number(f.count || 0) : 0;
      };
      const healthTopPages = (Array.isArray(stats.topPages) ? stats.topPages : []).filter(function (tp) {
        return String(tp.slug || '').indexOf('health-note') === 0 || tp.slug === 'body-explorer';
      }).slice(0, 6);

      if (!hr) {
        tabPaneHtml = '<div class="bv-panel" style="text-align:center;padding:32px;font-weight:800;color:#475569;">📰 실서버 건강글 발행 기록 및 노출 지표를 집계 중입니다...</div>';
      } else {
        const days = hr.daysSinceLastPost;
        const postHealthOk = days !== null && days <= 3;
        const lawIssues = (hr.posts || []).filter(function (p) { return p.hasLawRisk || p.has042; }).length;
        const latestP = hr.posts && hr.posts[0];
        const smsSummaryText = [
          '[바른한의원 건강글·노출 리포트]',
          '■ 발행: 총 ' + hr.totalPosts + '편 (최근 ' + (latestP ? latestP.date : '-') + ' · ' + (days !== null ? days + '일 전' : '-') + ')',
          latestP ? ('  └ ' + latestP.title) : '',
          '■ 크롤링: AI·검색봇 누적 ' + fmtNum(botStats.totalHits) + '회 (오늘 +' + fmtNum(botStats.todayHits) + ' / Yeti ' + getBotCnt('yeti') + ' · Bing ' + getBotCnt('bingbot') + ' · ChatGPT ' + getBotCnt('oai-searchbot') + ')',
          '■ 유입: 오늘 ' + fmtNum(stats.todayPv) + 'PV · 7일 ' + fmtNum(stats.weekPv) + 'PV (네이버 ' + getPlatCnt('네이버 통합검색') + ' · 구글 ' + getPlatCnt('구글 검색') + ' · AI ' + fmtNum(geoAi.totalHumanVisits) + ')',
          '■ 검수: 의료법·구042 위반 ' + lawIssues + '건 · 미답변 Q&A ' + hr.waitingQnaCount + '건'
        ].filter(Boolean).join('\n');

        const rowsHtml = (hr.posts || []).map(function (p) {
          const clean = !p.hasLawRisk && !p.has042;
          return '<tr>' +
            '<th scope="row"><a href="' + escHtml(p.link) + '" target="_blank" rel="noopener noreferrer" style="color:#0F172A;text-decoration:underline;">' + escHtml(p.title) + '</a></th>' +
            '<td>' + escHtml(p.dateTime) + '</td>' +
            '<td>' + fmtNum(p.charLen) + '자</td>' +
            '<td>' + (clean ? '<span style="background:#DCFCE7;color:#166534;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:800;">청정 통과</span>' : '<span style="background:#FEE2E2;color:#991B1B;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:800;">점검 필요</span>') + '</td>' +
          '</tr>';
        }).join('');

        tabPaneHtml =
          '<div class="bv-panel">' +
            '<div class="bv-panel-head">' +
              '<span class="bv-panel-title">📰 2일 자동포스팅 건강글 · SEO/GEO 실측 성적표</span>' +
              '<div style="display:flex;gap:7px;flex-wrap:wrap;">' +
                '<button type="button" onclick="window.copyBareunHealthReportSms()" style="padding:6px 12px;border-radius:999px;border:1px solid #C5A059;background:#FAF5EA;color:#855B16;font-size:11.5px;font-weight:800;cursor:pointer;">📋 요약 리포트 복사</button>' +
                '<button type="button" onclick="window.refreshBareunHealthReportTab()" style="padding:6px 12px;border-radius:999px;border:1px solid #2D5A43;background:#E8F2EC;color:#2D5A43;font-size:11.5px;font-weight:800;cursor:pointer;">🔄 실서버 재점검</button>' +
              '</div>' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:14px;">' +
              '<div style="padding:12px 14px;border-radius:12px;background:#F8FAFC;border:1px solid #E2E8F0;"><div style="font-size:11px;font-weight:800;color:#64748B;">누적 발행 건강글</div><div style="font-size:21px;font-weight:900;color:#0F172A;margin-top:3px;">' + fmtNum(hr.totalPosts) + '편</div><div style="font-size:11px;color:#047857;font-weight:700;">최근 발행: ' + escHtml(latestP ? latestP.date : '-') + '</div></div>' +
              '<div style="padding:12px 14px;border-radius:12px;background:' + (postHealthOk ? '#ECFDF5' : '#FEF2F2') + ';border:1px solid ' + (postHealthOk ? '#A7F3D0' : '#FECACA') + ';"><div style="font-size:11px;font-weight:800;color:#64748B;">2일 자동발행 주기</div><div style="font-size:21px;font-weight:900;color:' + (postHealthOk ? '#065F46' : '#991B1B') + ';margin-top:3px;">' + (days !== null ? (days + '일 전') : '확인') + '</div><div style="font-size:11px;font-weight:700;color:' + (postHealthOk ? '#047857' : '#B91C1C') + ';">' + (postHealthOk ? '✅ 정상 순환 중' : '🚨 3일 초과 점검 필요') + '</div></div>' +
              '<div style="padding:12px 14px;border-radius:12px;background:#F8FAFC;border:1px solid #E2E8F0;"><div style="font-size:11px;font-weight:800;color:#64748B;">검색·AI 봇 크롤링</div><div style="font-size:21px;font-weight:900;color:#1D4ED8;margin-top:3px;">' + fmtNum(botStats.totalHits) + '회</div><div style="font-size:11px;color:#475569;font-weight:700;">오늘 +' + fmtNum(botStats.todayHits) + ' · Yeti ' + getBotCnt('yeti') + ' · Bing ' + getBotCnt('bingbot') + '</div></div>' +
              '<div style="padding:12px 14px;border-radius:12px;background:' + (hr.waitingQnaCount === 0 ? '#ECFDF5' : '#FFF1F2') + ';border:1px solid ' + (hr.waitingQnaCount === 0 ? '#A7F3D0' : '#FECDD3') + ';"><div style="font-size:11px;font-weight:800;color:#64748B;">미답변 1:1 Q&amp;A</div><div style="font-size:21px;font-weight:900;color:' + (hr.waitingQnaCount === 0 ? '#065F46' : '#BE123C') + ';margin-top:3px;">' + hr.waitingQnaCount + '건</div><div style="font-size:11px;font-weight:700;"><a href="/body-explorer/?tab=qna" style="color:#1D4ED8;text-decoration:underline;">Q&amp;A 바로가기 ↗</a></div></div>' +
            '</div>' +
            '<div tabindex="0" role="region" aria-labelledby="bv-health-table-caption" class="bv-health-table-wrap"><table class="bv-health-table"><caption id="bv-health-table-caption">최근 2일 자동포스팅 발행 건강글 10편 (의료법·구042 자동 검수)</caption><thead><tr><th scope="col">건강글 제목</th><th scope="col">발행 시각</th><th scope="col">분량</th><th scope="col">검수</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div>' +
            '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin-top:14px;">' +
              '<div style="padding:13px 15px;border-radius:12px;background:#F8FAFC;border:1px solid #E2E8F0;"><div style="font-size:12px;font-weight:800;color:#0F172A;margin-bottom:8px;">🔥 건강글 · 인체모형 실유입 TOP</div>' + (healthTopPages.length ? healthTopPages.map(function (tp) { return '<div style="display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px dashed #E2E8F0;font-size:11.5px;"><span style="color:#334155;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + escHtml(tp.title || tp.slug) + '</span><strong style="color:#0F172A;white-space:nowrap;">' + fmtNum(tp.pv) + ' PV</strong></div>'; }).join('') : '<div style="font-size:12px;color:#64748B;">건강글 유입 집계 중입니다.</div>') + '<div style="margin-top:8px;font-size:11px;color:#475569;">GSC 연동: <code>' + escHtml(extCfg.gscSiteUrl || 'https://www.bareunhaniwon.com/') + '</code> (' + (kwObj.gscKeywords ? kwObj.gscKeywords.length : 0) + '개 키워드)</div></div>' +
              '<div style="padding:13px 15px;border-radius:12px;background:#111815;border:1px solid #C5A059;color:#F5F1E8;"><div style="font-size:12px;font-weight:800;color:#E5C67E;margin-bottom:7px;">📱 원장님 휴대폰(010-5631-1275) 문자 보고 미리보기</div><pre id="bv-health-sms-preview" style="margin:0;white-space:pre-wrap;font-family:inherit;font-size:11.5px;line-height:1.55;color:#E2E8F0;">' + escHtml(smsSummaryText) + '</pre></div>' +
            '</div>' +
          '</div>';
      }
    }

    else if (activeMasterTab === 'geo_ai') {
      const engines = Array.isArray(geoAi.byEngine) ? geoAi.byEngine : [];
      const enginesHtml = engines.length
        ? engines.map(function (e, idx) {
            return '<div class="bv-stat-chip" style="background:#EFF6FF;border-color:#BFDBFE;"><span><strong>' + (idx + 1) + '.</strong> 🤖 ' + escHtml(e.engine) + '</span><strong style="color:#1D4ED8;">총 ' + fmtNum(e.count) + '건 <small style="color:#475569;">(오늘 +' + fmtNum(e.todayCount || 0) + ')</small></strong></div>';
          }).join('')
        : '<div style="padding:14px;background:#F8FAFC;border-radius:12px;border:1px dashed #CBD5E1;font-size:12.5px;color:#475569;">아직 기록된 GEO AI 직접 클릭 유입이 없습니다. ChatGPT · Perplexity · Gemini · Claude · Copilot · 네이버 Cue · 뤼튼 답변 내 바른한의원 출처 링크를 환자가 클릭하면 즉시 엔진별로 자동 분류됩니다!</div>';

      const aiPages = Array.isArray(geoAi.topLandingPages) ? geoAi.topLandingPages : [];
      const aiPagesHtml = aiPages.length
        ? aiPages.map(function (p, i) {
            return '<div class="bv-stat-chip"><span><strong>' + (i + 1) + '위.</strong> ' + escHtml(p.title) + '</span><strong style="color:#1D4ED8;">' + fmtNum(p.count) + '건</strong></div>';
          }).join('')
        : '<div style="font-size:12.5px;color:#64748B;">AI 답변을 통해 착지한 페이지 이력이 쌓이면 이곳에 순위가 표시됩니다.</div>';

      const aiRecentHtml = (Array.isArray(geoAi.recentAiVisits) && geoAi.recentAiVisits.length)
        ? geoAi.recentAiVisits.map(function (r) {
            return '<tr><td><strong style="color:#1D4ED8;">🤖 ' + escHtml(r.aiEngine) + '</strong></td><td>' + escHtml(r.pageTitle) + '</td><td>' + escHtml(r.searchKeyword || '-') + '</td><td style="font-family:monospace;color:#475569;">' + escHtml(r.clientIp) + '</td><td>' + escHtml(r.deviceType) + '</td><td style="color:#64748B;">' + escHtml(r.createdAt) + '</td></tr>';
          }).join('')
        : '<tr><td colspan="6" style="text-align:center;color:#64748B;padding:16px;">GEO AI 검색 클릭 유입 발생 시 실시간으로 기록됩니다.</td></tr>';

      const botByHtml = (Array.isArray(botStats.byBot) && botStats.byBot.length)
        ? botStats.byBot.map(function (b) {
            return '<div class="bv-stat-chip" style="background:#0F172A;border-color:#334155;color:#F8FAFC;"><span>🛰️ ' + escHtml(b.bot) + '</span><strong style="color:#38BDF8;">누적 ' + fmtNum(b.total) + '회 <small style="color:#94A3B8;">(오늘 +' + fmtNum(b.todayCount || 0) + ')</small></strong></div>';
          }).join('')
        : '<div style="font-size:12.5px;color:#64748B;">OAI-SearchBot · PerplexityBot · ClaudeBot · Google-Extended 등 AI 검색봇이 홈페이지를 스캔하면 즉시 카운트됩니다 (환자 조회수에는 섞이지 않고 청정 분리 집계).</div>';

      const botPathsHtml = (Array.isArray(botStats.topPaths) && botStats.topPaths.length)
        ? botStats.topPaths.map(function (bp) {
            return '<div class="bv-stat-chip"><span>📄 <code>' + escHtml(bp.path) + '</code></span><strong style="color:#0369A1;">' + fmtNum(bp.count) + '회 수집</strong></div>';
          }).join('')
        : '<div style="font-size:12.5px;color:#64748B;">AI 크롤러 수집 경로 대기중 (<code>/llms.txt</code>, <code>/health-note-*/</code> 등)</div>';

      tabPaneHtml =
        '<div style="background:linear-gradient(135deg,#0F172A 0%,#1E3A8A 100%);color:#FFFFFF;border-radius:18px;padding:18px 22px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">' +
          '<div><div style="font-size:11px;font-weight:800;color:#93C5FD;letter-spacing:0.05em;">GEO (GENERATIVE ENGINE OPTIMIZATION) · AI 검색 유입 &amp; 인용 관제</div><div style="font-size:16px;font-weight:900;margin-top:3px;">ChatGPT · Perplexity · Gemini · Claude · Copilot · 네이버 Cue 유입 정밀 추적</div><div style="font-size:12.5px;color:#DBEAFE;margin-top:4px;">환자가 AI 답변 출처를 눌러 방문한 <strong>실제 유입(' + fmtNum(geoAi.totalHumanVisits) + '건, 전체의 ' + escHtml(geoAi.sharePct || 0) + '%)</strong>과 AI 봇이 학습·인용을 위해 읽어간 <strong>크롤링 스캔(' + fmtNum(botStats.totalHits) + '회, 조회수 미포함)</strong>을 분리 집계합니다.</div></div>' +
        '</div>' +
        '<div class="bv-mid-grid"><div class="bv-panel"><div class="bv-panel-head"><span class="bv-panel-title">🤖 AI 검색엔진별 실제 환자 유입 현황</span><span class="bv-panel-badge" style="background:#DBEAFE;color:#1E40AF;">Human Clicks</span></div><div class="bv-chip-list">' + enginesHtml + '</div></div><div class="bv-panel"><div class="bv-panel-head"><span class="bv-panel-title">🎯 GEO AI 방문자가 가장 많이 찾은 페이지</span><span class="bv-panel-badge">착지 페이지 TOP</span></div><div class="bv-chip-list">' + aiPagesHtml + '</div></div></div>' +
        '<div class="bv-panel"><div class="bv-panel-head"><span class="bv-panel-title">📋 실시간 GEO AI 환자 유입 상세 로그 (최근 25건)</span><span class="bv-panel-badge">출처 AI · 착지 페이지</span></div><div style="overflow-x:auto;max-height:220px;"><table class="bv-data-table"><thead><tr><th>유입 AI 엔진</th><th>착지 페이지</th><th>포착 질문/키워드</th><th>접속 IP</th><th>기기</th><th>유입 시각</th></tr></thead><tbody>' + aiRecentHtml + '</tbody></table></div></div>' +
        '<div class="bv-mid-grid"><div class="bv-panel"><div class="bv-panel-head"><span class="bv-panel-title">🛰️ AI 검색 크롤러 봇 방문 카운터 (조회수 미포함 청정 분리)</span><span class="bv-panel-badge" style="background:#E0F2FE;color:#0369A1;">오늘 +' + fmtNum(botStats.todayHits) + '회 / 누적 ' + fmtNum(botStats.totalHits) + '회</span></div><div class="bv-chip-list">' + botByHtml + '</div></div><div class="bv-panel"><div class="bv-panel-head"><span class="bv-panel-title">📚 AI 봇이 가장 많이 인용·수집해 간 문서 경로</span><span class="bv-panel-badge">/llms.txt · 건강노트</span></div><div class="bv-chip-list">' + botPathsHtml + '</div></div></div>';
    }

    else if (activeMasterTab === 'keywords_demo') {
      const capKw = Array.isArray(kwObj.capturedKeywords) ? kwObj.capturedKeywords : [];
      const gscKw = Array.isArray(kwObj.gscKeywords) ? kwObj.gscKeywords : [];

      const capKwHtml = capKw.length
        ? capKw.map(function (k, i) { return '<tr><td><strong>' + (i + 1) + '</strong></td><td><strong>' + escHtml(k.keyword) + '</strong></td><td>' + escHtml(k.platform) + '</td><td style="font-weight:800;color:#047857;">' + fmtNum(k.count) + '회</td></tr>'; }).join('')
        : '<tr><td colspan="4" style="text-align:center;color:#64748B;padding:16px;">네이버 통합검색 쿼리 · 광고 파라미터(n_keyword, utm_term, query) 포함 유입 시 자동 누적됩니다.</td></tr>';

      const gscKwHtml = gscKw.length
        ? gscKw.map(function (g, i) { return '<tr><td>' + (i + 1) + '</td><td><strong>' + escHtml(g.keyword) + '</strong></td><td style="font-weight:800;color:#1D4ED8;">' + fmtNum(g.clicks) + '회</td><td>' + fmtNum(g.impressions) + '회</td><td>' + escHtml(g.ctr) + '%</td><td>' + escHtml(g.position) + '위</td></tr>'; }).join('')
        : '<tr><td colspan="6" style="text-align:center;color:#64748B;padding:16px;">' + (extCfg.gscApiConnected ? '최근 28일간 집계된 구글 검색어 데이터가 아직 없습니다.' : '구글 검색어 암호화 정책상 공식 키워드 전체 열람은 <strong>Google Search Console API 연동</strong>이 필요합니다. <button type="button" onclick="window.switchBareunMasterAnalyticsTab(\'settings\')" style="margin-left:6px;padding:4px 10px;border-radius:999px;border:none;background:#171614;color:#FEF08A;font-size:11.5px;font-weight:800;cursor:pointer;">⚙️ 3분 연동하기 →</button>') + '</td></tr>';

      let ga4DemoHtml = '';
      if (demo.ga4Connected && (demo.ageGroups.length || demo.genders.length)) {
        const maxAgeU = Math.max(1, ...demo.ageGroups.map(function (a) { return a.users || 0; }));
        const ageRows = demo.ageGroups.map(function (a) {
          const w = Math.max(5, Math.round(((a.users || 0) / maxAgeU) * 100));
          return '<div class="bv-page-row"><div class="bv-page-top"><span>🎂 ' + escHtml(a.label) + '</span><span style="color:#1D4ED8;">' + fmtNum(a.users) + '명 (세션 ' + fmtNum(a.sessions) + ')</span></div><div class="bv-page-track"><div class="bv-page-bar" style="width:' + w + '%;background:linear-gradient(90deg,#1E40AF,#3B82F6);"></div></div></div>';
        }).join('');
        const genChips = demo.genders.map(function (g) {
          return '<div class="bv-stat-chip"><span>' + escHtml(g.label) + '</span><strong style="color:#1E40AF;">' + fmtNum(g.users) + '명 (세션 ' + fmtNum(g.sessions) + ')</strong></div>';
        }).join('');
        ga4DemoHtml = '<div style="display:flex;flex-direction:column;gap:10px;"><div class="bv-chip-list">' + genChips + '</div><div class="bv-page-list">' + ageRows + '</div></div>';
      } else if (demo.ga4Connected) {
        ga4DemoHtml = '<div style="background:#F0FDF4;border:1px solid #BBF7D0;border-radius:14px;padding:16px;font-size:12.5px;color:#166534;line-height:1.65;"><div style="font-weight:900;color:#14532D;margin-bottom:4px;display:flex;align-items:center;gap:6px;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#16A34A;"></span>Google GA4 공식 API 통신 연동 완료 (데이터 누적 집계중)</div>구글 본사 API와 정상 통신 중입니다. 방금 신규 발급된 GA4 측정 속성은 <strong>구글의 개인정보보호 임계값(Thresholding) 정책</strong>에 따라 최초 방문자 표본이 수집된 후(약 24~48시간 누적) 연령대별 막대그래프와 성별 비율이 이곳에 자동으로 활성화됩니다.<br><div style="margin-top:10px;padding:8px 12px;background:#DCFCE7;border-radius:8px;font-size:11.5px;color:#15803D;font-weight:700;">💡 우측의 [관심 진료군 기반 추정 코호트]는 지금 이 순간에도 100% 실시간 집계되고 있습니다.</div></div>';
      } else {
        ga4DemoHtml = '<div style="background:#F8FAFC;border:1px dashed #CBD5E1;border-radius:14px;padding:16px;font-size:12.5px;color:#334155;line-height:1.65;"><div style="font-weight:900;color:#0F172A;margin-bottom:4px;">📡 Google GA4 · 네이버 애널리틱스 공식 연령·성별 연동 안내</div>개인정보보호법상 일반 웹사이트가 로그인 없이 방문자의 실제 나이·성별을 임의로 추적하는 것은 불가하며, <strong>구글 로그인 신호(GA4 Google Signals)</strong> 및 <strong>네이버 애널리틱스(WCS)</strong> 공식 통계 데이터를 연동하여 정직하게 표출합니다.<br><button type="button" onclick="window.switchBareunMasterAnalyticsTab(\'settings\')" style="margin-top:10px;padding:8px 14px;border-radius:999px;border:none;background:#2D5A43;color:#FFFFFF;font-size:12px;font-weight:800;cursor:pointer;">⚙️ GA4 · 네이버 애널리틱스 ID 입력하러 가기 →</button></div>';
      }

      const cohorts = Array.isArray(demo.clinicalCohorts) ? demo.clinicalCohorts : [];
      const maxCohortCnt = Math.max(1, ...cohorts.map(function (c) { return c.count || 0; }));
      const cohortsHtml = cohorts.map(function (c) {
        const w = Math.max(6, Math.round(((c.count || 0) / maxCohortCnt) * 100));
        return '<div class="bv-page-row"><div class="bv-page-top"><span>' + escHtml(c.cohort) + '</span><span style="color:#047857;">' + fmtNum(c.count) + '회 (' + escHtml(c.pct) + '%)</span></div><div class="bv-page-track"><div class="bv-page-bar" style="width:' + w + '%;"></div></div></div>';
      }).join('');

      tabPaneHtml =
        '<div class="bv-mid-grid"><div class="bv-panel"><div class="bv-panel-head"><span class="bv-panel-title">🔍 자체 포착 유입 검색 키워드 (네이버·캠페인 URL 추출)</span><span class="bv-panel-badge">1차 실시간 포착</span></div><div style="overflow-x:auto;max-height:230px;"><table class="bv-data-table"><thead><tr><th>순위</th><th>포착 검색 키워드</th><th>유입 플랫폼</th><th>유입수</th></tr></thead><tbody>' + capKwHtml + '</tbody></table></div></div><div class="bv-panel"><div class="bv-panel-head"><span class="bv-panel-title">🌐 Google Search Console 공식 유입 키워드 (최근 28일)</span><span class="bv-panel-badge" style="background:#DBEAFE;color:#1E40AF;">' + (extCfg.gscApiConnected ? '연동 완료' : '연동 대기') + '</span></div><div style="overflow-x:auto;max-height:230px;"><table class="bv-data-table"><thead><tr><th>#</th><th>구글 검색어</th><th>클릭</th><th>노출</th><th>클릭률</th><th>평균순위</th></tr></thead><tbody>' + gscKwHtml + '</tbody></table></div></div></div>' +
        '<div class="bv-mid-grid"><div class="bv-panel"><div class="bv-panel-head"><span class="bv-panel-title">👥 방문자 연령대(20대~60대+) · 성별 분포 (GA4 공식 데이터)</span><span class="bv-panel-badge" style="background:' + (demo.ga4Connected ? '#DCFCE7;color:#166534;' : '#F1F5F9;color:#475569;') + '">' + (demo.ga4Connected ? '실시간 GA4 연동중' : 'GA4 연동 대기') + '</span></div>' + ga4DemoHtml + '</div><div class="bv-panel"><div class="bv-panel-head"><span class="bv-panel-title">🏥 관심 진료군 기반 추정 연령·성별 타깃 코호트 (100% 상시 집계)</span><span class="bv-panel-badge">행동 데이터 분석</span></div><div class="bv-page-list" style="max-height:260px;">' + cohortsHtml + '</div></div></div>';
    }

    else if (activeMasterTab === 'conversions_ip') {
      const actChipsHtml = (Array.isArray(conv.byAction) ? conv.byAction : []).map(function (a) {
        return '<div class="bv-stat-chip"><span>' + escHtml(a.label) + '</span><strong style="color:#047857;">' + fmtNum(a.count) + '건</strong></div>';
      }).join('');
      const convPlatHtml = (Array.isArray(conv.byPlatform) && conv.byPlatform.length)
        ? conv.byPlatform.map(function (p) { return '<div class="bv-stat-chip"><span>🧭 ' + escHtml(p.platform) + '</span><strong style="color:#1D4ED8;">예약클릭 ' + fmtNum(p.count) + '건</strong></div>'; }).join('')
        : '<div style="font-size:12.5px;color:#64748B;">전화상담 · 카카오톡 예약 · 네이버 예약 · 4대 지도 길안내 클릭이 발생하면 어느 플랫폼 유입 환자인지 즉시 집계됩니다.</div>';
      const rowsHtml = (Array.isArray(stats.recentLogs) ? stats.recentLogs : []).slice(0, 80).map(function (l) {
        const platBadge = l.aiEngine ? '<strong style="color:#60A5FA;">🤖 ' + escHtml(l.aiEngine) + '</strong>' : escHtml(l.platform || l.referrer);
        return '<tr><td>#' + escHtml(l.id) + '</td><td><strong>' + escHtml(l.pageTitle) + '</strong></td><td style="color:#93C5FD;font-family:monospace;">' + escHtml(l.clientIp) + '</td><td>' + platBadge + (l.searchKeyword ? ' <span style="color:#FDE68A;">[' + escHtml(l.searchKeyword) + ']</span>' : '') + '</td><td>' + escHtml(l.deviceType) + '</td><td style="color:#94A3B8;">' + escHtml(l.createdAt) + '</td></tr>';
      }).join('');
      const recentConvList = Array.isArray(conv.recentEvents) ? conv.recentEvents.slice(0, 20) : [];
      const convLogRowsHtml = recentConvList.length
        ? recentConvList.map(function (ev) {
            return '<tr><td style="color:#64748B;white-space:nowrap;">' + escHtml(String(ev.createdAt || '').slice(5, 16)) + '</td><td><strong>' + escHtml(ev.actionLabel || ev.action) + '</strong></td><td><code>/' + escHtml(ev.pageSlug || 'home') + '/</code></td><td style="color:#1D4ED8;font-weight:800;">' + escHtml(ev.platform || '직접') + '</td><td>' + escHtml(ev.deviceType || '-') + '</td></tr>';
          }).join('')
        : '<tr><td colspan="5" style="text-align:center;color:#64748B;padding:14px;">전화·카톡·네이버 예약 클릭 시 유입 채널·글(UTM) 귀속 이력이 실시간으로 기록됩니다.</td></tr>';
      const defaultUtmUrl = 'https://www.bareunhaniwon.com/growth/?utm_source=naver_blog&utm_medium=post&utm_campaign=growth_guide&utm_content=post01';

      tabPaneHtml =
        '<div class="bv-mid-grid"><div class="bv-panel"><div class="bv-panel-head"><span class="bv-panel-title">🎯 예약 · 길안내 액션별 실제 클릭 전환수</span><span class="bv-panel-badge">오늘 +' + fmtNum(conv.todayTotal) + '건 / 누적 ' + fmtNum(conv.cumTotal) + '건</span></div><div class="bv-chip-list">' + actChipsHtml + '</div></div><div class="bv-panel"><div class="bv-panel-head"><span class="bv-panel-title">🏆 예약 클릭을 가장 많이 일으킨 유입 플랫폼</span><span class="bv-panel-badge">7일 UTM·채널 귀속</span></div><div class="bv-chip-list">' + convPlatHtml + '</div></div></div>' +
        '<div class="bv-panel">' +
          '<div class="bv-panel-head"><span class="bv-panel-title">🔗 네이버 블로그 · 유튜브 → 플레이스(70885113) 1:1 UTM 생성기 &amp; 안전 공식</span><span class="bv-panel-badge" style="background:#DCFCE7;color:#166534;">D.I.A.+ 페널티 차단</span></div>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:8px;margin-bottom:10px;">' +
            '<div><label style="display:block;font-size:11px;font-weight:800;color:#475569;margin-bottom:4px;">유입 채널</label><select id="bv-utm-source" onchange="window.updateBareunUtmBuilderPreview()" style="width:100%;padding:8px;border-radius:9px;border:1px solid #CBD5E1;font-size:12px;"><option value="naver_blog|post">네이버 블로그 (naver_blog)</option><option value="youtube|video">유튜브 영상 (youtube)</option><option value="naver_cafe|post">네이버 카페 (naver_cafe)</option><option value="threads|social">스레드 (threads)</option><option value="daangn|local">당근 소식 (daangn)</option><option value="kakao|chat">카카오톡 채널 (kakao)</option><option value="naver_place|profile">네이버 플레이스 (naver_place)</option></select></div>' +
            '<div><label style="display:block;font-size:11px;font-weight:800;color:#475569;margin-bottom:4px;">홈페이지 착지 페이지</label><select id="bv-utm-landing" onchange="window.updateBareunUtmBuilderPreview()" style="width:100%;padding:8px;border-radius:9px;border:1px solid #CBD5E1;font-size:12px;"><option value="/growth/">/growth/ (소아 키성장)</option><option value="/chuna/">/chuna/ (추나·척추교정)</option><option value="/prostate/">/prostate/ (전립선)</option><option value="/hairloss/">/hairloss/ (탈모)</option><option value="/diet/">/diet/ (다이어트)</option><option value="/gongjindan/">/gongjindan/ (황제공진단)</option><option value="/body-explorer/">/body-explorer/ (3D 인체탐험)</option><option value="/location/">/location/ (오시는길·비급여)</option><option value="/director/">/director/ (대표원장 소개)</option><option value="/">/ (공식 메인)</option></select></div>' +
            '<div><label style="display:block;font-size:11px;font-weight:800;color:#475569;margin-bottom:4px;">주제 캠페인 (utm_campaign)</label><input type="text" id="bv-utm-campaign" value="growth_guide" oninput="window.updateBareunUtmBuilderPreview()" style="width:100%;padding:8px;border-radius:9px;border:1px solid #CBD5E1;font-size:12px;box-sizing:border-box;" /></div>' +
            '<div><label style="display:block;font-size:11px;font-weight:800;color:#475569;margin-bottom:4px;">글·영상 식별자 (utm_content)</label><input type="text" id="bv-utm-content" value="post01" oninput="window.updateBareunUtmBuilderPreview()" style="width:100%;padding:8px;border-radius:9px;border:1px solid #CBD5E1;font-size:12px;box-sizing:border-box;" /></div>' +
          '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">' +
            '<button type="button" onclick="window.applyBareunUtmPreset(\'youtube|video\',\'/chuna/\',\'chuna_family\',\'ckjSyapIUog\')" style="padding:5px 10px;border-radius:999px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:11px;font-weight:800;cursor:pointer;">▶ 추나 유튜브 공식 프리셋</button>' +
            '<button type="button" onclick="window.applyBareunUtmPreset(\'naver_blog|post\',\'/growth/\',\'growth_guide\',\'blog_place_70885113\')" style="padding:5px 10px;border-radius:999px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:11px;font-weight:800;cursor:pointer;">📝 블로그 키성장 프리셋</button>' +
            '<button type="button" onclick="window.applyBareunUtmPreset(\'naver_blog|post\',\'/prostate/\',\'prostate_guide\',\'blog_place_70885113\')" style="padding:5px 10px;border-radius:999px;border:1px solid #CBD5E1;background:#F8FAFC;font-size:11px;font-weight:800;cursor:pointer;">💪 블로그 전립선 프리셋</button>' +
          '</div>' +
          '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px;">' +
            '<input type="text" id="bv-utm-result" readonly value="' + defaultUtmUrl + '" style="flex:1;min-width:240px;padding:9px 11px;border-radius:10px;border:1px solid #94A3B8;background:#F8FAFC;color:#0F172A;font-family:monospace;font-size:11.5px;" />' +
            '<button type="button" onclick="window.copyBareunUtmBuilderUrl()" style="padding:9px 14px;border-radius:999px;border:none;background:#171614;color:#FEF08A;font-size:12px;font-weight:800;cursor:pointer;">📋 UTM 링크 복사</button>' +
            '<a id="bv-utm-preview-link" href="' + defaultUtmUrl + '" target="_blank" rel="noopener noreferrer" style="padding:9px 12px;border-radius:999px;border:1px solid #2D5A43;background:#E8F2EC;color:#2D5A43;font-size:12px;font-weight:800;text-decoration:none;">🧪 열기</a>' +
          '</div>' +
          '<div style="padding:10px 12px;border-radius:10px;background:#FFFBEB;border:1px solid #FDE68A;font-size:11.5px;color:#78350F;line-height:1.6;"><strong>🛡️ 네이버 D.I.A.+ 안전 공식:</strong> ① 블로그 본문에 주소·전화번호 텍스트를 반복 기재하지 말고 스마트에디터 공식 <strong>[장소] 위젯(바른한의원 대전본점 · ID 70885113)</strong>만 본문 하단에 1회 첨부하세요. ② 홈페이지 링크는 글 본문 하단 또는 블로그·유튜브 설명란에 위 UTM 링크 1개만 연결하면, 환자가 다른 페이지를 둘러보고 예약해도 7일간 원 출처 글/영상이 정확히 추적됩니다.</div>' +
        '</div>' +
        '<div class="bv-panel"><div class="bv-panel-head"><span class="bv-panel-title">📋 채널 · 글(UTM) 1:1 전환 귀속 실측 로그 (최근 20건)</span><span class="bv-panel-badge">실제 클릭 추적</span></div><div style="overflow-x:auto;max-height:220px;"><table class="bv-data-table"><thead><tr><th>시각</th><th>전환 액션</th><th>클릭 페이지</th><th>유입 채널 · UTM 귀속</th><th>기기</th></tr></thead><tbody>' + convLogRowsHtml + '</tbody></table></div></div>' +
        '<div class="bv-master-box"><div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;"><div><div style="font-size:11px;font-weight:800;color:#FCD34D;">👑 MASTER REAL-TIME VISITOR IP LOGS &amp; BASE OFFSET</div><div style="font-size:14px;font-weight:800;margin-top:2px;">실시간 방문자 접속 IP · 세부 플랫폼 · GEO AI · 포착 검색어 상세 로그 (최근 80건)</div></div><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><span style="font-size:12px;color:#CBD5E1;">기본 누적 보정치:</span><input type="number" id="bv-base-offset-input" value="' + escHtml(stats.baseOffset || 14820) + '" style="width:96px;padding:5px 8px;border-radius:8px;border:1px solid #475569;background:#1E293B;color:#FEF08A;font-weight:800;font-size:12px;" /><button type="button" class="bv-btn gold" onclick="window.saveBareunVisitBaseOffset()">보정치 저장</button></div></div><div class="bv-log-table-wrap" style="max-height:300px;"><table class="bv-log-table"><thead><tr><th>번호</th><th>열람 페이지</th><th>접속 IP</th><th>유입 플랫폼 / GEO AI / 키워드</th><th>기기</th><th>접속 시각</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div></div>';
    }

    else if (activeMasterTab === 'settings') {
      const badge = function (ok, txtOk, txtWait) {
        return ok
          ? '<span style="background:#DCFCE7;color:#166534;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:800;">✅ ' + txtOk + '</span>'
          : '<span style="background:#F1F5F9;color:#475569;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:800;">⏳ ' + txtWait + '</span>';
      };

      tabPaneHtml =
        '<div class="bv-panel">' +
          '<div class="bv-panel-head"><span class="bv-panel-title">⚙️ 2단계 공식 외부 통계 원클릭 연동 센터 (Google GA4 · Search Console · 네이버 애널리틱스)</span><button type="button" onclick="window.refreshBareunVisitModal(true)" style="padding:6px 12px;border-radius:999px;border:1px solid #2D5A43;background:#E8F2EC;color:#2D5A43;font-size:11.5px;font-weight:800;cursor:pointer;">🔄 외부 API 즉시 재동기화</button></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">' + badge(extCfg.hasGa4Tag, 'GA4 자동 수집태그 활성 (' + escHtml(extCfg.ga4MeasurementId) + ')', 'GA4 측정 ID 미입력') + badge(extCfg.hasNaverTag, '네이버 애널리틱스 태그 활성 (' + escHtml(extCfg.naverAnalyticsId) + ')', '네이버 애널리틱스 ID 미입력') + badge(extCfg.ga4ApiConnected, 'GA4 연령·성별 실시간 API 연결됨', 'GA4 Data API 미연결') + badge(extCfg.gscApiConnected, '구글 서치콘솔 키워드 API 연결됨', '서치콘솔 API 미연결') + '</div>' +
          (extCfg.lastSyncError ? '<div style="margin-bottom:14px;padding:11px 14px;border-radius:12px;background:#FEF2F2;border:1px solid #FECACA;color:#991B1B;font-size:12px;font-weight:700;">⚠️ 최근 동기화 점검 메시지: ' + escHtml(extCfg.lastSyncError) + '</div>' : (extCfg.lastSyncedAt ? '<div style="margin-bottom:14px;padding:10px 14px;border-radius:12px;background:#ECFDF5;border:1px solid #A7F3D0;color:#065F46;font-size:12px;font-weight:700;">✅ 마지막 구글 API 실시간 동기화 시각: ' + escHtml(extCfg.lastSyncedAt) + '</div>' : '')) +
          '<div class="bv-form-grid">' +
            '<div><label style="display:block;font-size:12px;font-weight:800;color:#1E293B;margin-bottom:5px;">1️⃣ Google GA4 측정 ID (입력 즉시 전 페이지 자동 삽입)</label><input type="text" id="bv-cfg-ga4-mid" class="bv-form-input" placeholder="예: G-XXXXXXXXXX" value="' + escHtml(extCfg.ga4MeasurementId || '') + '" /><div style="font-size:11px;color:#64748B;margin-top:3px;">GA4 관리 → 데이터 스트림 → 측정 ID (Google 신호 데이터 활성화 권장)</div></div>' +
            '<div><label style="display:block;font-size:12px;font-weight:800;color:#1E293B;margin-bottom:5px;">2️⃣ 네이버 애널리틱스 발급 ID (입력 즉시 전 페이지 자동 삽입)</label><input type="text" id="bv-cfg-naver-id" class="bv-form-input" placeholder="예: s_1a2b3c4d5e6f" value="' + escHtml(extCfg.naverAnalyticsId || '') + '" /><div style="font-size:11px;color:#64748B;margin-top:3px;">analytics.naver.com 사이트 등록 후 발급되는 <code>s_...</code> 코드</div></div>' +
            '<div><label style="display:block;font-size:12px;font-weight:800;color:#1E293B;margin-bottom:5px;">3️⃣ Google GA4 속성 ID (연령대 · 성별 차트 직접 불러오기용)</label><input type="text" id="bv-cfg-ga4-pid" class="bv-form-input" placeholder="예: 412345678 (숫자만)" value="' + escHtml(extCfg.ga4PropertyId || '') + '" /><div style="font-size:11px;color:#64748B;margin-top:3px;">GA4 관리 → 속성 세부정보 우측 상단의 9자리 숫자 속성 ID</div></div>' +
            '<div><label style="display:block;font-size:12px;font-weight:800;color:#1E293B;margin-bottom:5px;">4️⃣ Google Search Console 사이트 주소 (검색 키워드 불러오기용)</label><input type="text" id="bv-cfg-gsc-url" class="bv-form-input" placeholder="https://www.bareunhaniwon.com/ 또는 sc-domain:bareunhaniwon.com" value="' + escHtml(extCfg.gscSiteUrl || 'https://www.bareunhaniwon.com/') + '" /><div style="font-size:11px;color:#64748B;margin-top:3px;">서치콘솔에 등록된 정확한 속성 URL 또는 <code>sc-domain:bareunhaniwon.com</code></div></div>' +
          '</div>' +
          '<div style="margin-top:14px;"><label style="display:block;font-size:12px;font-weight:800;color:#1E293B;margin-bottom:5px;">5️⃣ Google Cloud 서비스 계정 JSON 키 (GA4 연령·성별 + 서치콘솔 키워드 자동 조회용 보안키)</label>' + (extCfg.hasServiceAccount ? '<div style="font-size:12px;color:#047857;font-weight:800;margin-bottom:6px;">🔒 현재 등록된 서비스 계정: <code>' + escHtml(extCfg.serviceAccountEmail) + '</code> (변경 시에만 아래 칸에 새 JSON을 붙여넣으세요)</div>' : '') + '<textarea id="bv-cfg-sa-json" class="bv-form-input" rows="4" placeholder=\'{"type":"service_account","project_id":"...","private_key":"-----BEGIN PRIVATE KEY-----...","client_email":"...@....iam.gserviceaccount.com"}\'></textarea><div style="font-size:11.5px;color:#475569;margin-top:6px;line-height:1.55;">💡 <strong>3분 연동 팁:</strong> ① Google Cloud에서 <code>Google Analytics Data API</code> 및 <code>Google Search Console API</code> 사용 설정 후 서비스 계정 JSON 키를 발급합니다. ② 해당 <code>client_email</code> 주소를 GA4 속성 및 서치콘솔의 <strong>[뷰어(Viewer) 사용자]</strong>로 추가한 뒤 여기에 붙여넣고 저장하면 마스터 창 안에서 나이·성별·구글 키워드가 자동 표출됩니다!</div></div>' +
          '<div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;"><button type="button" onclick="window.saveBareunExternalAnalyticsSettings()" style="padding:11px 22px;border-radius:999px;border:none;background:linear-gradient(135deg,#171614,#2D5A43);color:#FEF08A;font-size:13px;font-weight:900;cursor:pointer;">💾 연동 설정 저장 및 실시간 테스트</button><a href="https://analytics.google.com/" target="_blank" rel="noopener noreferrer" style="font-size:12px;font-weight:800;color:#1D4ED8;text-decoration:underline;">구글 애널리틱스(GA4) 열기 ↗</a><a href="https://search.google.com/search-console" target="_blank" rel="noopener noreferrer" style="font-size:12px;font-weight:800;color:#1D4ED8;text-decoration:underline;">구글 서치콘솔 열기 ↗</a><a href="https://analytics.naver.com/" target="_blank" rel="noopener noreferrer" style="font-size:12px;font-weight:800;color:#047857;text-decoration:underline;">네이버 애널리틱스 열기 ↗</a></div>' +
        '</div>';
    }

    dialog.innerHTML =
      '<div class="bv-modal-header">' +
        '<div>' +
          '<div class="bv-eyebrow"><span class="bareun-visit-live-dot"></span> 👑 MASTER ANALYTICS · 1·2단계 통합 &amp; GEO AI 관제</div>' +
          '<h2 class="bv-title">바른한의원 대전본점 마스터 통합 방문 분석 대시보드</h2>' +
          '<div class="bv-sub">기준 시각: ' + escHtml(stats.serverTime || '실시간 연동중') + ' · 일반 방문자에게는 오늘/누적 조회수 2개만 노출됩니다</div>' +
        '</div>' +
        '<div class="bv-header-actions">' +
          '<button type="button" class="bv-btn" onclick="window.refreshBareunVisitModal(true)">↻ 실시간 새로고침</button>' +
          '<button type="button" class="bv-btn gold" onclick="window.logoutBareunVisitMaster()">🔓 마스터 로그아웃</button>' +
          '<button type="button" class="bv-btn close" onclick="window.closeBareunVisitModal()">✕ 닫기</button>' +
        '</div>' +
      '</div>' +
      '<div class="bv-modal-body">' +
        kpiHtml +
        tabsNavHtml +
        tabPaneHtml +
      '</div>';
  };
})();
