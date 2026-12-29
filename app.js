(() => {
  "use strict";

  const DATA = window.HAWAII_TRIP_DATA;
  const STORAGE_KEY = "oahu_together_2027_comments_v2";
  const BOOKING_KEY = "oahu_together_2027_bookings_v1";
  const AUTHOR_KEY = "oahu_together_2027_last_author_v1";

  // ---------- Admin (기획자 뷰) 접근 제어 ----------
  // 기획자 뷰는 일반 가족 화면에서 숨겨져 있고, 별도 관리자 전용 URL(#admin=<키>)로만 열립니다.
  // 공개 저장소이므로 소스에는 평문 키 대신 SHA-256 해시만 보관하고, 입력된 키를 해시해 비교합니다.
  const ADMIN_KEY_SHA256 = "1e51a027428d75c0bdbaf90965994dadcaea1261c77bd35ec6a08fafbd3fb4f4";
  const ADMIN_SESSION_KEY = "oahu_together_2027_admin_session_v1";
  let adminUnlocked = false;

  // 선택적 외부 수집 엔드포인트 (Google Apps Script 웹 앱 URL)
  // 비어 있으면 기존 localStorage 전용 모드로 동작하고, URL이 들어오면 구글 시트와 양방향 동기화합니다.
  // 계약: GET -> { ok: true, comments: [...] }
  //      POST { action: "add", comment } | { action: "update", id, status, adminNote } | { action: "delete", id }
  const SYNC_ENDPOINT = "https://script.google.com/macros/s/AKfycbwLfDMzQ4IXf9F2jwgmHnhf31viOnSOdOK_xEz4um8lBka0tSD8kknSt5fle5Mpb6et/exec";
  const SYNC_HEADERS = { "Content-Type": "text/plain;charset=utf-8" };

  const state = {
    view: "itinerary", // 'itinerary' | 'essentials' | 'admin'
    selectedMember: "전체",
    activeDay: 1,
    singleDayMode: false,
    openDrawers: new Set(),
    comments: [],
    bookingDone: {},
    lastAuthor: "",
    adminFilters: {
      status: "all", // 'all' | 'pending' | 'approved' | 'hold'
      day: "all",
      category: "all",
      author: "all",
      query: ""
    }
  };

  // ---------- Helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDateTime(iso) {
    try {
      const d = new Date(iso);
      const m = d.getMonth() + 1;
      const day = d.getDate();
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      return `${m}/${day} ${hh}:${mm}`;
    } catch {
      return "";
    }
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          state.comments = parsed;
        }
      } else {
        state.comments = DATA.sampleComments.map((c) => ({ ...c }));
        saveComments();
      }
    } catch {
      state.comments = DATA.sampleComments.map((c) => ({ ...c }));
    }

    try {
      const bRaw = localStorage.getItem(BOOKING_KEY);
      if (bRaw) state.bookingDone = JSON.parse(bRaw) || {};
    } catch {
      state.bookingDone = {};
    }

    try {
      state.lastAuthor = localStorage.getItem(AUTHOR_KEY) || "";
    } catch {
      state.lastAuthor = "";
    }
  }

  function saveComments() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.comments));
    } catch {
      // ignore storage quota errors
    }
  }

  function saveBookings() {
    try {
      localStorage.setItem(BOOKING_KEY, JSON.stringify(state.bookingDone));
    } catch {
      // ignore
    }
  }

  function saveLastAuthor(name) {
    state.lastAuthor = name;
    try {
      localStorage.setItem(AUTHOR_KEY, name);
    } catch {
      // ignore
    }
  }

  // ---------- Admin Access Gate (관리자 전용 키 검증) ----------
  function sha256Hex(text) {
    if (!(window.crypto && window.crypto.subtle && window.TextEncoder)) {
      return Promise.resolve(null);
    }
    try {
      return window.crypto.subtle
        .digest("SHA-256", new TextEncoder().encode(text))
        .then((buf) =>
          Array.from(new Uint8Array(buf))
            .map((b) => b.toString(16).padStart(2, "0"))
            .join("")
        )
        .catch(() => null);
    } catch {
      return Promise.resolve(null);
    }
  }

  function readAdminHashKey() {
    const match = /^#admin=(.*)$/.exec(location.hash || "");
    return match ? match[1] : null;
  }

  function hasAdminSession() {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
    } catch {
      return false;
    }
  }

  function setAdminSession(active) {
    try {
      if (active) {
        sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      } else {
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }

  // 잠금 상태에 맞춰 하단 네비게이션의 '기획자 뷰' 탭과 관리자 화면을 표시/숨김 처리합니다.
  function applyAdminUi() {
    const navBtn = $("#navAdminBtn");
    const bottomNav = $(".bottom-nav");
    if (navBtn) navBtn.hidden = !adminUnlocked;
    if (bottomNav) bottomNav.classList.toggle("has-admin", adminUnlocked);

    if (!adminUnlocked) {
      $("#viewAdmin").hidden = true;
      $("#appShell").classList.remove("is-admin-wide");
      if (state.view === "admin") state.view = "itinerary";
    }
  }

  // URL 해시(#admin=<키>)가 있으면 해시를 검증하고, 없으면 같은 탭(sessionStorage) 세션을 확인합니다.
  function resolveAdminAccess() {
    const hashKey = readAdminHashKey();
    if (hashKey !== null) {
      return sha256Hex(hashKey).then((digest) => {
        const matched = Boolean(digest) && digest === ADMIN_KEY_SHA256;
        adminUnlocked = matched;
        setAdminSession(matched);
        applyAdminUi();
        return { fromHash: true, unlocked: matched };
      });
    }
    adminUnlocked = hasAdminSession();
    applyAdminUi();
    return Promise.resolve({ fromHash: false, unlocked: adminUnlocked });
  }

  // ---------- Optional Sync (Google Apps Script / Google Sheets) ----------
  // CORS preflight를 피하려고 text/plain으로 JSON 본문을 보냅니다.
  function postToSync(payload) {
    if (!SYNC_ENDPOINT) return Promise.resolve(false);
    return fetch(SYNC_ENDPOINT, {
      method: "POST",
      headers: SYNC_HEADERS,
      redirect: "follow",
      cache: "no-store",
      body: JSON.stringify(payload)
    })
      .then((res) => res.json().catch(() => ({})))
      .then((data) => Boolean(data && data.ok))
      .catch(() => false);
  }

  function optionalSync(comment) {
    return postToSync({ action: "add", comment });
  }

  function optionalSyncUpdate(target) {
    if (!target) return Promise.resolve(false);
    return postToSync({
      action: "update",
      id: target.id,
      status: target.status,
      adminNote: target.adminNote
    });
  }

  function optionalSyncDelete(id) {
    return postToSync({ action: "delete", id });
  }

  // 앱 시작 시 서버(구글 시트)의 최신 의견을 받아옵니다. 실패하면 localStorage 상태를 그대로 유지합니다.
  function syncFromRemote() {
    if (!SYNC_ENDPOINT) return Promise.resolve(false);
    return fetch(SYNC_ENDPOINT, { cache: "no-store", redirect: "follow" })
      .then((res) => res.json())
      .then((data) => {
        if (!data || data.ok !== true || !Array.isArray(data.comments)) return false;
        state.comments = data.comments;
        saveComments();
        renderAll();
        return true;
      })
      .catch(() => false);
  }

  function getCommentsForItem(itemId) {
    return state.comments
      .filter((c) => c.itemId === itemId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  function getCommentsCountForDay(dayNum) {
    return state.comments.filter((c) => Number(c.day) === Number(dayNum)).length;
  }

  function getItemMeta(itemId) {
    if (itemId === "general") {
      return { day: 0, title: "여행 전반 자유 의견" };
    }
    for (const d of DATA.days) {
      for (const item of d.items) {
        if (item.id === itemId) {
          return { day: d.day, title: item.title };
        }
      }
    }
    return { day: 0, title: "일정" };
  }

  // ---------- Render: Hero D-Day & Phases & Member Filter ----------
  function renderDday() {
    const start = new Date("2027-02-08T00:00:00+09:00");
    const now = new Date();
    const diffDays = Math.ceil((start - now) / (1000 * 60 * 60 * 24));
    const el = $("#heroDday");
    if (diffDays > 0) {
      el.textContent = `D-${diffDays}`;
    } else if (diffDays >= -7) {
      el.textContent = `DAY ${Math.abs(diffDays) + 1} 여행 중`;
    } else {
      el.textContent = "ALOHA 2027";
    }
  }

  function renderPhases() {
    const grid = $("#phaseGrid");
    grid.innerHTML = DATA.phases
      .map(
        (p) => `
      <button type="button" class="phase-box" data-jump-day="${p.range[0]}">
        <span class="phase-days">${escapeHtml(p.days)}</span>
        <span class="phase-title">${escapeHtml(p.title)}</span>
        <span class="phase-desc">${escapeHtml(p.desc)}</span>
      </button>
    `
      )
      .join("");
  }

  function renderMemberChips() {
    const wrap = $("#memberChips");
    const names = ["전체", ...DATA.members.map((m) => m.name)];
    wrap.innerHTML = names
      .map(
        (name) => `
      <button
        type="button"
        class="member-chip ${state.selectedMember === name ? "is-active" : ""}"
        data-member="${escapeHtml(name)}"
        aria-pressed="${state.selectedMember === name}"
      >${escapeHtml(name)}</button>
    `
      )
      .join("");

    const statusEl = $("#memberFilterStatus");
    if (state.selectedMember === "전체") {
      statusEl.textContent = "이름을 누르면 내 일정이 강조돼요";
    } else {
      const m = DATA.members.find((x) => x.name === state.selectedMember);
      statusEl.textContent = m
        ? `${m.name}님 일정 강조 중 (${m.arrival} · ${m.stay})`
        : `${state.selectedMember}님 일정 강조 중`;
    }
  }

  // ---------- Render: Day Pills ----------
  function renderDayNav() {
    const scroller = $("#dayNavScroller");
    scroller.innerHTML = DATA.days
      .map((d) => {
        const cnt = getCommentsCountForDay(d.day);
        const isActive = state.activeDay === d.day;
        return `
          <button
            type="button"
            class="day-pill ${isActive ? "is-active" : ""}"
            data-day-pill="${d.day}"
          >
            <span class="day-pill-code">${d.shortLabel}</span>
            <span class="day-pill-sub">${d.weekdayShort}</span>
            ${cnt > 0 ? `<span class="day-pill-badge" aria-label="의견 ${cnt}건">${cnt}</span>` : ""}
          </button>
        `;
      })
      .join("");

    const summary = $("#dayCountSummary");
    const toggleBtn = $("#toggleSingleDayBtn");
    if (state.singleDayMode) {
      const cur = DATA.days.find((d) => d.day === state.activeDay);
      summary.textContent = cur ? `${cur.code} · ${cur.dateLabel}` : "선택 일차 보기";
      toggleBtn.textContent = "전체 8일 보기";
      toggleBtn.setAttribute("aria-pressed", "true");
    } else {
      summary.textContent = `전체 8일 · 총 ${state.comments.length}개 의견`;
      toggleBtn.textContent = "선택 일차만 보기";
      toggleBtn.setAttribute("aria-pressed", "false");
    }
  }

  // ---------- Render: Comment Drawer Markup ----------
  function renderCommentItemsMarkup(comments) {
    if (!comments.length) {
      return `<div class="comment-empty">아직 등록된 의견이 없어요. 첫 의견을 남겨보세요!</div>`;
    }
    return comments
      .map((c) => {
        const st = DATA.statuses[c.status] || DATA.statuses.pending;
        return `
          <article class="comment-item">
            <div class="comment-item-head">
              <div class="comment-author-wrap">
                <span class="comment-author">${escapeHtml(c.author)}</span>
                <span class="cat-tag">${escapeHtml(c.category)}</span>
              </div>
              <span class="status-badge status-${escapeHtml(c.status)}">${escapeHtml(st.label)}</span>
            </div>
            <p class="comment-body">${escapeHtml(c.text)}</p>
            ${
              c.adminNote
                ? `<div class="admin-reply-box"><span class="admin-reply-label">총괄 기획자 답변</span>${escapeHtml(c.adminNote)}</div>`
                : ""
            }
            <div class="comment-time">${formatDateTime(c.createdAt)}${c.isSample ? " · 예시 의견" : ""}</div>
          </article>
        `;
      })
      .join("");
  }

  function renderCommentFormMarkup(itemId, dayNum) {
    const defaultAuthor =
      state.selectedMember !== "전체"
        ? state.selectedMember
        : state.lastAuthor || "";
    const memberOptions = [
      `<option value="">가족 이름 선택</option>`,
      ...DATA.members.map(
        (m) =>
          `<option value="${escapeHtml(m.name)}" ${defaultAuthor === m.name ? "selected" : ""}>${escapeHtml(m.name)}</option>`
      ),
      `<option value="__custom__">직접 입력...</option>`
    ].join("");

    const catOptions = DATA.categories
      .map((cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`)
      .join("");

    return `
      <form class="comment-form" data-comment-form data-item-id="${escapeHtml(itemId)}" data-day="${dayNum}">
        <div class="form-row-2">
          <div>
            <label class="field-label">작성자</label>
            <select name="authorSelect" class="field-select" required>
              ${memberOptions}
            </select>
          </div>
          <div>
            <label class="field-label">의견 분류</label>
            <select name="category" class="field-select">
              ${catOptions}
            </select>
          </div>
        </div>
        <div class="custom-author-wrap" hidden>
          <label class="field-label">이름 직접 입력</label>
          <input type="text" name="customAuthor" class="field-input" maxlength="20" placeholder="이름을 입력하세요" />
        </div>
        <div>
          <label class="field-label">의견 · 요청 사항</label>
          <textarea
            name="text"
            class="field-textarea"
            maxlength="400"
            required
            placeholder="변경하고 싶은 시간, 추가 체험, 식사·이동 요청 등을 편하게 남겨주세요."
          ></textarea>
        </div>
        <div class="form-footer">
          <span class="form-hint">등록해도 일정이 바로 바뀌지 않으며, 기획자 검토 후 반영돼요.</span>
          <button type="submit" class="primary-btn">의견 등록</button>
        </div>
      </form>
    `;
  }

  // ---------- Render: Itinerary List ----------
  function renderItinerary() {
    const container = $("#itineraryList");
    const visibleDays = state.singleDayMode
      ? DATA.days.filter((d) => d.day === state.activeDay)
      : DATA.days;

    container.innerHTML = visibleDays
      .map((d) => {
        const cardsHtml = d.items
          .map((item) => {
            const comments = getCommentsForItem(item.id);
            const isOpen = state.openDrawers.has(item.id);
            const hasMemberFilter = state.selectedMember !== "전체";
            const isParticipating =
              !hasMemberFilter || item.participants.includes(state.selectedMember);

            const teamClass =
              item.team === "A팀"
                ? "team-a"
                : item.team === "B팀"
                  ? "team-b"
                  : item.team === "C팀"
                    ? "team-c"
                    : "team-opt";

            const cardClasses = [
              "schedule-card",
              item.isOptional ? "is-optional" : "",
              hasMemberFilter && isParticipating ? "is-highlighted" : "",
              hasMemberFilter && !isParticipating ? "is-dimmed" : ""
            ]
              .filter(Boolean)
              .join(" ");

            return `
              <article id="card-${escapeHtml(item.id)}" class="${cardClasses}">
                ${
                  item.photo
                    ? `
                  <div class="card-media-wrap">
                    <img src="${escapeHtml(item.photo)}" alt="${escapeHtml(item.title)}" class="card-media" loading="lazy" />
                    <span class="card-media-time">${escapeHtml(item.time)} · ${escapeHtml(item.period)}</span>
                  </div>
                `
                    : ""
                }
                <div class="card-body">
                  <div class="card-top-meta">
                    ${!item.photo ? `<span class="time-pill">${escapeHtml(item.time)}</span><span class="period-pill">${escapeHtml(item.period)}</span>` : ""}
                    ${item.team ? `<span class="team-badge ${teamClass}">${escapeHtml(item.team)}</span>` : ""}
                    ${item.isOptional ? `<span class="team-badge team-opt">기본안과 중복 금지</span>` : ""}
                  </div>
                  <h4 class="card-title">${escapeHtml(item.title)}</h4>
                  <p class="card-desc">${escapeHtml(item.desc)}</p>

                  <div class="card-info-rows">
                    <div class="card-info-row">
                      <span class="card-info-label">참가</span>
                      <span class="card-info-value">${escapeHtml(item.participantsLabel)}</span>
                    </div>
                    <div class="card-info-row">
                      <span class="card-info-label">비용</span>
                      <span class="card-info-value is-cost">${escapeHtml(item.cost)}</span>
                    </div>
                  </div>

                  <div class="card-actions">
                    <button
                      type="button"
                      class="comment-toggle-btn ${comments.length ? "has-comments" : ""} ${isOpen ? "is-open" : ""}"
                      data-toggle-drawer="${escapeHtml(item.id)}"
                      aria-expanded="${isOpen}"
                    >
                      <span>의견 남기기</span>
                      ${comments.length ? `<span class="comment-count-pill">${comments.length}</span>` : ""}
                    </button>

                    ${
                      item.link
                        ? `<a href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer" class="ext-link-btn">${escapeHtml(item.linkLabel || "장소 안내")} ↗</a>`
                        : ""
                    }
                  </div>
                </div>

                <div class="comment-drawer" data-drawer="${escapeHtml(item.id)}" ${isOpen ? "" : "hidden"}>
                  <div class="comment-list">
                    ${renderCommentItemsMarkup(comments)}
                  </div>
                  ${renderCommentFormMarkup(item.id, d.day)}
                </div>
              </article>
            `;
          })
          .join("");

        return `
          <section id="day-${d.day}" class="day-section" data-day-section="${d.day}">
            <div class="day-banner">
              <img src="${escapeHtml(d.heroPhoto)}" alt="" class="day-banner-img" loading="lazy" />
              <div class="day-banner-overlay" aria-hidden="true"></div>
              <div class="day-banner-inner">
                <div class="day-banner-top">
                  <span class="day-banner-date">${escapeHtml(d.code)} · ${escapeHtml(d.dateLabel)}</span>
                  <span class="day-banner-summary">${escapeHtml(d.summary)}</span>
                </div>
                <h3 class="day-banner-title">${escapeHtml(d.title)}</h3>
                <p class="day-banner-sub">${escapeHtml(d.subtitle)}</p>
              </div>
            </div>

            <div class="schedule-cards">
              ${cardsHtml}
            </div>

            ${
              d.guideNote
                ? `<div class="day-guide-note"><strong>가이드 노트 ·</strong> ${escapeHtml(d.guideNote)}</div>`
                : ""
            }
            ${
              d.updateNotice
                ? `<div class="day-update-notice"><strong>최신 변경 안내 ·</strong> ${escapeHtml(d.updateNotice)}</div>`
                : ""
            }
          </section>
        `;
      })
      .join("");
  }

  // ---------- Render: Essentials View ----------
  function renderEssentials() {
    $("#vehicleList").innerHTML = DATA.vehicles
      .map(
        (v) => `
      <article class="vehicle-card">
        <div class="vehicle-num">${escapeHtml(v.num)}</div>
        <div class="vehicle-info">
          <h3>${escapeHtml(v.title)}</h3>
          <p><strong>${escapeHtml(v.period)}</strong></p>
          <p>${escapeHtml(v.drivers)}</p>
          <p style="color:var(--ink-muted);">${escapeHtml(v.note)}</p>
        </div>
      </article>
    `
      )
      .join("");

    const doneCount = DATA.bookings.filter((b) => state.bookingDone[b.id]).length;
    $("#bookingProgress").textContent = `${doneCount} / ${DATA.bookings.length} 완료`;

    $("#bookingList").innerHTML = DATA.bookings
      .map((b) => {
        const checked = !!state.bookingDone[b.id];
        return `
          <div class="booking-row ${checked ? "is-checked" : ""}">
            <input
              type="checkbox"
              class="booking-check"
              data-booking-id="${escapeHtml(b.id)}"
              ${checked ? "checked" : ""}
              aria-label="${escapeHtml(b.title)} 예약 완료 체크"
            />
            <div class="booking-main">
              <span class="booking-when">${escapeHtml(b.when)}</span>
              <p class="booking-title">${escapeHtml(b.title)}</p>
              <p class="booking-detail">${escapeHtml(b.detail)}</p>
            </div>
            <a href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer" class="booking-link">공식 ↗</a>
          </div>
        `;
      })
      .join("");

    const generalComments = getCommentsForItem("general");
    $("#generalCommentBox").innerHTML = `
      <div class="comment-list">${renderCommentItemsMarkup(generalComments)}</div>
      ${renderCommentFormMarkup("general", 0)}
    `;

    $("#photoCreditsGrid").innerHTML = DATA.photoCredits
      .map((p) => `<div><strong>${escapeHtml(p.label)}</strong> · ${escapeHtml(p.credit)}</div>`)
      .join("");
  }

  // ---------- Render: Organizer Admin Dashboard ----------
  function getFilteredAdminComments() {
    const f = state.adminFilters;
    const q = f.query.trim().toLowerCase();
    return state.comments
      .filter((c) => {
        if (f.status !== "all" && c.status !== f.status) return false;
        if (f.day !== "all" && String(c.day) !== String(f.day)) return false;
        if (f.category !== "all" && c.category !== f.category) return false;
        if (f.author !== "all" && c.author !== f.author) return false;
        if (q) {
          const hay = `${c.author} ${c.itemTitle} ${c.category} ${c.text} ${c.adminNote || ""}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  function renderAdminDashboard() {
    if (!adminUnlocked) return;
    const total = state.comments.length;
    const pending = state.comments.filter((c) => c.status === "pending").length;
    const approved = state.comments.filter((c) => c.status === "approved").length;
    const hold = state.comments.filter((c) => c.status === "hold").length;

    // Nav pending badge
    const navBadge = $("#navPendingBadge");
    if (pending > 0) {
      navBadge.textContent = pending;
      navBadge.hidden = false;
    } else {
      navBadge.hidden = true;
    }

    // KPI Grid
    const kpis = [
      { key: "all", num: total, label: "전체 의견" },
      { key: "pending", num: pending, label: "검토 대기" },
      { key: "approved", num: approved, label: "반영 완료" },
      { key: "hold", num: hold, label: "논의 필요" }
    ];
    $("#adminKpiGrid").innerHTML = kpis
      .map(
        (k) => `
      <button
        type="button"
        class="kpi-btn ${state.adminFilters.status === k.key ? "is-active" : ""}"
        data-admin-kpi="${k.key}"
      >
        <span class="kpi-num">${k.num}</span>
        <span class="kpi-label">${k.label}</span>
      </button>
    `
      )
      .join("");

    // Day distribution bars (D1~D8 + 전체)
    const buckets = [
      ...DATA.days.map((d) => ({
        dayKey: String(d.day),
        label: d.shortLabel,
        count: state.comments.filter((c) => Number(c.day) === d.day).length
      })),
      {
        dayKey: "0",
        label: "전반",
        count: state.comments.filter((c) => Number(c.day) === 0).length
      }
    ];
    const maxCount = Math.max(1, ...buckets.map((b) => b.count));

    $("#adminDayBars").innerHTML = buckets
      .map((b) => {
        const pct = b.count > 0 ? Math.max(16, Math.round((b.count / maxCount) * 100)) : 0;
        const isSelected = state.adminFilters.day === b.dayKey;
        return `
          <button
            type="button"
            class="day-bar-col ${isSelected ? "is-selected" : ""}"
            data-admin-bar-day="${b.dayKey}"
            title="${b.label} 의견 ${b.count}건"
          >
            <span class="day-bar-count">${b.count || ""}</span>
            <span class="day-bar-track">
              <span class="day-bar-fill" style="height:${pct}%"></span>
            </span>
            <span class="day-bar-label">${b.label}</span>
          </button>
        `;
      })
      .join("");

    // Populate Filter Dropdowns
    const dayFilter = $("#adminDayFilter");
    dayFilter.innerHTML = [
      `<option value="all">전체 일차</option>`,
      ...DATA.days.map((d) => `<option value="${d.day}">Day ${d.day} (${d.weekdayShort})</option>`),
      `<option value="0">여행 전반</option>`
    ].join("");
    dayFilter.value = state.adminFilters.day;

    const catFilter = $("#adminCategoryFilter");
    catFilter.innerHTML = [
      `<option value="all">전체 분류</option>`,
      ...DATA.categories.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
    ].join("");
    catFilter.value = state.adminFilters.category;

    const authorsInComments = Array.from(
      new Set([...DATA.members.map((m) => m.name), ...state.comments.map((c) => c.author)])
    );
    const authorFilter = $("#adminAuthorFilter");
    authorFilter.innerHTML = [
      `<option value="all">전체 작성자</option>`,
      ...authorsInComments.map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`)
    ].join("");
    authorFilter.value = state.adminFilters.author;

    // Clear sample button visibility
    const hasSamples = state.comments.some((c) => c.isSample);
    const clearBtn = $("#clearSampleBtn");
    clearBtn.textContent = hasSamples ? "예시 댓글 비우기" : "예시 댓글 복원";

    // Render Filtered Feed
    const filtered = getFilteredAdminComments();
    $("#adminResultTitle").textContent = `제출된 의견 (${filtered.length}건)`;

    const feed = $("#adminFeed");
    if (!filtered.length) {
      feed.innerHTML = `
        <div class="comment-empty" style="grid-column: 1 / -1; padding: 28px 16px;">
          조건에 맞는 의견이 없습니다. 필터를 초기화하거나 가족들이 남긴 의견을 기다려 보세요.
        </div>
      `;
      return;
    }

    feed.innerHTML = filtered
      .map((c) => {
        const dayBadge = Number(c.day) > 0 ? `DAY 0${c.day}` : "여행 전반";
        return `
          <article class="admin-opinion-card" data-opinion-id="${escapeHtml(c.id)}">
            <div class="admin-opinion-target">
              <span class="target-chip">${dayBadge} · ${escapeHtml(c.itemTitle)}</span>
              <button
                type="button"
                class="jump-link-btn"
                data-jump-item="${escapeHtml(c.itemId)}"
                data-jump-day="${Number(c.day)}"
              >일정 보기 ↗</button>
            </div>

            <div class="comment-item-head" style="margin-bottom:0;">
              <div class="comment-author-wrap">
                <span class="comment-author">${escapeHtml(c.author)}</span>
                <span class="cat-tag">${escapeHtml(c.category)}</span>
                ${c.isSample ? `<span class="cat-tag" style="background:#F7EFE4;color:#8A6332;">예시</span>` : ""}
              </div>
              <span class="comment-time" style="margin-top:0;">${formatDateTime(c.createdAt)}</span>
            </div>

            <p class="comment-body">${escapeHtml(c.text)}</p>

            <div class="admin-controls-row">
              <div class="status-pills" role="group" aria-label="처리 상태 변경">
                ${["pending", "approved", "hold"]
                  .map((stKey) => {
                    const st = DATA.statuses[stKey];
                    const active = c.status === stKey;
                    return `
                      <button
                        type="button"
                        class="status-pick-btn pick-${stKey} ${active ? "is-active" : ""}"
                        data-set-status="${stKey}"
                        data-comment-id="${escapeHtml(c.id)}"
                      >${st.label}</button>
                    `;
                  })
                  .join("")}
              </div>

              <button
                type="button"
                class="delete-opinion-btn"
                data-delete-comment="${escapeHtml(c.id)}"
              >삭제</button>
            </div>

            <form class="admin-note-form" data-admin-note-form data-comment-id="${escapeHtml(c.id)}">
              <input
                type="text"
                name="adminNote"
                class="field-input"
                value="${escapeHtml(c.adminNote || "")}"
                placeholder="총괄 기획자 답변 또는 검토 메모 입력..."
                aria-label="총괄 기획자 답변"
              />
              <button type="submit" class="small-save-btn">저장</button>
            </form>
          </article>
        `;
      })
      .join("");
  }

  // ---------- View Switching ----------
  function switchView(nextView) {
    // 관리자 모드가 잠겨 있으면 'admin' 뷰 전환을 차단합니다.
    if (nextView === "admin" && !adminUnlocked) {
      nextView = "itinerary";
    }
    state.view = nextView;
    $("#viewItinerary").hidden = nextView !== "itinerary";
    $("#viewEssentials").hidden = nextView !== "essentials";
    $("#viewAdmin").hidden = nextView !== "admin";
    $("#appShell").classList.toggle("is-admin-wide", nextView === "admin");

    $$(".bottom-nav-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === nextView);
    });

    if (nextView === "admin") {
      renderAdminDashboard();
    } else if (nextView === "essentials") {
      renderEssentials();
    } else {
      renderDayNav();
      renderItinerary();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpToDay(dayNum) {
    state.activeDay = Number(dayNum);
    if (state.view !== "itinerary") {
      switchView("itinerary");
    } else {
      renderDayNav();
      if (state.singleDayMode) {
        renderItinerary();
      }
    }
    requestAnimationFrame(() => {
      const el = $(`#day-${dayNum}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  function jumpToItem(itemId, dayNum) {
    if (itemId === "general" || Number(dayNum) === 0) {
      switchView("essentials");
      requestAnimationFrame(() => {
        const box = $("#generalCommentBox");
        if (box) box.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      return;
    }

    state.activeDay = Number(dayNum);
    state.openDrawers.add(itemId);
    switchView("itinerary");

    requestAnimationFrame(() => {
      const card = $(`#card-${itemId}`);
      if (card) {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.classList.remove("is-flash");
        void card.offsetWidth;
        card.classList.add("is-flash");
      }
    });
  }

  // ---------- Export & Import Helpers ----------
  function exportCsv() {
    const headers = ["일차", "일정명", "작성자", "분류", "상태", "의견 내용", "기획자 답변", "등록시각"];
    const rows = state.comments.map((c) => [
      Number(c.day) > 0 ? `DAY 0${c.day}` : "여행 전반",
      c.itemTitle,
      c.author,
      c.category,
      (DATA.statuses[c.status] || DATA.statuses.pending).label,
      c.text,
      c.adminNote || "",
      c.createdAt
    ]);
    const csvCell = (val) => `"${String(val).replace(/"/g, '""')}"`;
    const csvContent =
      "\uFEFF" + [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hawaii-2027-family-opinions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("엑셀(CSV) 파일이 저장되었습니다.");
  }

  function exportJson() {
    const payload = {
      exportedAt: new Date().toISOString(),
      trip: DATA.meta.title,
      comments: state.comments,
      bookingDone: state.bookingDone
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hawaii-2027-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("JSON 백업 파일이 저장되었습니다.");
  }

  function handleImportJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const incoming = Array.isArray(parsed) ? parsed : parsed.comments;
        if (!Array.isArray(incoming)) throw new Error("Invalid format");
        const existingIds = new Set(state.comments.map((c) => c.id));
        let added = 0;
        for (const item of incoming) {
          if (item && item.id && item.text && !existingIds.has(item.id)) {
            state.comments.push(item);
            existingIds.add(item.id);
            added++;
          }
        }
        saveComments();
        renderAll();
        showToast(`${added}건의 의견을 병합했습니다.`);
      } catch {
        showToast("올바른 JSON 백업 파일이 아닙니다.");
      }
    };
    reader.readAsText(file);
  }

  function renderAll() {
    renderMemberChips();
    renderDayNav();
    renderItinerary();
    renderEssentials();
    if (adminUnlocked) renderAdminDashboard();
  }

  // ---------- Event Delegation ----------
  function bindEvents() {
    // Bottom Navigation
    document.addEventListener("click", (e) => {
      // Admin Exit (관리자 모드 종료 → 일반 가족 화면으로)
      if (e.target.closest("#adminExitBtn")) {
        adminUnlocked = false;
        setAdminSession(false);
        if (location.hash) {
          try {
            history.replaceState(null, "", location.pathname + location.search);
          } catch {
            location.hash = "";
          }
        }
        applyAdminUi();
        renderAll();
        switchView("itinerary");
        showToast("관리자 모드를 종료했습니다. 일반 가족 화면으로 돌아왔습니다.");
        return;
      }

      const navBtn = e.target.closest("[data-view]");
      if (navBtn) {
        switchView(navBtn.dataset.view);
        return;
      }

      // Phase Jump
      const phaseBtn = e.target.closest("[data-jump-day]");
      if (phaseBtn && !phaseBtn.hasAttribute("data-jump-item")) {
        jumpToDay(phaseBtn.dataset.jumpDay);
        return;
      }

      // Member Filter
      const memberBtn = e.target.closest("[data-member]");
      if (memberBtn) {
        const name = memberBtn.dataset.member;
        state.selectedMember = state.selectedMember === name ? "전체" : name;
        renderMemberChips();
        renderItinerary();
        if (state.selectedMember !== "전체") {
          showToast(`${state.selectedMember}님 일정을 강조 표시합니다.`);
        }
        return;
      }

      // Day Pill Click
      const dayPill = e.target.closest("[data-day-pill]");
      if (dayPill) {
        jumpToDay(dayPill.dataset.dayPill);
        return;
      }

      // Single Day vs All Days Toggle
      if (e.target.closest("#toggleSingleDayBtn")) {
        state.singleDayMode = !state.singleDayMode;
        renderDayNav();
        renderItinerary();
        return;
      }

      // Comment Drawer Toggle
      const drawerBtn = e.target.closest("[data-toggle-drawer]");
      if (drawerBtn) {
        const itemId = drawerBtn.dataset.toggleDrawer;
        if (state.openDrawers.has(itemId)) {
          state.openDrawers.delete(itemId);
        } else {
          state.openDrawers.add(itemId);
        }
        renderItinerary();
        return;
      }

      // Admin KPI click
      const kpiBtn = e.target.closest("[data-admin-kpi]");
      if (kpiBtn) {
        state.adminFilters.status = kpiBtn.dataset.adminKpi;
        renderAdminDashboard();
        return;
      }

      // Admin Day Bar click
      const barBtn = e.target.closest("[data-admin-bar-day]");
      if (barBtn) {
        const dKey = barBtn.dataset.adminBarDay;
        state.adminFilters.day = state.adminFilters.day === dKey ? "all" : dKey;
        renderAdminDashboard();
        return;
      }

      // Admin Jump to Schedule Card
      const jumpBtn = e.target.closest("[data-jump-item]");
      if (jumpBtn) {
        jumpToItem(jumpBtn.dataset.jumpItem, jumpBtn.dataset.jumpDay);
        return;
      }

      // Admin Status Update
      const statusBtn = e.target.closest("[data-set-status]");
      if (statusBtn) {
        const id = statusBtn.dataset.commentId;
        const nextStatus = statusBtn.dataset.setStatus;
        const target = state.comments.find((c) => c.id === id);
        if (target) {
          target.status = nextStatus;
          saveComments();
          optionalSyncUpdate(target);
          renderAdminDashboard();
          renderItinerary();
          renderEssentials();
          showToast(`상태가 '${DATA.statuses[nextStatus].label}'(으)로 변경되었습니다.`);
        }
        return;
      }

      // Admin Delete Comment
      const delBtn = e.target.closest("[data-delete-comment]");
      if (delBtn) {
        const id = delBtn.dataset.deleteComment;
        state.comments = state.comments.filter((c) => c.id !== id);
        saveComments();
        optionalSyncDelete(id);
        renderAll();
        showToast("의견을 삭제했습니다.");
        return;
      }

      // Export CSV / JSON / Clear Samples / Reset Filters
      if (e.target.closest("#exportCsvBtn")) {
        exportCsv();
        return;
      }
      if (e.target.closest("#exportJsonBtn")) {
        exportJson();
        return;
      }
      if (e.target.closest("#clearSampleBtn")) {
        const hasSamples = state.comments.some((c) => c.isSample);
        if (hasSamples) {
          state.comments = state.comments.filter((c) => !c.isSample);
          showToast("예시 댓글을 모두 비웠습니다.");
        } else {
          const existing = new Set(state.comments.map((c) => c.id));
          DATA.sampleComments.forEach((s) => {
            if (!existing.has(s.id)) state.comments.push({ ...s });
          });
          showToast("예시 댓글을 복원했습니다.");
        }
        saveComments();
        renderAll();
        return;
      }
      if (e.target.closest("#resetFiltersBtn")) {
        state.adminFilters = {
          status: "all",
          day: "all",
          category: "all",
          author: "all",
          query: ""
        };
        $("#adminSearchInput").value = "";
        renderAdminDashboard();
        showToast("필터를 초기화했습니다.");
      }
    });

    // Change events (Author custom input toggle, Booking checkboxes, Admin filters, JSON import)
    document.addEventListener("change", (e) => {
      if (e.target.matches('select[name="authorSelect"]')) {
        const form = e.target.closest("form");
        const customWrap = $(".custom-author-wrap", form);
        const customInput = $('input[name="customAuthor"]', form);
        const isCustom = e.target.value === "__custom__";
        customWrap.hidden = !isCustom;
        customInput.required = isCustom;
        if (isCustom) customInput.focus();
        return;
      }

      if (e.target.matches("[data-booking-id]")) {
        const id = e.target.dataset.bookingId;
        state.bookingDone[id] = e.target.checked;
        saveBookings();
        renderEssentials();
        return;
      }

      if (e.target.id === "adminDayFilter") {
        state.adminFilters.day = e.target.value;
        renderAdminDashboard();
        return;
      }
      if (e.target.id === "adminCategoryFilter") {
        state.adminFilters.category = e.target.value;
        renderAdminDashboard();
        return;
      }
      if (e.target.id === "adminAuthorFilter") {
        state.adminFilters.author = e.target.value;
        renderAdminDashboard();
        return;
      }
      if (e.target.id === "importJsonInput") {
        handleImportJson(e.target.files[0]);
        e.target.value = "";
      }
    });

    // Search input
    $("#adminSearchInput").addEventListener("input", (e) => {
      state.adminFilters.query = e.target.value;
      renderAdminDashboard();
    });

    // Submit events (Family Comment Form + Admin Note Form)
    document.addEventListener("submit", (e) => {
      const commentForm = e.target.closest("[data-comment-form]");
      if (commentForm) {
        e.preventDefault();
        const itemId = commentForm.dataset.itemId;
        const dayNum = Number(commentForm.dataset.day);
        const authorSelect = $('select[name="authorSelect"]', commentForm).value;
        const customAuthor = $('input[name="customAuthor"]', commentForm).value.trim();
        const author = authorSelect === "__custom__" ? customAuthor : authorSelect;
        const category = $('select[name="category"]', commentForm).value;
        const text = $('textarea[name="text"]', commentForm).value.trim();

        if (!author || !text) {
          showToast("작성자와 의견 내용을 입력해 주세요.");
          return;
        }

        const meta = getItemMeta(itemId);
        const newComment = {
          id: "c-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
          day: dayNum,
          itemId,
          itemTitle: meta.title,
          author,
          category,
          text,
          status: "pending",
          adminNote: "",
          createdAt: new Date().toISOString(),
          isSample: false
        };

        state.comments.unshift(newComment);
        saveComments();
        saveLastAuthor(author);
        optionalSync(newComment);

        if (itemId !== "general") {
          state.openDrawers.add(itemId);
        }

        renderAll();
        showToast(`${author}님의 의견이 등록되었습니다!`);
        return;
      }

      const noteForm = e.target.closest("[data-admin-note-form]");
      if (noteForm) {
        e.preventDefault();
        const id = noteForm.dataset.commentId;
        const note = $('input[name="adminNote"]', noteForm).value.trim();
        const target = state.comments.find((c) => c.id === id);
        if (target) {
          target.adminNote = note;
          saveComments();
          optionalSyncUpdate(target);
          renderItinerary();
          renderEssentials();
          showToast("총괄 기획자 답변을 저장했습니다.");
        }
      }
    });

    // 관리자 전용 URL 해시가 바뀌면(같은 탭에서 주소를 붙여넣는 등) 잠금 상태를 다시 판정합니다.
    window.addEventListener("hashchange", () => {
      resolveAdminAccess().then((res) => {
        if (res.fromHash && res.unlocked) {
          renderAll();
          switchView("admin");
        } else if (!adminUnlocked && state.view === "admin") {
          renderAll();
          switchView("itinerary");
        }
      });
    });

    // Scroll spy for sticky day pills when browsing all days
    let scrollTick = false;
    window.addEventListener(
      "scroll",
      () => {
        if (state.view !== "itinerary" || state.singleDayMode || scrollTick) return;
        scrollTick = true;
        requestAnimationFrame(() => {
          scrollTick = false;
          const sections = $$("[data-day-section]");
          let current = state.activeDay;
          for (const sec of sections) {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= 150) {
              current = Number(sec.dataset.daySection);
            }
          }
          if (current !== state.activeDay) {
            state.activeDay = current;
            $$(".day-pill").forEach((pill) => {
              const active = Number(pill.dataset.dayPill) === current;
              pill.classList.toggle("is-active", active);
              if (active) {
                pill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
              }
            });
          }
        });
      },
      { passive: true }
    );
  }

  // ---------- Init ----------
  function init() {
    loadState();
    renderDday();
    renderPhases();
    bindEvents();
    resolveAdminAccess().then((access) => {
      renderAll();
      if (access.fromHash && access.unlocked) {
        switchView("admin");
      }
      // SYNC_ENDPOINT가 설정돼 있으면 앱 시작 직후 서버의 최신 의견으로 갱신 (실패 시 localStorage 유지)
      syncFromRemote();
    });
  }

  init();
})();
