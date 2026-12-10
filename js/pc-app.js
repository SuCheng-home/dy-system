(function () {
  const esc = DY.escape;
  const WEEKDAYS = ['周一', '周二', '周三', '周四', '周五'];
  const todayIdx = Math.min(Math.max(new Date().getDay() - 1, 0), 4);

  let activeShortcutCat = 'all';
  const manualFilter = {
    role: 'all',
    format: 'all',
    keyword: '',
  };
  let activeManualId = null;
  let activeOutlineIdx = 0;
  let activeChapterIdx = 0;
  let isVideoPlaying = false;
  let toastTimer = null;

  const CAT_LABEL_MAP = Object.fromEntries(
    (DY.SHORTCUT_CATEGORIES || []).map(c => [c.key, c.label])
  );
  const ROLE_LABEL_MAP = Object.fromEntries(
    (DY.MANUAL_ROLES || []).map(r => [r.key, r.label])
  );
  const MODULE_LABEL_MAP = Object.fromEntries(
    (DY.MANUAL_MODULES || []).map(m => [m.key, m.label])
  );

  function routeParts() {
    const hash = location.hash.replace(/^#\/?/, '') || 'home';
    return hash.split(/[/?]/).filter(Boolean);
  }

  function primaryKey(parts) {
    const key = parts[0] || 'home';
    if (key === 'manuals') return 'manuals';
    return DY.PC_NAV.some(n => n.key === key) ? key : 'home';
  }

  function defaultPath(key) {
    return DY.PC_NAV.find(n => n.key === key)?.path || '#/home';
  }

  function activePathFor(parts) {
    const key = primaryKey(parts);
    if (key === 'home') return '#/home';
    if (parts.length === 1) return defaultPath(key);
    return '#/' + parts.join('/');
  }

  function pageMeta(sidebar, path) {
    for (const item of sidebar || []) {
      if (item.children) {
        const child = item.children.find(c => c.path === path);
        if (child) return { ...child, parent: item.label };
      } else if (item.path === path) {
        return item;
      }
    }
    return { label: '栏目' };
  }

  function navIcon(key) {
    const svg = DY.ICONS[key] || DY.ICONS.notice;
    return `<span class="dy-side-ico" aria-hidden="true">${svg}</span>`;
  }

  function headerHtml(active) {
    const user = DY.USER.admin;
    return `<header class="dy-header">
      <a class="dy-brand" href="#/home">
        <img src="assets/seal.svg" alt="${esc(DY.SCHOOL.short)}">
        <div class="dy-brand-text">
          <strong>${esc(DY.SCHOOL.name)}</strong>
          <span>${esc(DY.SCHOOL.nameEn)}</span>
        </div>
      </a>
      <nav class="dy-nav" aria-label="主导航">
        ${DY.PC_NAV.map(item => `
          <a href="${esc(item.path)}" class="${item.key === active ? 'is-active' : ''}">${esc(item.label)}</a>
        `).join('')}
      </nav>
      <div class="dy-header-right">
        <a class="dy-header-manual ${active === 'manuals' ? 'is-active' : ''}" href="#/manuals" title="查看各栏目与各权限操作手册">
          <span class="dy-header-manual-ico" aria-hidden="true">${DY.ICONS.book}</span>
          <span>操作手册</span>
        </a>
        <a class="dy-header-link" href="${esc(DY.SCHOOL.websiteUrl)}" title="本期不可点">${esc(DY.SCHOOL.websiteLabel)}</a>
        <div class="dy-user">
          <span class="dy-user-avatar">${esc(user.avatar)}</span>
          <span>${esc(user.name)}</span>
        </div>
      </div>
    </header>`;
  }

  function demoBarHtml() {
    return `<div class="dy-demo-bar">
      <span>演示框架 · 江苏省丹阳高级中学智慧校园</span>
      <a href="mobile.html">老师移动端</a>
      <a href="parent-mobile.html">家长移动端</a>
    </div>`;
  }

  function shortcutsInnerHtml() {
    const cats = DY.SHORTCUT_CATEGORIES || [];
    const currentCat = cats.find(c => c.key === activeShortcutCat) || cats[0];
    const items = activeShortcutCat === 'all'
      ? DY.PC_SHORTCUTS
      : DY.PC_SHORTCUTS.filter(item => item.category === activeShortcutCat);

    const tabsHtml = `<div class="dy-cat-tabs" role="tablist" aria-label="常用入口分类" data-shortcut-tabs>
      ${cats.map(cat => {
        const count = cat.key === 'all'
          ? DY.PC_SHORTCUTS.length
          : DY.PC_SHORTCUTS.filter(i => i.category === cat.key).length;
        const active = cat.key === activeShortcutCat;
        return `<button type="button" role="tab" aria-selected="${active}" class="dy-cat-tab ${active ? 'is-active' : ''}" data-shortcut-cat="${esc(cat.key)}">
          <span>${esc(cat.label)}</span>
          <span class="dy-cat-count">${count}</span>
        </button>`;
      }).join('')}
    </div>`;

    const descHtml = currentCat && currentCat.key !== 'all'
      ? `<div class="dy-cat-desc">${esc(currentCat.desc)}</div>`
      : '';

    const gridHtml = `<div class="dy-shortcuts">
      ${items.map(item => {
        const catTag = activeShortcutCat === 'all' && item.category
          ? `<span class="dy-shortcut-tag is-${esc(item.category)}">${esc(CAT_LABEL_MAP[item.category] || '')}</span>`
          : '';
        return item.href ? `
          <a class="dy-shortcut is-link" href="${esc(item.href)}" data-hub-link>
            ${DY.iconDisc(item.icon, item.color)}
            <strong>${esc(item.title)}</strong>
            ${catTag}
          </a>
        ` : `
          <div class="dy-shortcut" title="本期不可点">
            ${DY.iconDisc(item.icon, item.color)}
            <strong>${esc(item.title)}</strong>
            ${catTag}
          </div>
        `;
      }).join('')}
    </div>`;

    return `${tabsHtml}${descHtml}${gridHtml}`;
  }

  function pageHome() {
    const todayLabel = WEEKDAYS[todayIdx];
    return `<div class="dy-page">
      <div class="dy-dash">
        <aside>
          <section class="dy-card">
            <div class="dy-card-head">个人工作台</div>
            <div class="dy-card-body">
              <div class="dy-profile">
                <div class="dy-profile-avatar">${esc(DY.USER.admin.name.slice(0, 1))}</div>
                <div>
                  <h3>${esc(DY.USER.admin.name)}</h3>
                  <p>${esc(DY.SCHOOL.name)}</p>
                </div>
              </div>
              <div class="dy-att-title">本月考勤</div>
              <div class="dy-att-row">
                <div><strong>0</strong><span>正常</span></div>
                <div><strong>0</strong><span>请假</span></div>
                <div><strong>0</strong><span>外出</span></div>
              </div>
            </div>
          </section>
          <section class="dy-card">
            <div class="dy-card-head">
              <span>待办事项</span>
              <a href="#/office/venue/today">更多</a>
            </div>
            <div class="dy-card-body">
              <div class="dy-todo-empty">暂无待办</div>
            </div>
          </section>
          <section class="dy-card">
            <div class="dy-card-head">今日课表</div>
            <div class="dy-card-body">
              <div class="dy-tabs" data-schedule-tabs>
                ${WEEKDAYS.map((d, i) => `
                  <button type="button" class="${i === todayIdx ? 'is-active' : ''}" data-day="${i}">${esc(d)}</button>
                `).join('')}
              </div>
              <div class="dy-schedule-empty" data-schedule-body>今日（${esc(todayLabel)}）暂无课表数据</div>
            </div>
          </section>
        </aside>

        <main>
          <div class="dy-motto">
            <img src="assets/motto-banner.jpg" alt="${esc(DY.SCHOOL.motto)}：校训校风教风学风">
          </div>
          <section class="dy-card">
            <div class="dy-card-head">
              <span>常用入口</span>
              <span class="dy-card-sub">按使用意图分类 · 共 ${DY.PC_SHORTCUTS.length} 项</span>
            </div>
            <div class="dy-card-body" data-shortcuts-wrap>
              ${shortcutsInnerHtml()}
            </div>
          </section>
          <section class="dy-card">
            <div class="dy-card-head">文明班级评比</div>
            <div class="dy-card-body">
              <div class="dy-filter">
                <input type="date" value="2026-10-28" aria-label="日期">
                <select aria-label="范围"><option>全部</option></select>
                <select aria-label="年级"><option>高三年级</option><option>高二年级</option><option>高一年级</option></select>
                <button type="button" class="dy-btn dy-btn-primary" title="本期不可点">查询</button>
                <button type="button" class="dy-btn dy-btn-ghost" title="本期不可点">重置</button>
              </div>
              <div class="dy-table-wrap">
                <table class="dy-table">
                  <thead>
                    <tr>
                      <th class="is-left">班级</th>
                      <th>总计</th>
                      <th>总分排名</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td colspan="3">暂无数据</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>

        <aside>
          <section class="dy-card">
            <div class="dy-card-head">
              <span>通知公告</span>
              <a href="#/family/notice/inbox">更多</a>
            </div>
            <div class="dy-card-body">
              <div class="dy-notice-empty">暂无通知</div>
            </div>
          </section>
        </aside>
      </div>
    </div>`;
  }

  function sidebarHtml(sidebar, activePath) {
    return `<aside class="dy-sidebar">
      <div class="dy-sidebar-inner">
        ${sidebar.map(item => {
          if (item.children?.length) {
            const open = item.defaultOpen || item.children.some(c => c.path === activePath);
            return `<div class="dy-side-group ${open ? 'is-open' : ''}">
              <button type="button" class="dy-side-parent" data-action="toggleSideGroup">
                ${navIcon(item.icon)}
                <span>${esc(item.label)}</span>
                <span class="dy-side-caret" aria-hidden="true"></span>
              </button>
              <div class="dy-side-children">
                ${item.children.map(child => `
                  <a class="dy-side-child ${child.path === activePath ? 'is-active' : ''}" href="${esc(child.path)}">${esc(child.label)}</a>
                `).join('')}
              </div>
            </div>`;
          }
          return `<a class="dy-side-item ${item.path === activePath ? 'is-active' : ''}" href="${esc(item.path)}">
            ${navIcon(item.icon)}
            <span>${esc(item.label)}</span>
            ${item.pendingChildren ? '<span class="dy-side-caret" aria-hidden="true"></span>' : ''}
          </a>`;
        }).join('')}
      </div>
    </aside>`;
  }

  function pageModuleShell(meta) {
    return `<div class="dy-module-panel">
      <div class="dy-placeholder dy-placeholder-inline">
        <h2>${esc(meta.label)}</h2>
        <p>${meta.parent ? esc(meta.parent) + ' · ' : ''}栏目壳已就绪，列表与表单后续按你的意见接入。</p>
      </div>
    </div>`;
  }

  function pageNoticeInbox() {
    return `<div class="dy-module-panel">
      <div class="dy-table-wrap">
        <table class="dy-table dy-table-list">
          <thead>
            <tr>
              <th style="width:88px">序号</th>
              <th class="is-left">标题</th>
            </tr>
          </thead>
          <tbody>
            <tr><td colspan="2" class="dy-table-empty">暂无数据</td></tr>
          </tbody>
        </table>
      </div>
    </div>`;
  }

  function pageVenueToday() {
    return `<div class="dy-module-panel dy-panel-pad">
      <div class="dy-filter">
        <button type="button" class="dy-btn dy-btn-primary" title="本期不可点">预约</button>
        <button type="button" class="dy-btn dy-btn-primary" title="本期不可点">当日明细</button>
        <input type="date" value="2026-10-28" aria-label="日期">
      </div>
      <div class="dy-table-wrap">
        <table class="dy-table dy-table-list">
          <thead>
            <tr><th class="is-left">资源名称</th></tr>
          </thead>
          <tbody>
            ${DY.VENUE_RESOURCES.map(name => `
              <tr><td class="is-left dy-cell-link">${esc(name)}</td></tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>`;
  }

  function pageSms() {
    return `<div class="dy-module-panel dy-panel-pad">
      <div class="dy-kpi-row">
        <div class="dy-kpi"><span>短信额度</span><strong>0</strong></div>
        <div class="dy-kpi"><span>已使用</span><strong class="is-ok">0</strong></div>
        <div class="dy-kpi"><span>短信剩余</span><strong class="is-warn">0</strong></div>
        <div class="dy-kpi-ring" aria-hidden="true"><span>0%</span></div>
      </div>
      <section class="dy-card dy-card-flat">
        <div class="dy-card-head">近一月使用情况</div>
        <div class="dy-card-body">
          <div class="dy-chart-empty">条数 · 暂无统计数据</div>
        </div>
      </section>
    </div>`;
  }

  function pageClassEvalDate() {
    return `<div class="dy-module-panel dy-panel-pad">
      <div class="dy-filter">
        <input type="date" value="2026-10-28" aria-label="日期">
        <button type="button" class="dy-btn dy-btn-primary" title="本期不可点">一键满分</button>
      </div>
      <div class="dy-table-wrap">
        <table class="dy-table dy-table-list">
          <thead>
            <tr><th class="is-left">班级</th></tr>
          </thead>
          <tbody>
            <tr><td class="dy-table-empty">暂无数据</td></tr>
          </tbody>
        </table>
      </div>
    </div>`;
  }

  function pageLeaveStats() {
    return `<div class="dy-module-panel dy-panel-pad">
      <div class="dy-filter">
        <input type="text" value="2026-10-01 - 2026-10-28" aria-label="日期范围" readonly>
        <select aria-label="状态"><option>全部状态</option></select>
        <button type="button" class="dy-btn dy-btn-primary" title="本期不可点">统计</button>
      </div>
      <div class="dy-table-wrap">
        <table class="dy-table dy-table-list">
          <thead>
            <tr>
              <th class="is-left">学生姓名</th>
              <th>班级</th>
              <th>是否住校生</th>
              <th>请假类型</th>
              <th>体温</th>
              <th>创建时间</th>
            </tr>
          </thead>
          <tbody>
            <tr><td colspan="6" class="dy-table-empty">暂无数据</td></tr>
          </tbody>
        </table>
      </div>
    </div>`;
  }

  function pageVisitStats() {
    return `<div class="dy-module-panel dy-panel-pad">
      <div class="dy-filter">
        <input type="text" value="2026-10-01 - 2026-10-28" aria-label="日期范围" readonly>
        <select aria-label="来访状态"><option>全部来访状态</option></select>
        <button type="button" class="dy-btn dy-btn-ghost" title="本期不可点">导出</button>
        <button type="button" class="dy-btn dy-btn-primary" title="本期不可点">数据看板</button>
      </div>
      <div class="dy-table-wrap">
        <table class="dy-table dy-table-list">
          <thead>
            <tr>
              <th class="is-left">来访人</th>
              <th>手机号</th>
              <th>来访时间</th>
              <th class="is-left">来访事由</th>
            </tr>
          </thead>
          <tbody>
            ${DY.VISIT_DEMO_ROWS.map(row => `
              <tr>
                <td class="is-left">${esc(row.name)}</td>
                <td>${esc(row.phone)}</td>
                <td>${esc(row.time)}</td>
                <td class="is-left">${esc(row.reason)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>`;
  }

  function pageUsers() {
    return `<div class="dy-module-panel dy-users">
      <aside class="dy-users-tree">
        <input class="dy-users-search" type="search" placeholder="查找部门" aria-label="查找部门">
        <ul class="dy-tree">
          <li class="is-open">
            <button type="button" class="dy-tree-node is-root">${esc(DY.SCHOOL.name)}</button>
            <ul>
              <li><button type="button" class="dy-tree-node">校友</button></li>
              <li><button type="button" class="dy-tree-node is-active">教职工</button></li>
              <li><button type="button" class="dy-tree-node">学生</button></li>
            </ul>
          </li>
        </ul>
      </aside>
      <div class="dy-users-main">
        <div class="dy-users-toolbar">
          <strong>${esc(DY.SCHOOL.name)}</strong>
          <label class="dy-switch"><input type="checkbox"> 修改部门</label>
          <div class="dy-users-actions">
            <button type="button" class="dy-btn dy-btn-primary" title="本期不可点">同步</button>
            <button type="button" class="dy-btn dy-btn-primary" title="本期不可点">移动到</button>
            <button type="button" class="dy-btn dy-btn-ghost" disabled>删除用户</button>
          </div>
        </div>
        <div class="dy-table-wrap">
          <table class="dy-table dy-table-list">
            <thead>
              <tr>
                <th style="width:40px"><input type="checkbox" aria-label="全选"></th>
                <th style="width:64px">头像</th>
                <th class="is-left">姓名</th>
                <th class="is-left">部门</th>
                <th>用户名</th>
              </tr>
            </thead>
            <tbody>
              ${DY.USER_DEMO_ROWS.map(row => `
                <tr>
                  <td><input type="checkbox" aria-label="选择${esc(row.name)}"></td>
                  <td><span class="dy-user-avatar">${esc(row.name.slice(0, 1))}</span></td>
                  <td class="is-left dy-cell-link">${esc(row.name)}</td>
                  <td class="is-left">${esc(row.dept)}</td>
                  <td>${esc(row.username)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  }

  const PAGE_VIEWS = {
    '#/family/notice/inbox': pageNoticeInbox,
    '#/office/venue/today': pageVenueToday,
    '#/av/sms': pageSms,
    '#/evaluation/class-eval/date': pageClassEvalDate,
    '#/student/leave-stats': pageLeaveStats,
    '#/family/leave-stats': pageLeaveStats,
    '#/safety/visit/stats': pageVisitStats,
    '#/system/users': pageUsers,
  };

  function pageModule(parts) {
    const key = primaryKey(parts);
    const sidebar = DY.SIDEBARS[key];
    if (sidebar == null) return null;
    if (!sidebar.length) {
      const nav = DY.PC_NAV.find(n => n.key === key);
      return `<div class="dy-module">
        <aside class="dy-sidebar"><div class="dy-sidebar-inner">
          <div class="dy-side-empty">侧栏模块待定</div>
        </div></aside>
        <main class="dy-module-main">${pageModuleShell({ label: nav?.label || '栏目' })}</main>
      </div>`;
    }
    if (parts.length === 1) {
      const target = defaultPath(key);
      try {
        history.replaceState(null, '', target);
      } catch {
        // 忽略受限环境下的 history 写入异常
      }
      parts = target.replace(/^#\/?/, '').split(/[/?]/).filter(Boolean);
    }
    const path = activePathFor(parts);
    const meta = pageMeta(sidebar, path);
    const view = PAGE_VIEWS[path];
    const content = view ? view() : pageModuleShell(meta);
    return `<div class="dy-module">
      ${sidebarHtml(sidebar, path)}
      <main class="dy-module-main">${content}</main>
    </div>`;
  }

  function filterManuals(moduleKey) {
    const kw = manualFilter.keyword.trim().toLowerCase();
    return (DY.MANUALS || []).filter(item => {
      if (moduleKey !== 'all' && item.module !== moduleKey) return false;
      if (manualFilter.role !== 'all' && !item.roles.includes(manualFilter.role)) return false;
      if (manualFilter.format !== 'all' && item.format !== manualFilter.format) return false;
      if (kw) {
        const haystack = [
          item.title,
          item.summary,
          item.fileName,
          MODULE_LABEL_MAP[item.module] || '',
          ...item.roles.map(r => ROLE_LABEL_MAP[r] || ''),
        ].join(' ').toLowerCase();
        if (!haystack.includes(kw)) return false;
      }
      return true;
    });
  }

  function manualListHtml(moduleKey) {
    const list = filterManuals(moduleKey);
    const wordCount = list.filter(i => i.format === 'word').length;
    const videoCount = list.filter(i => i.format === 'video').length;

    const summaryBar = `<div class="dy-manual-result-bar">
      <span>共找到 <strong>${list.length}</strong> 份操作手册（Word 文档 ${wordCount} 份 · 视频教程 ${videoCount} 个）</span>
      ${(manualFilter.role !== 'all' || manualFilter.format !== 'all' || manualFilter.keyword.trim()) ? `
        <button type="button" class="dy-link-btn" data-action="resetManualFilter">重置筛选</button>
      ` : ''}
    </div>`;

    if (!list.length) {
      return `${summaryBar}
      <div class="dy-manual-empty">
        <p>当前筛选条件下暂无匹配的操作手册</p>
        <button type="button" class="dy-btn dy-btn-ghost" data-action="resetManualFilter">查看全部手册</button>
      </div>`;
    }

    return `${summaryBar}
    <div class="dy-manual-list">
      ${list.map(item => {
        const isVideo = item.format === 'video';
        const modLabel = MODULE_LABEL_MAP[item.module] || item.module;
        const metaSpec = isVideo
          ? `MP4 视频 · 时长 ${esc(item.duration)} · ${esc(item.size)}`
          : `Word 文档 (.docx) · ${esc(item.pages)} · ${esc(item.size)}`;
        return `<article class="dy-manual-item">
          <div class="dy-manual-badge ${isVideo ? 'is-video' : 'is-word'}" aria-hidden="true">
            <span class="dy-manual-badge-ico">${isVideo ? DY.ICONS.video : DY.ICONS.word}</span>
            <span class="dy-manual-badge-ext">${isVideo ? 'MP4' : 'DOCX'}</span>
          </div>
          <div class="dy-manual-info">
            <div class="dy-manual-title-row">
              <h3>${esc(item.title)}</h3>
              <span class="dy-manual-ver">${esc(item.version)}</span>
            </div>
            <p class="dy-manual-summary">${esc(item.summary)}</p>
            <div class="dy-manual-tags">
              <span class="dy-manual-mod">${esc(modLabel)}</span>
              ${item.roles.map(r => `<span class="dy-role-chip is-role-${esc(r)}">${esc(ROLE_LABEL_MAP[r] || r)}</span>`).join('')}
            </div>
            <div class="dy-manual-meta">
              <span>${metaSpec}</span>
              <span>更新于 ${esc(item.updatedAt)}</span>
            </div>
          </div>
          <div class="dy-manual-actions">
            <button type="button" class="dy-btn ${isVideo ? 'dy-btn-video' : 'dy-btn-primary'}" data-preview-manual="${esc(item.id)}">
              <span class="dy-btn-ico" aria-hidden="true">${isVideo ? DY.ICONS.play : DY.ICONS.eye}</span>
              <span>${isVideo ? '在线观看' : '在线预览'}</span>
            </button>
            <button type="button" class="dy-btn dy-btn-ghost" data-download-manual="${esc(item.id)}">
              <span class="dy-btn-ico" aria-hidden="true">${DY.ICONS.download}</span>
              <span>${isVideo ? '下载视频' : '下载 Word'}</span>
            </button>
          </div>
        </article>`;
      }).join('')}
    </div>`;
  }

  function manualModalHtml() {
    if (!activeManualId) return '';
    const item = (DY.MANUALS || []).find(m => m.id === activeManualId);
    if (!item) return '';
    const isVideo = item.format === 'video';
    const modLabel = MODULE_LABEL_MAP[item.module] || item.module;

    if (isVideo) {
      const chapters = item.chapters || [];
      const curChap = chapters[activeChapterIdx] || chapters[0] || { time: '00:00', title: item.title };
      return `<div class="dy-modal-mask" data-modal-mask role="dialog" aria-modal="true" aria-label="${esc(item.title)}">
        <div class="dy-modal dy-modal-video">
          <div class="dy-modal-head">
            <div class="dy-modal-title">
              <span class="dy-modal-pill is-video">视频教程</span>
              <strong>${esc(item.title)}</strong>
            </div>
            <button type="button" class="dy-modal-close" data-close-modal aria-label="关闭">×</button>
          </div>
          <div class="dy-modal-body dy-video-body">
            <div class="dy-video-stage">
              <div class="dy-video-screen">
                <div class="dy-video-brand">
                  <img src="assets/seal.svg" alt="${esc(DY.SCHOOL.short)}">
                  <span>${esc(DY.SCHOOL.name)} · 操作演示视频</span>
                </div>
                <div class="dy-video-center">
                  <button type="button" class="dy-video-play-btn ${isVideoPlaying ? 'is-playing' : ''}" data-toggle-play aria-label="${isVideoPlaying ? '暂停' : '播放'}">
                    ${isVideoPlaying ? '❚❚' : DY.ICONS.play}
                  </button>
                  <div class="dy-video-chap-title">${esc(curChap.time)} · ${esc(curChap.title)}</div>
                  <div class="dy-video-hint">${isVideoPlaying ? '正在模拟播放演示画面…' : '点击播放或选择下方章节快速跳转'}</div>
                </div>
                <div class="dy-video-bar">
                  <button type="button" class="dy-video-ctrl" data-toggle-play>${isVideoPlaying ? '暂停' : '播放'}</button>
                  <span class="dy-video-time">${esc(curChap.time)} / ${esc(item.duration)}</span>
                  <div class="dy-video-progress"><span style="width:${Math.min(100, Math.round(((activeChapterIdx + 1) / Math.max(chapters.length, 1)) * 100))}%"></span></div>
                  <span class="dy-video-speed">1.0x · 1080P</span>
                </div>
              </div>
              <div class="dy-video-side">
                <div class="dy-video-side-head">课程章节（${chapters.length}）</div>
                <div class="dy-video-chapters">
                  ${chapters.map((c, idx) => `
                    <button type="button" class="dy-video-chap ${idx === activeChapterIdx ? 'is-active' : ''}" data-video-chap="${idx}">
                      <span class="dy-chap-time">${esc(c.time)}</span>
                      <span class="dy-chap-name">${esc(c.title)}</span>
                    </button>
                  `).join('')}
                </div>
                ${item.relatedWord ? `
                  <div class="dy-video-related">
                    <span>配套 Word 讲义</span>
                    <button type="button" class="dy-btn dy-btn-ghost" data-download-file="${esc(item.relatedWord)}">
                      <span class="dy-btn-ico" aria-hidden="true">${DY.ICONS.download}</span>
                      <span>下载配套 Word</span>
                    </button>
                  </div>
                ` : ''}
              </div>
            </div>
          </div>
          <div class="dy-modal-foot">
            <div class="dy-manual-tags">
              <span class="dy-manual-mod">${esc(modLabel)}</span>
              ${item.roles.map(r => `<span class="dy-role-chip is-role-${esc(r)}">${esc(ROLE_LABEL_MAP[r] || r)}</span>`).join('')}
            </div>
            <button type="button" class="dy-btn dy-btn-ghost" data-download-manual="${esc(item.id)}">下载视频 (${esc(item.size)})</button>
          </div>
        </div>
      </div>`;
    }

    const outline = item.outline || [];
    const steps = item.steps || [];
    return `<div class="dy-modal-mask" data-modal-mask role="dialog" aria-modal="true" aria-label="${esc(item.title)}">
      <div class="dy-modal dy-modal-word">
        <div class="dy-modal-head">
          <div class="dy-modal-title">
            <span class="dy-modal-pill is-word">Word 预览</span>
            <strong>${esc(item.fileName)}</strong>
            <span class="dy-manual-ver">${esc(item.version)}</span>
          </div>
          <div class="dy-modal-head-actions">
            <button type="button" class="dy-btn dy-btn-primary" data-download-manual="${esc(item.id)}">
              <span class="dy-btn-ico" aria-hidden="true">${DY.ICONS.download}</span>
              <span>下载 Word (${esc(item.size)})</span>
            </button>
            <button type="button" class="dy-modal-close" data-close-modal aria-label="关闭">×</button>
          </div>
        </div>
        <div class="dy-modal-body dy-word-body">
          <aside class="dy-word-toc">
            <div class="dy-word-toc-title">文档目录</div>
            ${outline.map((sec, idx) => `
              <button type="button" class="dy-word-toc-item ${idx === activeOutlineIdx ? 'is-active' : ''}" data-word-outline="${idx}">${esc(sec)}</button>
            `).join('')}
          </aside>
          <div class="dy-word-paper">
            <div class="dy-word-doc-header">
              <span>${esc(DY.SCHOOL.name)} · 智慧校园操作手册</span>
              <span>${esc(item.pages)} · 更新于 ${esc(item.updatedAt)}</span>
            </div>
            <h2>${esc(item.title)}</h2>
            <div class="dy-word-meta-box">
              <div><strong>所属栏目：</strong>${esc(modLabel)}</div>
              <div><strong>适用权限：</strong>${item.roles.map(r => esc(ROLE_LABEL_MAP[r] || r)).join(' / ')}</div>
              <div><strong>文档摘要：</strong>${esc(item.summary)}</div>
            </div>
            <div class="dy-word-section">
              <h3>${esc(outline[activeOutlineIdx] || '操作流程说明')}</h3>
              <ol class="dy-word-steps">
                ${steps.map(st => `<li>${esc(st)}</li>`).join('')}
              </ol>
            </div>
            <div class="dy-word-tip">
              <strong>使用提示：</strong>当前为在线摘要预览（完整图文截图与字段说明请点击右上角「下载 Word」获取 <code>${esc(item.fileName)}</code>）。
            </div>
          </div>
        </div>
      </div>
    </div>`;
  }

  function pageManuals(parts) {
    const rawMod = parts[1] || 'all';
    const validMod = (DY.MANUAL_MODULES || []).some(m => m.key === rawMod) ? rawMod : 'all';
    const allManuals = DY.MANUALS || [];
    const totalWord = allManuals.filter(m => m.format === 'word').length;
    const totalVideo = allManuals.filter(m => m.format === 'video').length;

    const sidebar = `<aside class="dy-sidebar">
      <div class="dy-sidebar-inner">
        <div class="dy-side-group-title">按业务栏目查看</div>
        ${(DY.MANUAL_MODULES || []).map(mod => {
          const count = mod.key === 'all'
            ? allManuals.length
            : allManuals.filter(m => m.module === mod.key).length;
          const href = mod.key === 'all' ? '#/manuals' : `#/manuals/${mod.key}`;
          const active = mod.key === validMod;
          return `<a class="dy-side-item dy-manual-side-item ${active ? 'is-active' : ''}" href="${esc(href)}">
            ${navIcon(mod.icon)}
            <span>${esc(mod.label)}</span>
            <span class="dy-side-badge">${count}</span>
          </a>`;
        }).join('')}
      </div>
    </aside>`;

    const content = `<div class="dy-module-panel dy-panel-pad dy-manual-page" data-manual-module="${esc(validMod)}">
      <div class="dy-manual-banner">
        <div>
          <h1>操作手册中心</h1>
          <p>按业务栏目与角色权限分类整理，以 Word (.docx) 图文手册为主，配套高频业务操作视频演示。</p>
        </div>
        <div class="dy-manual-stats">
          <div><strong>${totalWord}</strong><span>Word 文档</span></div>
          <div><strong>${totalVideo}</strong><span>操作视频</span></div>
        </div>
      </div>

      <div class="dy-manual-toolbar">
        <div class="dy-manual-search">
          <span class="dy-manual-search-ico" aria-hidden="true">${DY.ICONS.search}</span>
          <input type="search" value="${esc(manualFilter.keyword)}" placeholder="搜索手册名称、功能模块或文件名…" aria-label="搜索操作手册" data-manual-search>
        </div>
        <div class="dy-format-tabs" role="group" aria-label="文档形式筛选">
          <button type="button" class="${manualFilter.format === 'all' ? 'is-active' : ''}" data-manual-format="all">全部形式</button>
          <button type="button" class="${manualFilter.format === 'word' ? 'is-active' : ''}" data-manual-format="word">Word 文档</button>
          <button type="button" class="${manualFilter.format === 'video' ? 'is-active' : ''}" data-manual-format="video">视频教程</button>
        </div>
      </div>

      <div class="dy-role-filter" role="group" aria-label="按权限角色筛选">
        <span class="dy-role-filter-label">
          <span class="dy-role-filter-ico" aria-hidden="true">${DY.ICONS.shield}</span>
          适用权限：
        </span>
        ${(DY.MANUAL_ROLES || []).map(role => `
          <button type="button" class="dy-role-btn ${manualFilter.role === role.key ? 'is-active' : ''}" data-manual-role="${esc(role.key)}">${esc(role.label)}</button>
        `).join('')}
      </div>

      <div data-manual-list-wrap>
        ${manualListHtml(validMod)}
      </div>
    </div>`;

    return `<div class="dy-module">
      ${sidebar}
      <main class="dy-module-main">${content}</main>
    </div>`;
  }

  function showToast(text) {
    let el = document.getElementById('dy-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'dy-toast';
      el.className = 'dy-toast';
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
  }

  function refreshManualModal() {
    const existing = document.querySelector('[data-modal-mask]');
    if (existing) existing.remove();
    const html = manualModalHtml();
    if (html) {
      document.getElementById('app').insertAdjacentHTML('beforeend', html);
    }
  }

  function refreshManualList() {
    const wrap = document.querySelector('[data-manual-list-wrap]');
    const page = document.querySelector('[data-manual-module]');
    if (!wrap || !page) return;
    wrap.innerHTML = manualListHtml(page.dataset.manualModule || 'all');
  }

  function render() {
    const parts = routeParts();
    const active = primaryKey(parts);
    let main = '';
    if (active === 'home') main = pageHome();
    else if (active === 'manuals') main = pageManuals(parts);
    else main = pageModule(parts);
    if (main === '') return;
    if (!main) {
      const nav = DY.PC_NAV.find(n => n.key === active) || DY.PC_NAV[0];
      main = `<div class="dy-page"><div class="dy-placeholder"><h2>${esc(nav.label)}</h2><p>栏目框架已就绪。</p></div></div>`;
    }
    document.getElementById('app').innerHTML = `${demoBarHtml()}${headerHtml(active)}${main}${manualModalHtml()}`;
  }

  document.getElementById('app').addEventListener('click', (e) => {
    const hashLink = e.target.closest('a[href^="#/"]');
    if (hashLink) {
      e.preventDefault();
      const targetHash = hashLink.getAttribute('href');
      if (location.hash !== targetHash) {
        try {
          history.pushState(null, '', targetHash);
        } catch {
          location.hash = targetHash;
        }
      }
      activeManualId = null;
      isVideoPlaying = false;
      render();
      return;
    }

    const hub = e.target.closest('[data-hub-link]');
    if (hub) {
      // 同页绝对路径跳转，避免预览器把 target=_blank 拦成 about:blank#blocked
      e.preventDefault();
      location.assign(new URL(hub.getAttribute('href'), location.href).href);
      return;
    }

    const catBtn = e.target.closest('[data-shortcut-cat]');
    if (catBtn) {
      activeShortcutCat = catBtn.dataset.shortcutCat || 'all';
      const wrap = document.querySelector('[data-shortcuts-wrap]');
      if (wrap) wrap.innerHTML = shortcutsInnerHtml();
      return;
    }

    const roleBtn = e.target.closest('[data-manual-role]');
    if (roleBtn) {
      manualFilter.role = roleBtn.dataset.manualRole || 'all';
      document.querySelectorAll('[data-manual-role]').forEach(b =>
        b.classList.toggle('is-active', b.dataset.manualRole === manualFilter.role)
      );
      refreshManualList();
      return;
    }

    const formatBtn = e.target.closest('[data-manual-format]');
    if (formatBtn) {
      manualFilter.format = formatBtn.dataset.manualFormat || 'all';
      document.querySelectorAll('[data-manual-format]').forEach(b =>
        b.classList.toggle('is-active', b.dataset.manualFormat === manualFilter.format)
      );
      refreshManualList();
      return;
    }

    if (e.target.closest('[data-action="resetManualFilter"]')) {
      manualFilter.role = 'all';
      manualFilter.format = 'all';
      manualFilter.keyword = '';
      render();
      return;
    }

    const previewBtn = e.target.closest('[data-preview-manual]');
    if (previewBtn) {
      activeManualId = previewBtn.dataset.previewManual;
      activeOutlineIdx = 0;
      activeChapterIdx = 0;
      isVideoPlaying = false;
      refreshManualModal();
      return;
    }

    const dlBtn = e.target.closest('[data-download-manual]');
    if (dlBtn) {
      const item = (DY.MANUALS || []).find(m => m.id === dlBtn.dataset.downloadManual);
      if (item) showToast(`已开始下载：${item.fileName}（演示环境）`);
      return;
    }

    const dlFileBtn = e.target.closest('[data-download-file]');
    if (dlFileBtn) {
      showToast(`已开始下载配套讲义：${dlFileBtn.dataset.downloadFile}（演示环境）`);
      return;
    }

    const outlineBtn = e.target.closest('[data-word-outline]');
    if (outlineBtn) {
      activeOutlineIdx = Number(outlineBtn.dataset.wordOutline) || 0;
      refreshManualModal();
      return;
    }

    const chapBtn = e.target.closest('[data-video-chap]');
    if (chapBtn) {
      activeChapterIdx = Number(chapBtn.dataset.videoChap) || 0;
      isVideoPlaying = true;
      refreshManualModal();
      return;
    }

    if (e.target.closest('[data-toggle-play]')) {
      isVideoPlaying = !isVideoPlaying;
      refreshManualModal();
      return;
    }

    if (e.target.closest('[data-close-modal]') || e.target.matches('[data-modal-mask]')) {
      activeManualId = null;
      isVideoPlaying = false;
      refreshManualModal();
      return;
    }

    const toggle = e.target.closest('[data-action="toggleSideGroup"]');
    if (toggle) {
      toggle.closest('.dy-side-group')?.classList.toggle('is-open');
      return;
    }
    const tab = e.target.closest('[data-day]');
    if (!tab || !tab.closest('[data-schedule-tabs]')) return;
    const wrap = tab.closest('[data-schedule-tabs]');
    wrap.querySelectorAll('button').forEach(b => b.classList.toggle('is-active', b === tab));
    const body = document.querySelector('[data-schedule-body]');
    if (body) {
      const label = WEEKDAYS[Number(tab.dataset.day)] || '';
      body.textContent = `${label}暂无课表数据`;
    }
  });

  document.getElementById('app').addEventListener('input', (e) => {
    const search = e.target.closest('[data-manual-search]');
    if (!search) return;
    manualFilter.keyword = search.value;
    refreshManualList();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeManualId) {
      activeManualId = null;
      isVideoPlaying = false;
      refreshManualModal();
    }
  });

  function onRouteChange() {
    activeManualId = null;
    isVideoPlaying = false;
    render();
  }

  window.addEventListener('hashchange', onRouteChange);
  window.addEventListener('popstate', onRouteChange);
  if (!location.hash) {
    try {
      history.replaceState(null, '', '#/home');
    } catch {
      // 忽略受限环境下的 history 写入异常
    }
  }
  render();
})();
