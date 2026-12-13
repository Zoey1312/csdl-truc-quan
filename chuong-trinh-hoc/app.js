// Bộ điều khiển chính của Chương trình học CSDL Trực quan & Đồng bộ
(function () {
  const STORAGE_KEY = 'csdl_vnu_uet_progress_v1';

  const defaultState = () => ({
    completedModules: [],   // [1, 2, ...]
    doneLabs: [],           // ['lab1-q1', ...]
    quizAnswers: {},        // { 'm1-q0': selectedIdx }
    schedule: 'standard'
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  let state = loadState();
  let currentView = 'dashboard'; // dashboard | module | cheatsheet | sourcemap | exam
  let currentModuleId = 1;
  let currentTab = 'theory';     // theory | sim | lab | quiz

  const $ = (sel) => document.querySelector(sel);
  const mainEl = $('#mainContent');
  const navEl = $('#moduleNav');
  const breadcrumbEl = $('#breadcrumb');
  const toastEl = $('#toast');

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Tính tổng tiến độ & điểm Quiz
  function computeStats() {
    const totalMods = window.DB_MODULES.length;
    const doneMods = state.completedModules.length;
    const allQuizzes = window.DB_MODULES.flatMap(m => m.quiz.map((q, i) => ({ key: `m${m.id}-q${i}`, ans: q.ans })));
    let correctQ = 0, answeredQ = 0;
    allQuizzes.forEach(q => {
      if (state.quizAnswers[q.key] !== undefined) {
        answeredQ++;
        if (state.quizAnswers[q.key] === q.ans) correctQ++;
      }
    });
    const totalLabs = window.DB_MODULES.reduce((a, m) => a + m.labs.length, 0);
    const doneLabs = state.doneLabs.length;
    // Tiến độ tổng hợp = 60% chặng hoàn thành + 20% lab + 20% quiz đúng
    const pct = Math.round(
      (doneMods / totalMods) * 60 +
      (doneLabs / Math.max(1, totalLabs)) * 20 +
      (correctQ / Math.max(1, allQuizzes.length)) * 20
    );
    return { totalMods, doneMods, totalQ: allQuizzes.length, correctQ, answeredQ, totalLabs, doneLabs, pct };
  }

  function renderSidebar() {
    const st = computeStats();
    $('#overallPct').textContent = st.pct + '%';
    $('#overallBar').style.width = st.pct + '%';
    $('#completedSummary').textContent = `${st.doneMods}/${st.totalMods} chặng`;
    $('#xpSummary').textContent = `${st.correctQ}/${st.totalQ} câu Quiz`;

    document.querySelectorAll('.quick-nav-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.view === currentView);
    });

    let html = '';
    let lastPhase = null;
    window.DB_MODULES.forEach(m => {
      if (m.phase !== lastPhase) {
        html += `<div class="phase-label">${m.phaseName}</div>`;
        lastPhase = m.phase;
      }
      const isDone = state.completedModules.includes(m.id);
      const isActive = currentView === 'module' && currentModuleId === m.id;
      const labCount = m.sources.filter(s => s.type === 'lab').length;
      html += `
        <button class="mod-nav-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}" data-mod="${m.id}">
          <span class="mod-num">${isDone ? '✓' : m.id}</span>
          <span class="mod-nav-text">
            <span class="mod-nav-title">${m.shortTitle}</span>
            <span class="mod-nav-tags">${m.duration}${labCount ? ` · ${labCount} Lab` : ' · Lý thuyết'}</span>
          </span>
        </button>
      `;
    });
    navEl.innerHTML = html;
    navEl.querySelectorAll('[data-mod]').forEach(btn => {
      btn.addEventListener('click', () => {
        openModule(Number(btn.dataset.mod), 'theory');
        $('#sidebar').classList.remove('open');
      });
    });
  }

  function attachCopyButtons(root) {
    root.querySelectorAll('.code-block').forEach(block => {
      if (block.querySelector('.code-copy-btn')) return;
      const pre = block.querySelector('pre');
      if (!pre) return;
      const btn = document.createElement('button');
      btn.className = 'code-copy-btn';
      btn.textContent = 'Sao chép';
      btn.addEventListener('click', () => {
        const text = pre.innerText;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(text).then(() => showToast('Đã sao chép lệnh SQL!'));
        } else {
          showToast('Đã chọn đoạn mã!');
        }
      });
      block.appendChild(btn);
    });
  }

  // ============ VIEW 1: DASHBOARD ============
  function renderDashboard() {
    breadcrumbEl.textContent = 'Tổng quan & Lộ trình học tập';
    const st = computeStats();
    const sch = window.DB_SCHEDULES[state.schedule] || window.DB_SCHEDULES.standard;
    const nextMod = window.DB_MODULES.find(m => !state.completedModules.includes(m.id)) || window.DB_MODULES[0];

    mainEl.innerHTML = `<div class="container">
      <section class="hero-banner">
        <div class="hero-badge">🎓 Chương trình học đồng bộ 100% từ thư mục db/ (VNU-UET)</div>
        <h1>Cơ sở dữ liệu — Trực quan, Liền mạch &amp; Thực chiến MySQL</h1>
        <p>Tổng hợp toàn bộ <strong>7 bộ slide lý thuyết</strong> và <strong>9 bài thực hành LAB01–LAB09</strong> thành một lộ trình 8 chặng liền mạch: học lý thuyết trực quan ➔ tương tác mô phỏng trực tiếp ➔ giải bài tập Lab đồng bộ ➔ kiểm tra nhanh có giải thích.</p>
        <div class="hero-stats">
          <div class="hero-stat"><div class="hero-stat-num">8 Chặng</div><div class="hero-stat-lbl">Từ ER đến SQL &amp; Thiết kế</div></div>
          <div class="hero-stat"><div class="hero-stat-num">16 PDF</div><div class="hero-stat-lbl">7 Slide + 9 Lab đồng bộ</div></div>
          <div class="hero-stat"><div class="hero-stat-num">8 Phòng Lab Ảo</div><div class="hero-stat-lbl">Mô phỏng tương tác trực tiếp</div></div>
          <div class="hero-stat"><div class="hero-stat-num">${st.pct}%</div><div class="hero-stat-lbl">Tiến độ của bạn</div></div>
        </div>
        <div class="hero-actions">
          <button class="btn-primary" id="heroStartBtn">▶ ${st.doneMods === 0 ? 'Bắt đầu ngay: Chặng 1' : `Học tiếp: Chặng ${nextMod.id}`}</button>
          <button class="btn-secondary" id="heroCheatBtn">⚡ Mở Sổ tay tra cứu</button>
          <button class="btn-secondary" id="heroMapBtn">📚 Xem bản đồ 16 file PDF</button>
        </div>
      </section>

      <section class="pipeline-card">
        <div class="section-head" style="margin:0;">
          <div>
            <h2>Mạch kiến thức xuyên suốt 4 Giai đoạn</h2>
            <div class="section-sub">Lý thuyết và Thực hành MySQL được đan xen đúng nhịp, không bị đứt quãng giữa thiết kế và gõ SQL.</div>
          </div>
        </div>
        <div class="pipeline-flow">
          <div class="phase-box p1">
            <span class="phase-box-tag">Giai đoạn 1</span>
            <h3>Khởi động &amp; Mô hình ER</h3>
            <p>Chặng 1–3 · Hiểu DBMS, cài MySQL (LAB 01) và thành thạo vẽ sơ đồ Chen &amp; Chân chim.</p>
          </div>
          <div class="phase-box p2">
            <span class="phase-box-tag">Giai đoạn 2</span>
            <h3>Mô hình Quan hệ &amp; Ánh xạ</h3>
            <p>Chặng 4–5 · Khóa, 5 ràng buộc, tạo bảng (LAB 02), 7 bước ER→QH &amp; EER 8A–8D.</p>
          </div>
          <div class="phase-box p3">
            <span class="phase-box-tag">Giai đoạn 3</span>
            <h3>Đại số QH &amp; SQL thực chiến</h3>
            <p>Chặng 6–7 · Đối chiếu σ π ρ ⋈ 𝒥 với trọn bộ LAB 03–09 trên <code>classicmodels</code>.</p>
          </div>
          <div class="phase-box p4">
            <span class="phase-box-tag">Giai đoạn 4</span>
            <h3>Thiết kế chuẩn &amp; Tổng ôn</h3>
            <p>Chặng 8 · 4 nguyên tắc NT1–NT4, loại dị thường cập nhật, bộ giả &amp; ôn tập tổng hợp.</p>
          </div>
        </div>
      </section>

      <section class="card">
        <div class="section-head" style="margin:0 0 10px;">
          <div>
            <h2>Chọn nhịp độ học tập phù hợp với bạn</h2>
            <div class="section-sub">${sch.desc}</div>
          </div>
          <div class="pill-tabs">
            <button class="pill-tab ${state.schedule === 'standard' ? 'active' : ''}" data-sch="standard">📅 4 tuần (Tiêu chuẩn)</button>
            <button class="pill-tab ${state.schedule === 'sprint' ? 'active' : ''}" data-sch="sprint">🚀 7 ngày (Ôn thi)</button>
            <button class="pill-tab ${state.schedule === 'deep' ? 'active' : ''}" data-sch="deep">🔬 8 tuần (Chuyên sâu)</button>
          </div>
        </div>
        <div class="schedule-grid">
          ${sch.items.map(it => `
            <div class="schedule-item">
              <h4>${it.title}</h4>
              <div class="sch-meta">${it.meta}</div>
              <p>${it.desc}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <div class="section-head">
        <div>
          <h2>Lộ trình chi tiết 8 Chặng học</h2>
          <div class="section-sub">Nhấp vào bất kỳ chặng nào để mở Lý thuyết trực quan, Mô phỏng tương tác, Bài tập Lab &amp; Quiz.</div>
        </div>
      </div>
      <div class="roadmap-grid">
        ${window.DB_MODULES.map(m => {
          const done = state.completedModules.includes(m.id);
          const qDone = m.quiz.filter((q, i) => state.quizAnswers[`m${m.id}-q${i}`] === q.ans).length;
          return `
            <article class="mod-card ${done ? 'completed' : ''}" data-open-mod="${m.id}">
              <div class="mod-card-top">
                <span class="mod-badge">Chặng ${m.id} · ${m.duration}</span>
                <span class="mod-status ${done ? 'done' : ''}">${done ? '✅ Hoàn thành' : `Quiz ${qDone}/${m.quiz.length}`}</span>
              </div>
              <h3>${m.shortTitle}</h3>
              <p>${m.summary}</p>
              <div class="tag-row">
                ${m.sources.map(s => `<span class="chip ${s.type}">${s.type === 'theory' ? '📘' : '💻'} ${s.label.split(':')[0]}</span>`).join('')}
                <span class="chip sim">🧪 Mô phỏng</span>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </div>`;

    $('#heroStartBtn').addEventListener('click', () => openModule(nextMod.id, 'theory'));
    $('#heroCheatBtn').addEventListener('click', () => switchView('cheatsheet'));
    $('#heroMapBtn').addEventListener('click', () => switchView('sourcemap'));
    mainEl.querySelectorAll('[data-sch]').forEach(b => b.addEventListener('click', () => {
      state.schedule = b.dataset.sch;
      saveState();
      renderDashboard();
    }));
    mainEl.querySelectorAll('[data-open-mod]').forEach(c => c.addEventListener('click', () => {
      openModule(Number(c.dataset.openMod), 'theory');
    }));
  }

  // ============ VIEW 2: MODULE 4-TAB VIEW ============
  function renderModule() {
    const m = window.DB_MODULES.find(x => x.id === currentModuleId);
    if (!m) return;
    breadcrumbEl.textContent = `Chặng ${m.id}/8 · ${m.shortTitle}`;
    const isDone = state.completedModules.includes(m.id);
    const doneLabCount = m.labs.filter(l => state.doneLabs.includes(l.id)).length;
    const correctQ = m.quiz.filter((q, i) => state.quizAnswers[`m${m.id}-q${i}`] === q.ans).length;

    mainEl.innerHTML = `<div class="container">
      <section class="module-hero">
        <div class="module-hero-top">
          <div>
            <span class="mod-badge">${m.phaseName} · ⏱️ ${m.duration}</span>
            <h1>${m.title}</h1>
            <p class="module-hero-desc">${m.summary}</p>
          </div>
          <button class="complete-toggle ${isDone ? 'done' : ''}" id="toggleDoneBtn">
            ${isDone ? '✅ Đã hoàn thành chặng' : '○ Đánh dấu hoàn thành'}
          </button>
        </div>
        <div class="module-meta-bar">
          <span style="font-size:12px;font-weight:700;color:var(--text-light);">Tài liệu gốc:</span>
          ${m.sources.map(s => `<a class="pdf-link-pill" href="${encodeURI(s.path)}" target="_blank" rel="noopener">${s.type === 'theory' ? '📘' : '💻'} ${s.label} ↗</a>`).join('')}
        </div>
      </section>

      <div class="module-tabs" role="tablist">
        <button class="tab-btn ${currentTab === 'theory' ? 'active' : ''}" data-tab="theory">📖 1. Lý thuyết trực quan</button>
        <button class="tab-btn ${currentTab === 'sim' ? 'active' : ''}" data-tab="sim">🧪 2. Tương tác mô phỏng</button>
        <button class="tab-btn ${currentTab === 'lab' ? 'active' : ''}" data-tab="lab">💻 3. Thực hành Lab (${doneLabCount}/${m.labs.length})</button>
        <button class="tab-btn ${currentTab === 'quiz' ? 'active' : ''}" data-tab="quiz">✅ 4. Kiểm tra nhanh (${correctQ}/${m.quiz.length})</button>
      </div>

      <div id="tabBody"></div>

      <div class="mod-footer-nav">
        <button class="btn-outline" id="prevModBtn" ${m.id === 1 ? 'disabled' : ''}>← Chặng trước</button>
        <button class="btn-outline" id="backDashBtn">🗺️ Về Tổng quan</button>
        <button class="btn-teal" id="nextModBtn">${m.id < 8 ? `Sang Chặng ${m.id + 1} →` : '🎯 Làm Ôn tập tổng hợp →'}</button>
      </div>
    </div>`;

    const tabBody = $('#tabBody');
    if (currentTab === 'theory') {
      tabBody.innerHTML = m.theoryHtml;
      attachCopyButtons(tabBody);
    } else if (currentTab === 'sim') {
      tabBody.innerHTML = `
        <div class="sim-shell">
          <div class="sim-header">
            <div>
              <h3>🧪 ${m.simTitle}</h3>
              <p>${m.simDesc}</p>
            </div>
          </div>
          <div class="sim-body" id="simMount"></div>
        </div>
      `;
      window.DB_SIMULATORS.mount(m.id, $('#simMount'));
    } else if (currentTab === 'lab') {
      tabBody.innerHTML = `
        <div class="callout" style="margin-top:0;">
          <strong>Hướng dẫn tự thực hành hiệu quả:</strong> Đọc đề bài → tự phác thảo câu trả lời hoặc gõ thử vào MySQL → mở <em>Gợi ý tư duy</em> nếu bí → đối chiếu <em>Đáp án mẫu</em> và tick hoàn thành!
        </div>
        ${m.labs.map(lab => {
          const checked = state.doneLabs.includes(lab.id);
          return `
            <article class="lab-card">
              <div class="lab-card-head">
                <div>
                  <span class="lab-source-tag">${lab.source}</span>
                  <h3 class="lab-title">${lab.title}</h3>
                  <p class="lab-en">${lab.en}</p>
                </div>
                <label class="lab-check">
                  <input type="checkbox" data-lab-chk="${lab.id}" ${checked ? 'checked' : ''} />
                  Đã làm xong
                </label>
              </div>
              <div class="lab-actions">
                <button class="btn-outline" data-toggle-hint="${lab.id}">💡 Xem gợi ý tư duy</button>
                <button class="btn-teal" data-toggle-sol="${lab.id}">🔑 Xem đáp án &amp; SQL mẫu</button>
              </div>
              <div class="lab-reveal hint" id="hint-${lab.id}"><strong>Gợi ý:</strong> ${lab.hint}</div>
              <div class="lab-reveal solution" id="sol-${lab.id}">
                <div class="code-block" style="margin-top:0;"><pre>${escapeHtml(lab.solution)}</pre></div>
                <div style="font-size:13px;color:var(--text-muted);margin-top:6px;">📌 <strong>Ghi chú:</strong> ${lab.note}</div>
              </div>
            </article>
          `;
        }).join('')}
      `;
      attachCopyButtons(tabBody);
      tabBody.querySelectorAll('[data-toggle-hint]').forEach(b => b.addEventListener('click', () => {
        $('#hint-' + b.dataset.toggleHint).classList.toggle('open');
      }));
      tabBody.querySelectorAll('[data-toggle-sol]').forEach(b => b.addEventListener('click', () => {
        $('#sol-' + b.dataset.toggleSol).classList.toggle('open');
      }));
      tabBody.querySelectorAll('[data-lab-chk]').forEach(chk => chk.addEventListener('change', () => {
        const id = chk.dataset.labChk;
        if (chk.checked && !state.doneLabs.includes(id)) state.doneLabs.push(id);
        if (!chk.checked) state.doneLabs = state.doneLabs.filter(x => x !== id);
        saveState();
        renderSidebar();
        renderModule();
        showToast(chk.checked ? 'Đã đánh dấu hoàn thành bài Lab!' : 'Đã bỏ đánh dấu bài Lab.');
      }));
    } else if (currentTab === 'quiz') {
      tabBody.innerHTML = renderQuizList(m.quiz.map((q, i) => ({ ...q, key: `m${m.id}-q${i}`, modId: m.id })), m.id);
      bindQuizEvents(tabBody, () => { renderSidebar(); renderModule(); });
    }

    // Bind controls
    $('#toggleDoneBtn').addEventListener('click', () => {
      if (state.completedModules.includes(m.id)) {
        state.completedModules = state.completedModules.filter(x => x !== m.id);
        showToast(`Đã bỏ hoàn thành Chặng ${m.id}`);
      } else {
        state.completedModules.push(m.id);
        showToast(`Tuyệt vời! Bạn đã hoàn thành Chặng ${m.id} 🎉`);
      }
      saveState();
      renderSidebar();
      renderModule();
    });

    mainEl.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
      currentTab = b.dataset.tab;
      renderModule();
      mainEl.scrollTop = 0;
    }));
    $('#prevModBtn').addEventListener('click', () => { if (m.id > 1) openModule(m.id - 1, 'theory'); });
    $('#backDashBtn').addEventListener('click', () => switchView('dashboard'));
    $('#nextModBtn').addEventListener('click', () => {
      if (m.id < 8) openModule(m.id + 1, 'theory');
      else switchView('exam');
    });
  }

  function renderQuizList(items, resetModId) {
    const answered = items.filter(it => state.quizAnswers[it.key] !== undefined).length;
    const correct = items.filter(it => state.quizAnswers[it.key] === it.ans).length;
    return `
      <div class="quiz-score-banner">
        <div>
          <strong style="font-size:16px;">Kết quả hiện tại: ${correct} / ${items.length} câu đúng</strong>
          <div style="font-size:12.5px;color:#bae6fd;">Đã trả lời ${answered}/${items.length} câu — chọn đáp án để xem giải thích ngay lập tức.</div>
        </div>
        <button class="btn-secondary" id="resetQuizBtn" data-rmod="${resetModId || 'all'}">↺ Làm lại bộ câu hỏi này</button>
      </div>
      ${items.map((q, idx) => {
        const chosen = state.quizAnswers[q.key];
        const isAnswered = chosen !== undefined;
        return `
          <div class="quiz-card">
            <div class="quiz-q">Câu ${idx + 1}${q.modLabel ? ` <span class="chip">${q.modLabel}</span>` : ''}: ${q.q}</div>
            <div class="quiz-opts">
              ${q.opts.map((opt, oi) => {
                let cls = '';
                if (isAnswered) {
                  if (oi === q.ans) cls = 'correct';
                  else if (oi === chosen) cls = 'wrong';
                }
                return `<button class="quiz-opt ${cls}" data-qkey="${q.key}" data-oi="${oi}" ${isAnswered ? 'disabled' : ''}>
                  <strong>${String.fromCharCode(65 + oi)}.</strong> <span>${opt}</span>
                </button>`;
              }).join('')}
            </div>
            <div class="quiz-explain ${isAnswered ? 'open' : ''}">
              <strong>${chosen === q.ans ? '✅ Chính xác!' : '❌ Chưa đúng.'}</strong> ${q.explain}
            </div>
          </div>
        `;
      }).join('')}
    `;
  }

  function bindQuizEvents(root, onUpdate) {
    root.querySelectorAll('[data-qkey]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.quizAnswers[btn.dataset.qkey] = Number(btn.dataset.oi);
        saveState();
        onUpdate();
      });
    });
    const resetBtn = root.querySelector('#resetQuizBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        const target = resetBtn.dataset.rmod;
        if (target === 'all') state.quizAnswers = {};
        else {
          Object.keys(state.quizAnswers).forEach(k => {
            if (k.startsWith(`m${target}-`)) delete state.quizAnswers[k];
          });
        }
        saveState();
        showToast('Đã đặt lại câu hỏi — mời bạn làm lại!');
        onUpdate();
      });
    }
  }

  // ============ VIEW 3: CHEAT SHEET ============
  function renderCheatsheet() {
    breadcrumbEl.textContent = 'Sổ tay tra cứu nhanh (Cheat Sheet toàn khóa)';
    mainEl.innerHTML = `<div class="container">
      <div class="card">
        <h3>⚡ 1. Bảng đối chiếu Đại số Quan hệ ↔ SQL (Slide 4 trang 36)</h3>
        <div class="data-table-wrap"><table class="data-table">
          <thead><tr><th>Đại số quan hệ</th><th>SQL tương ứng</th><th>Ghi chú nhanh</th></tr></thead>
          <tbody>
            <tr><td><code>σ&lt;cond&gt;(R)</code></td><td><code>SELECT * FROM R WHERE cond</code></td><td>Lọc theo hàng</td></tr>
            <tr><td><code>π&lt;A,B&gt;(R)</code></td><td><code>SELECT DISTINCT A, B FROM R</code></td><td>Chọn theo cột</td></tr>
            <tr><td><code>ρ S(R)</code></td><td><code>R AS S</code> hoặc <code>ALTER TABLE R RENAME TO S</code></td><td>Đổi tên bảng/cột</td></tr>
            <tr><td><code>R ∪ S, R ∩ S, R − S</code></td><td><code>UNION · INTERSECT · EXCEPT</code></td><td>Phải tương thích đồng nhất</td></tr>
            <tr><td><code>R × S</code></td><td><code>SELECT * FROM R, S</code></td><td>Tích Đề-các (n<sub>R</sub> × n<sub>S</sub> bộ)</td></tr>
            <tr><td><code>R ⋈&lt;cond&gt; S · R * S</code></td><td><code>INNER JOIN ... ON cond · NATURAL JOIN</code></td><td>Nối tự nhiên bỏ cột trùng tên</td></tr>
            <tr><td><code>⟕ · ⟖ · ⟗</code></td><td><code>LEFT JOIN · RIGHT JOIN · FULL JOIN</code></td><td>MySQL mô phỏng FULL = LEFT UNION RIGHT</td></tr>
            <tr><td><code>&lt;A&gt; 𝒥 &lt;f(B)&gt;(R)</code></td><td><code>SELECT A, f(B) FROM R GROUP BY A</code></td><td><code>HAVING</code> lọc nhóm sau <code>GROUP BY</code></td></tr>
          </tbody>
        </table></div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>🧭 2. Tóm tắt 7 Bước ER → Quan hệ</h3>
          <ol style="margin:6px 0 0 18px;padding:0;font-size:13.5px;line-height:1.8;">
            <li><strong>Thực thể mạnh:</strong> 1 bảng/thực thể; tách thuộc tính phức hợp; giữ đa trị cho B6.</li>
            <li><strong>Thực thể yếu:</strong> PK = PK thực thể chủ + khóa bộ phận; PK chủ là FK.</li>
            <li><strong>Liên kết 1:1:</strong> Đặt FK ở <strong>phía tham gia toàn bộ</strong> + thuộc tính liên kết.</li>
            <li><strong>Liên kết 1:N:</strong> Đặt FK ở <strong>phía N</strong> (kể cả liên kết đệ quy).</li>
            <li><strong>Liên kết M:N:</strong> Tạo bảng mới, PK = tổ hợp 2 PK.</li>
            <li><strong>Thuộc tính đa trị:</strong> Tách bảng mới <code>R_A(<u>K, A</u>)</code>, xóa A khỏi R.</li>
            <li><strong>Liên kết bậc n ≥ 3:</strong> Tạo bảng mới chứa n FK; PK bỏ bớt phía có lực lượng = 1.</li>
          </ol>
        </div>

        <div class="card">
          <h3>🔀 3. Ma trận EER 8A–8D &amp; 4 Nguyên tắc NT1–NT4</h3>
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Loại EER</th><th>Rời rạc (d)</th><th>Chồng lấn (o)</th></tr></thead>
            <tbody>
              <tr><td><strong>Đầy đủ</strong></td><td>8A, 8B, 8C, 8D</td><td>8A, 8D (8B lặp DL)</td></tr>
              <tr><td><strong>Không đầy đủ</strong></td><td>8A, 8C, 8D</td><td>Chỉ 8A hoặc 8D</td></tr>
            </tbody>
          </table></div>
          <ul style="margin:10px 0 0 18px;padding:0;font-size:13px;line-height:1.7;">
            <li><strong>NT1:</strong> Ngữ nghĩa rõ — 1 bảng chỉ diễn tả 1 thực thể/liên kết.</li>
            <li><strong>NT2:</strong> Không dư thừa, tránh dị thường Chèn / Xóa / Sửa.</li>
            <li><strong>NT3:</strong> Tránh cột thường xuyên <code>NULL</code>.</li>
            <li><strong>NT4:</strong> Nối bằng trên PK/FK để tránh sinh bộ giả (Spurious Tuples).</li>
          </ul>
        </div>
      </div>

      <div class="card">
        <h3>📝 4. Thứ tự viết &amp; Thứ tự thực thi của câu lệnh SELECT (MySQL)</h3>
        <div class="grid-2">
          <div class="mini-card accent-navy">
            <div class="mc-title">Thứ tự VIẾT (Cú pháp)</div>
            <p class="mc-body"><code>SELECT</code> → <code>FROM / JOIN</code> → <code>WHERE</code> → <code>GROUP BY</code> → <code>HAVING</code> → <code>ORDER BY</code> → <code>LIMIT</code></p>
          </div>
          <div class="mini-card accent-teal">
            <div class="mc-title">Thứ tự THỰC THI LOGIC</div>
            <p class="mc-body"><code>FROM / JOIN</code> → <code>WHERE</code> → <code>GROUP BY</code> → <code>HAVING</code> → <code>SELECT</code> → <code>ORDER BY</code> → <code>LIMIT</code></p>
          </div>
        </div>
      </div>
    </div>`;
  }

  // ============ VIEW 4: SOURCE PDF MAP ============
  function renderSourcemap() {
    breadcrumbEl.textContent = 'Bản đồ đồng bộ 16 tài liệu PDF trong thư mục db/';
    mainEl.innerHTML = `<div class="container">
      <div class="card">
        <h3>📚 Đối chiếu đầy đủ 16 file gốc trong <code>c:\Users\Laptopkhanhtran.vn\Downloads\db</code></h3>
        <p>Mọi slide lý thuyết và bài Lab đều được tích hợp không sót một mục nào. Bạn có thể bấm tên file để mở trực tiếp PDF gốc hoặc bấm nút Chặng để nhảy tới bài học tương ứng.</p>
        <div class="data-table-wrap"><table class="data-table">
          <thead><tr><th>Tệp PDF gốc</th><th>Phân loại</th><th>Trang</th><th>Chặng học đồng bộ</th><th>Nội dung trọng tâm</th></tr></thead>
          <tbody>
            ${window.DB_SOURCE_MAP.map(s => {
              const mods = [s.moduleId, ...(s.extraModules || [])];
              return `<tr>
                <td><a href="${encodeURI('../' + s.file)}" target="_blank" rel="noopener" style="color:var(--teal);font-weight:600;text-decoration:none;">📄 ${s.file} ↗</a></td>
                <td><span class="chip ${s.type === 'Lý thuyết' ? 'theory' : 'lab'}">${s.type}</span></td>
                <td>${s.pages}</td>
                <td>${mods.map(id => `<button class="btn-outline" style="padding:3px 9px;font-size:11.5px;margin:2px;" data-jump="${id}">Chặng ${id}</button>`).join('')}</td>
                <td style="font-size:12.5px;">${s.topics}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table></div>
      </div>
    </div>`;
    mainEl.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => openModule(Number(b.dataset.jump), 'theory')));
  }

  // ============ VIEW 5: EXAM / FULL REVIEW ============
  function renderExam() {
    breadcrumbEl.textContent = 'Phòng ôn tập tổng hợp (32 câu hỏi toàn khóa)';
    const allItems = window.DB_MODULES.flatMap(m => m.quiz.map((q, i) => ({
      ...q, key: `m${m.id}-q${i}`, modLabel: `Chặng ${m.id}`
    })));
    mainEl.innerHTML = `<div class="container">${renderQuizList(allItems, 'all')}</div>`;
    bindQuizEvents(mainEl, () => { renderSidebar(); renderExam(); });
  }

  function openModule(id, tab = 'theory') {
    currentView = 'module';
    currentModuleId = id;
    currentTab = tab;
    renderSidebar();
    renderModule();
    mainEl.scrollTop = 0;
  }

  function switchView(view) {
    currentView = view;
    renderSidebar();
    if (view === 'dashboard') renderDashboard();
    else if (view === 'cheatsheet') renderCheatsheet();
    else if (view === 'sourcemap') renderSourcemap();
    else if (view === 'exam') renderExam();
    mainEl.scrollTop = 0;
  }

  // Global search across modules, tags, labs, PDFs
  const searchInput = $('#globalSearch');
  const searchRes = $('#searchResults');

  function runSearch(q) {
    const term = q.trim().toLowerCase();
    if (!term) { searchRes.classList.remove('open'); return; }
    const hits = [];
    window.DB_MODULES.forEach(m => {
      const hay = (m.title + ' ' + m.summary + ' ' + m.tags.join(' ') + ' ' + m.theoryHtml.replace(/<[^>]+>/g, ' ')).toLowerCase();
      if (hay.includes(term)) {
        hits.push({ title: `Chặng ${m.id}: ${m.shortTitle}`, sub: m.tags.join(' · '), action: () => openModule(m.id, 'theory') });
      }
      m.labs.forEach(l => {
        if ((l.title + ' ' + l.source + ' ' + l.en + ' ' + l.solution).toLowerCase().includes(term)) {
          hits.push({ title: `💻 ${l.source}: ${l.title}`, sub: `Thuộc Chặng ${m.id}`, action: () => openModule(m.id, 'lab') });
        }
      });
    });

    if (hits.length === 0) {
      searchRes.innerHTML = `<div class="search-hit"><div class="search-hit-title">Không tìm thấy "${escapeHtml(q)}"</div><div class="search-hit-sub">Thử từ khóa khác: ER, chân chim, khóa ngoài, JOIN, GROUP BY, LAB 07...</div></div>`;
    } else {
      searchRes.innerHTML = hits.slice(0, 8).map((h, i) => `
        <div class="search-hit" data-hit="${i}">
          <div class="search-hit-title">${h.title}</div>
          <div class="search-hit-sub">${h.sub}</div>
        </div>
      `).join('');
      searchRes.querySelectorAll('[data-hit]').forEach(el => {
        el.addEventListener('click', () => {
          hits[Number(el.dataset.hit)].action();
          searchRes.classList.remove('open');
          searchInput.value = '';
        });
      });
    }
    searchRes.classList.add('open');
  }

  searchInput.addEventListener('input', e => runSearch(e.target.value));
  document.addEventListener('click', e => {
    if (!e.target.closest('.search-wrap')) searchRes.classList.remove('open');
  });

  // Top/Sidebar buttons
  $('#navDashboard').addEventListener('click', () => { switchView('dashboard'); $('#sidebar').classList.remove('open'); });
  $('#navCheatsheet').addEventListener('click', () => { switchView('cheatsheet'); $('#sidebar').classList.remove('open'); });
  $('#navSourcemap').addEventListener('click', () => { switchView('sourcemap'); $('#sidebar').classList.remove('open'); });
  $('#openExamBtn').addEventListener('click', () => switchView('exam'));
  $('#openSidebarBtn').addEventListener('click', () => $('#sidebar').classList.add('open'));
  $('#closeSidebarBtn').addEventListener('click', () => $('#sidebar').classList.remove('open'));
  $('#resetProgressBtn').addEventListener('click', () => {
    if (confirm('Đặt lại toàn bộ tiến độ học tập và kết quả Quiz?')) {
      state = defaultState();
      saveState();
      renderSidebar();
      switchView('dashboard');
      showToast('Đã đặt lại toàn bộ tiến độ.');
    }
  });

  // Init
  switchView('dashboard');
})();
