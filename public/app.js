/* ==========================================================================
   RAPEYTHVAN // YEGANEH MOUSAVIAN — bilingual archive app (vanilla JS)
   Data lives in /data/*.json. Edit those files to update the site.
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ i18n */
  const I18N = {
    fa: {
      close: 'بستن',
      search: 'جست‌وجو',
      searchPlaceholder: 'جست‌وجو در یادداشت‌ها، مقالات، پروژه‌ها و تحلیل‌ها…',
      searchEmpty: 'نتیجه‌ای پیدا نشد.',
      searchFoot: ['↑↓ حرکت', '↵ باز کردن', 'esc بستن'],
      density: { grid: 'شبکه', table: 'جدول', label: 'چیدمان' },
      langLabel: 'زبان',
      nav: { identity: 'هویت', vault: 'آرشیو', projects: 'پروژه‌ها', garden: 'باغ دانش', critiques: 'تحلیل‌ها', contact: 'ارتباط' },
      hero: {
        online: 'آنلاین',
        status: 'وضعیت',
        idLabel: 'شناسه',
        meta: 'آرشیو // علوم کامپیوتر و تله‌متری مداری',
        onlineLabel: 'آنلاین',
        bio: '',
        ctaContact: 'شروع گفت‌وگو',
        ctaGarden: 'ورود به باغ دانش',
        index: 'فهرست بخش‌ها',
        indexHead: 'ماژول‌ها',
        indexFootA: 'شناسه',
        indexFootB: 'سامانه فعال',
      },
      tele: {
        notes: 'یادداشت‌ها', notesSub: 'منتشرشده در باغ دانش',
        papers: 'مقالات', papersSub: 'ثبت‌شده در آرشیو علمی',
        queued: 'پروژه‌های در صف', queuedSub: 'در انتظار انتشار',
        critiques: 'تحلیل‌های رسانه', critiquesSub: 'فیلم · نرم‌افزار · کتاب',
      },
      sec: {
        identity: { title: 'هویت و معرفی', sub: 'HERO & IDENTITY' },
        vault: { title: 'آرشیو آکادمیک', sub: 'ACADEMIC VAULT', desc: 'دستاوردها، ماتریس مهارت‌ها، مقالات و دروس؛ همراه با سال، حوزه و وضعیت. رکوردها را در data/academic.json ویرایش کن.' },
        projects: { title: 'آزمایشگاه پروژه‌ها', sub: 'PROJECTS LAB', desc: 'چیدمان ماژولار پروژه‌ها. کارت‌ها با طرح آماده در انتظار پر شدن‌اند و با افزودن پروژه، چیدمان به هم نمی‌ریزد.' },
        garden: { title: 'باغ دانش و سنتز', sub: 'KNOWLEDGE GARDEN', desc: 'یادداشت‌ها در سه مرحلهٔ رشد می‌کنند: بذر، جوانه، همیشه‌سبز. چند یادداشت را انتخاب کن و از آن‌ها پیش‌نویس مقاله بساز.' },
        critiques: { title: 'تحلیل فیلم، نرم‌افزار و کتاب', sub: 'MEDIA CRITIQUES', desc: 'خوانش فیلم‌ها، نرم‌افزارها و کتاب‌ها با امتیاز، چهارچوب تحلیل و پیوند به یادداشت‌های مرتبط.' },
        contact: { title: 'ارتباط و شبکه‌های اجتماعی', sub: 'CONTACT MATRIX', desc: 'کانال‌های مستقیم برای همکاری پژوهشی، پرسش یا گفت‌وگو.' },
      },
      status: { queued: 'در صف', active: 'فعال', archived: 'بایگانی', done: 'تکمیل‌شده', 'in-progress': 'در حال انجام', planned: 'برنامه‌ریزی‌شده', 'in-prep': 'در حال نگارش', core: 'هسته', learning: 'در حال یادگیری', published: 'منتشرشده', draft: 'پیش‌نویس' },
      vault: {
        tabs: { achievements: 'دستاوردها', skills: 'مهارت‌ها', papers: 'مقالات', coursework: 'دروس و رزومه' },
        org: 'نهاد', year: 'سال', domain: 'حوزه', status: 'وضعیت', proof: 'مدرک', titleCol: 'عنوان', skill: 'مهارت', level: 'سطح', note: 'توضیح', venue: 'محل انتشار', abstract: 'چکیده', term: 'نیم‌سال', institution: 'مقطع', grade: 'نمره', type: 'نوع',
        notAttached: 'هنوز پیوست نشده', empty: 'رکوردی در این بخش نیست.',
      },
      proj: {
        pill: 'در صف / به‌زودی', note: 'این بخش با افزودن پروژه‌ها در فایل <code>data/projects.json</code> پر می‌شود. هر پروژه: عنوان، خلاصه، پشتهٔ فناوری و لینک مخزن.',
        slot: 'جایگاه', stack: 'پشتهٔ فناوری', repo: 'مخزن', queued: 'در صف', titleCol: 'عنوان', slotCol: 'جایگاه', statusCol: 'وضعیت', summary: 'خلاصه',
      },
      garden: {
        collections: 'مجموعه‌ها', maturity: 'مرحلهٔ رشد', all: 'همه',
        coll: { literary: 'ادبی', philosophy: 'فلسفی', inspiration: 'الهاماتی', history: 'تاریخی', programming: 'برنامه‌نویسی' },
        mat: { seed: 'بذر', seedling: 'جوانه', evergreen: 'همیشه‌سبز' },
        showDrafts: 'نمایش پیش‌نویس‌ها', draftsNote: 'پیش‌نویس‌ها از نمای عمومی، جست‌وجو و سنتز پنهان می‌مانند.',
        resultCount: (n) => `${n} یادداشت`,
        selectedCount: (n) => `${n} یادداشت انتخاب‌شده`,
        selectNote: 'انتخاب برای سنتز', selected: 'انتخاب‌شده', clear: 'پاک کردن', compress: 'تبدیل به پیش‌نویس مقاله',
        empty: 'یادداشتی در این مجموعه نیست.', created: 'ثبت', tags: 'برچسب‌ها', id: 'شناسه', titleCol: 'عنوان', collection: 'مجموعه', maturityCol: 'مرحله',
      },
      syn: {
        kicker: 'سنتز // تبدیل به پیش‌نویس', title: 'پیش‌نویس مقاله', fieldTitle: 'عنوان پیش‌نویس',
        note: 'خروجی از یادداشت‌های انتخابی و به‌صورت محلی ساخته می‌شود؛ متن را کپی کن یا فایل Markdown بگیر.',
        draftName: (d) => `پیش‌نویس سنتز — ${d}`,
        abstract: 'چکیده', outline: 'طرح بخش‌ها', synthesis: 'هم‌افزایی', questions: 'پرسش‌های باز', keywords: 'کلیدواژه‌ها', references: 'منابع',
        copy: 'کپی مارک‌داون', download: 'دریافت فایل .md', copied: 'مارک‌داون کپی شد', downloaded: 'فایل ساخته شد', empty: 'یادداشتی انتخاب نشده است.',
        refMeta: (c, m, d) => `${c} · ${m} · ${d}`,
      },
      crit: {
        all: 'همه', film: 'فیلم', software: 'نرم‌افزار', book: 'کتاب',
        kind: 'نوع', year: 'سال', rating: 'امتیاز', lenses: 'چهارچوب تحلیل', takeaways: 'نکات کلیدی', related: 'یادداشت‌های مرتبط', open: 'خواندن تحلیل', empty: 'تحلیلی در این دسته نیست.', of: '/10',
        filmWord: 'فیلم', softwareWord: 'نرم‌افزار', bookWord: 'کتاب',
      },
      contact: {
        kicker: 'کانال مستقیم // ایمیل', matrix: 'شبکه‌های اجتماعی', direct: 'ارتباط مستقیم',
        desc: 'برای همکاری پژوهشی، پرسش یا هر گفت‌وگوی جدی بنویس. پیام‌ها را خودم می‌خوانم و پاسخ می‌دهم.',
      },
      footer: { rights: '© ۲۰۲۶ رپیتوان // یگانه موسویان', note: 'آرشیو ایستا · داده‌ها در data/*.json', years: '۱۳۸۵ — ۱۴۰۵' },
      reader: {
        noteLabel: 'یادداشت', critLabel: 'تحلیل', relatedCrit: 'تحلیل‌های مرتبط', relatedNotes: 'یادداشت‌های مرتبط', hint: 'برای بستن Esc را بزن', takeaways: 'نکات کلیدی',
      },
      palette: {
        sections: 'بخش‌ها', notes: 'یادداشت‌ها', critiques: 'تحلیل‌ها', papers: 'مقالات', achievements: 'دستاوردها', skills: 'مهارت‌ها', coursework: 'دروس', projects: 'پروژه‌ها',
      },
      months: '',
    },
    en: {
      close: 'Close',
      search: 'Search',
      searchPlaceholder: 'Search notes, papers, projects, critiques…',
      searchEmpty: 'No results.',
      searchFoot: ['↑↓ move', '↵ open', 'esc close'],
      density: { grid: 'Grid', table: 'Table', label: 'Density' },
      langLabel: 'Language',
      nav: { identity: 'Identity', vault: 'Vault', projects: 'Projects', garden: 'Garden', critiques: 'Critiques', contact: 'Contact' },
      hero: {
        online: 'Online', status: 'Status', idLabel: 'ID',
        meta: 'ARCHIVE // COMPUTER SCIENCE & ORBITAL TELEMETRY',
        onlineLabel: 'ONLINE',
        ctaContact: 'Start a conversation', ctaGarden: 'Enter the garden',
        index: 'Module index', indexHead: 'MODULES', indexFootA: 'ID', indexFootB: 'SYSTEM ONLINE',
      },
      tele: {
        notes: 'Notes', notesSub: 'published in the garden',
        papers: 'Papers', papersSub: 'filed in the academic vault',
        queued: 'Queued Projects', queuedSub: 'awaiting release',
        critiques: 'Media Critiques', critiquesSub: 'film · software · book',
      },
      sec: {
        identity: { title: 'Identity', sub: 'HERO & IDENTITY' },
        vault: { title: 'Academic Vault', sub: 'ACADEMIC VAULT', desc: 'Achievements, skills matrix, papers and coursework with year, domain and status. Edit records in data/academic.json.' },
        projects: { title: 'Projects Lab', sub: 'PROJECTS LAB', desc: 'A modular grid for projects. Cards use a ready schema and wait to be filled; adding projects will not break the layout.' },
        garden: { title: 'Knowledge Garden & Synthesis', sub: 'KNOWLEDGE GARDEN', desc: 'Notes grow through three stages: seed, seedling, evergreen. Select a few notes and compress them into a paper draft.' },
        critiques: { title: 'Media, Film & Software Critiques', sub: 'MEDIA CRITIQUES', desc: 'Readings of films, software and books with a rating, analysis lenses and links to related notes.' },
        contact: { title: 'Contact & Social Matrix', sub: 'CONTACT MATRIX', desc: 'Direct channels for research collaboration, questions or conversation.' },
      },
      status: { queued: 'Queued', active: 'Active', archived: 'Archived', done: 'Done', 'in-progress': 'In progress', planned: 'Planned', 'in-prep': 'In preparation', core: 'Core', learning: 'Learning', published: 'Published', draft: 'Draft' },
      vault: {
        tabs: { achievements: 'Achievements', skills: 'Skills Matrix', papers: 'Papers', coursework: 'Coursework & CV' },
        org: 'Organisation', year: 'Year', domain: 'Domain', status: 'Status', proof: 'Proof', titleCol: 'Title', skill: 'Skill', level: 'Level', note: 'Note', venue: 'Venue', abstract: 'Abstract', term: 'Term', institution: 'Programme', grade: 'Grade', type: 'Type',
        notAttached: 'Not attached yet', empty: 'No records in this section.',
      },
      proj: {
        pill: 'Queued / Populating Soon', note: 'This section fills up from <code>data/projects.json</code>. Each project: title, summary, stack and repository link.',
        slot: 'Slot', stack: 'Stack', repo: 'Repository', queued: 'Queued', titleCol: 'Title', slotCol: 'Slot', statusCol: 'Status', summary: 'Summary',
      },
      garden: {
        collections: 'Collections', maturity: 'Maturity', all: 'All',
        coll: { literary: 'Literary', philosophy: 'Philosophical', inspiration: 'Inspirational', history: 'Historical', programming: 'Programming' },
        mat: { seed: 'Seed', seedling: 'Seedling', evergreen: 'Evergreen' },
        showDrafts: 'Show drafts', draftsNote: 'Drafts stay hidden from the public view, search and synthesis.',
        resultCount: (n) => `${n} ${n === 1 ? 'note' : 'notes'}`,
        selectedCount: (n) => `${n} selected`,
        selectNote: 'Select for synthesis', selected: 'Selected', clear: 'Clear', compress: 'Compress to Draft',
        empty: 'No notes in this collection.', created: 'Created', tags: 'Tags', id: 'ID', titleCol: 'Title', collection: 'Collection', maturityCol: 'Maturity',
      },
      syn: {
        kicker: 'SYNTHESIS // COMPRESS TO DRAFT', title: 'Paper draft', fieldTitle: 'Draft title',
        note: 'Generated locally from the selected notes; copy the text or download a Markdown file.',
        draftName: (d) => `Synthesis Draft — ${d}`,
        abstract: 'Abstract', outline: 'Outline', synthesis: 'Synthesis', questions: 'Open questions', keywords: 'Keywords', references: 'References',
        copy: 'Copy Markdown', download: 'Download .md', copied: 'Markdown copied', downloaded: 'File saved', empty: 'No notes selected.',
        refMeta: (c, m, d) => `${c} · ${m} · ${d}`,
      },
      crit: {
        all: 'All', film: 'Film', software: 'Software', book: 'Book',
        kind: 'Kind', year: 'Year', rating: 'Rating', lenses: 'Lenses', takeaways: 'Key takeaways', related: 'Related notes', open: 'Read critique', empty: 'No critiques in this category.', of: '/10',
        filmWord: 'Film', softwareWord: 'Software', bookWord: 'Book',
      },
      contact: {
        kicker: 'DIRECT CHANNEL // EMAIL', matrix: 'SOCIAL MATRIX', direct: 'DIRECT',
        desc: 'Write for research collaboration, questions or any serious conversation. I read and answer messages myself.',
      },
      footer: { rights: '© 2026 Rapeythvan // Yeganeh Mousavian', note: 'Static archive · data in data/*.json', years: '1385 — 1405 SH' },
      reader: {
        noteLabel: 'Note', critLabel: 'Critique', relatedCrit: 'Related critiques', relatedNotes: 'Related notes', hint: 'Press Esc to close', takeaways: 'Key takeaways',
      },
      palette: {
        sections: 'Sections', notes: 'Notes', critiques: 'Critiques', papers: 'Papers', achievements: 'Achievements', skills: 'Skills', coursework: 'Coursework', projects: 'Projects',
      },
      months: '',
    },
  };

  /* ---------------------------------------------------------------- constants */
  const SECTIONS = [
    { id: 'vault', idx: '1' },
    { id: 'projects', idx: '2' },
    { id: 'garden', idx: '3' },
    { id: 'critiques', idx: '4' },
    { id: 'contact', idx: '5' },
  ];
  const MODULES = [
    { id: 'identity', idx: '0', sub: 'HERO & IDENTITY' },
    { id: 'vault', idx: '1', sub: 'ACADEMIC VAULT' },
    { id: 'projects', idx: '2', sub: 'PROJECTS LAB' },
    { id: 'garden', idx: '3', sub: 'KNOWLEDGE GARDEN' },
    { id: 'critiques', idx: '4', sub: 'MEDIA CRITIQUES' },
    { id: 'contact', idx: '5', sub: 'CONTACT MATRIX' },
  ];
  const COLLECTIONS = ['literary', 'philosophy', 'inspiration', 'history', 'programming'];
  const MATURITIES = ['seed', 'seedling', 'evergreen'];
  const MAT_GLYPH = { seed: '●', seedling: '◐', evergreen: '✦' };
  const VAULT_TABS = ['achievements', 'skills', 'papers', 'coursework'];
  const CRIT_KINDS = ['film', 'software', 'book'];

  const S = {}; // data store
  const state = {
    lang: 'fa',
    density: 'grid',
    showDrafts: false,
    selected: new Set(),
    draftTitle: null,
    vaultTab: 'achievements',
    gardenCollection: 'all',
    critiqueKind: 'all',
    drawerOpen: false,
    mobileNavOpen: false,
    reader: null,
    palette: { open: false, active: 0, results: [], input: '' },
    activeSection: 'identity',
  };

  const els = {};
  let noteIdx = new Map();
  let critIdx = new Map();

  /* ----------------------------------------------------------------- helpers */
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (v) => String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const L = (o) => (o && typeof o === 'object' ? (o[state.lang] ?? o.fa ?? o.en ?? '') : (o ?? ''));
  const t = (path) => path.split('.').reduce((acc, k) => (acc == null ? acc : acc[k]), I18N[state.lang]);
  const fa = (n) => (state.lang === 'fa' ? String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]) : String(n));

  const statusLabel = (s) => { const v = t('status.' + s); return typeof v === 'string' ? v : s; };
  const maturityLabel = (m) => t('garden.mat.' + m);
  const collLabel = (c) => t('garden.coll.' + c);
  const kindLabel = (k) => t('crit.' + k);

  const visibleNotes = () => (S.notes || []).filter((n) => state.showDrafts || n.status !== 'draft');
  const visibleCritiques = () => (S.critiques || []).filter((c) => state.showDrafts || c.status !== 'draft');
  const visibleSocials = () => ((S.profile && S.profile.socials) || []).filter((s) => s && s.enabled !== false && s.url && String(s.url).trim());

  function counts() {
    const items = (S.projects && S.projects.items) || [];
    return {
      notes: visibleNotes().length,
      papers: (S.academic && S.academic.papers.length) || 0,
      queued: items.filter((p) => p.status === 'queued').length,
      crits: visibleCritiques().length,
    };
  }

  function badge(text, cls) { return `<span class="badge ${cls || ''}">${esc(text)}</span>`; }
  function tagHtml(tag) { return `<span class="tag"><span class="hash">#</span>${esc(tag)}</span>`; }
  function maturityBadge(m) { return badge(`${MAT_GLYPH[m] || '●'} ${maturityLabel(m)}`, 'maturity-' + m); }
  function statusBadge(s) { return badge(statusLabel(s), 'status status-' + s); }
  function ratingHtml(r) { return `<span class="rating">${esc(Number(r).toFixed(1))}<span class="of">${esc(t('crit.of'))}</span></span>`; }

  function firstSentence(text, max = 165) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    const m = clean.match(/^.+?[.!?؟…](?=\s|$)/);
    let s = m ? m[0] : clean;
    if (s.length > max) s = s.slice(0, max).replace(/\s+\S*$/, '') + '…';
    return s;
  }

  function scrollToEl(target) {
    const el = document.getElementById(target);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function flashEl(el) {
    if (!el) return;
    el.classList.remove('flash');
    void el.offsetWidth;
    el.classList.add('flash');
    setTimeout(() => el.classList.remove('flash'), 1800);
  }
  function toast(msg) {
    const el = els.toast;
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._tm);
    toast._tm = setTimeout(() => el.classList.remove('show'), 1900);
  }

  /* ------------------------------------------------------------- persistence */
  function loadPrefs() {
    try {
      const lang = localStorage.getItem('rapeythvan.lang');
      if (lang === 'fa' || lang === 'en') state.lang = lang;
      const d = localStorage.getItem('rapeythvan.density');
      if (d === 'grid' || d === 'table') state.density = d;
    } catch (_) { /* storage unavailable */ }
  }
  function savePref(k, v) { try { localStorage.setItem(k, v); } catch (_) { /* ignore */ } }

  /* ------------------------------------------------------------------ topbar */
  function renderTopbar() {
    const c = counts();
    const navItems = [['identity', '']].concat(SECTIONS.map((s) => [s.id, s.idx]));
    const nav = navItems.map(([id, idx]) => {
      const label = id === 'identity' ? t('nav.identity') : t('nav.' + id);
      return `<a href="#${id}" data-nav="${id}" class="${state.activeSection === id ? 'active' : ''}">${idx ? `<span class="n">${idx}</span>` : ''}${esc(label)}</a>`;
    }).join('');
    els.topbar.innerHTML = `
      <div class="topbar-inner">
        <a class="brand" href="#identity" aria-label="Rapeythvan — home">
          <span class="brand-mark" aria-hidden="true">R</span>
          <span class="brand-text"><strong>RAPEYTHVAN</strong><span class="brand-sep">//</span><span class="brand-sub">YEGANEH MOUSAVIAN</span></span>
        </a>
        <nav class="nav" aria-label="${esc(t('hero.index'))}">${nav}</nav>
        <div class="topbar-controls">
          <button class="ctrl mobile-nav-toggle" type="button" data-action="open-mobile-nav" aria-label="${esc(t('hero.index'))}" aria-expanded="${state.mobileNavOpen}" aria-controls="mobile-nav">☰</button>
          <button class="ctrl" type="button" data-action="open-palette" aria-label="${esc(t('search'))}">
            <span class="ico" aria-hidden="true">⌕</span><span class="lbl">${esc(t('search'))}</span><kbd>⌘K</kbd>
          </button>
          <div class="seg" role="group" aria-label="${esc(t('density.label'))}">
            <button type="button" data-action="set-density" data-density="grid" aria-pressed="${state.density === 'grid'}" title="${esc(t('density.grid'))}">▦<span class="d-lbl"> ${esc(t('density.grid'))}</span></button>
            <button type="button" data-action="set-density" data-density="table" aria-pressed="${state.density === 'table'}" title="${esc(t('density.table'))}">≡<span class="d-lbl"> ${esc(t('density.table'))}</span></button>
          </div>
          <div class="seg" role="group" aria-label="${esc(t('langLabel'))}">
            <button type="button" data-action="set-lang" data-lang="fa" aria-pressed="${state.lang === 'fa'}" lang="fa">FA</button>
            <button type="button" data-action="set-lang" data-lang="en" aria-pressed="${state.lang === 'en'}" lang="en">EN</button>
          </div>
        </div>
      </div>`;
    void c;
  }

  /* -------------------------------------------------------------------- hero */
  function renderHero() {
    const p = S.profile;
    const c = counts();
    const isFa = state.lang === 'fa';
    const primary = isFa ? p.name.fa : 'YEGANEH<br>MOUSAVIAN';
    const secondary = isFa ? p.nameLatin : p.name.fa;
    const moduleCounts = {
      identity: '0',
      vault: String(c.papers + S.academic.achievements.length),
      projects: String(S.projects.items.length),
      garden: String(c.notes),
      critiques: String(c.crits),
      contact: String(visibleSocials().length),
    };
    const mods = MODULES.map((m) => {
      const title = m.id === 'identity' ? t('nav.identity') : t('sec.' + m.id + '.title');
      const sub = t('sec.' + m.id + '.sub');
      return `<li><a href="#${m.id}" data-nav="${m.id}">
        <span class="idx">${m.idx}</span>
        <span class="m-name">${esc(title)}<span class="m-sub">${esc(sub)}</span></span>
        <span class="m-count">${esc(moduleCounts[m.id])}</span>
      </a></li>`;
    }).join('');

    const tags = (p.skillTags || []).map((s, i) => `<li><span class="n">${i + 1}</span>${esc(L(s))}</li>`).join('');

    els.identity.innerHTML = `
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="hero-overlay" aria-hidden="true"></div>
      <div class="container hero-grid">
        <div class="hero-main">
          <div class="hero-meta"><span class="dot" aria-hidden="true"></span><span>${esc(t('hero.meta'))}</span><span aria-hidden="true">/</span><span>${esc(t('hero.idLabel'))} ${esc(p.archiveId || '')}</span></div>
          <div class="brand-lockup"><span>[ ${esc(String(p.brand || 'Rapeythvan').toUpperCase())} ]</span><span class="sep">//</span><span>${esc(L(p.born))}</span></div>
          <h1 class="hero-title" id="hero-title">
            <span class="hero-name-primary">${isFa ? esc(primary) : primary}</span>
            <span class="hero-name-secondary">${esc(secondary)}</span>
          </h1>
          <p class="hero-headline"><span class="mark" aria-hidden="true">■</span><span>${esc(L(p.headline))}</span></p>
          <p class="hero-bio">${esc(L(p.bio))}</p>
          <ul class="hero-tags" aria-label="${esc(t('vault.tabs.skills'))}">${tags}</ul>
          <div class="hero-actions">
            <a class="btn-acid" href="#contact">${esc(t('hero.ctaContact'))} <span aria-hidden="true">↗</span></a>
            <a class="btn-ghost" href="#garden">${esc(t('hero.ctaGarden'))} <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <aside class="hero-panel" aria-label="${esc(t('hero.index'))}">
          <div class="panel-head"><span>${esc(t('hero.indexHead'))} // INDEX</span><b>6</b></div>
          <ol class="module-list">${mods}</ol>
          <div class="panel-foot"><span>${esc(t('hero.indexFootA'))} ${esc(p.archiveId || '')}</span><span class="ok">● ${esc(t('hero.online'))}</span></div>
        </aside>
      </div>`;
  }

  /* --------------------------------------------------------------- telemetry */
  function renderTelemetry() {
    const c = counts();
    const cells = [
      ['T-01', t('tele.notes'), c.notes, t('tele.notesSub')],
      ['T-02', t('tele.papers'), c.papers, t('tele.papersSub')],
      ['T-03', t('tele.queued'), c.queued, t('tele.queuedSub')],
      ['T-04', t('tele.critiques'), c.crits, t('tele.critiquesSub')],
    ];
    els.telemetry.innerHTML = `<div class="telemetry-grid">${cells.map(([id, label, val, sub]) => `
      <div class="t-cell">
        <div class="t-label"><span class="tid">${id}</span><span>${esc(label)}</span></div>
        <div class="t-value">${esc(fa(val))}<span class="unit">CNT</span></div>
        <div class="t-sub">${esc(sub)}</div>
      </div>`).join('')}</div>`;
  }

  /* ------------------------------------------------------------- section head */
  function secHead(id) {
    const sec = SECTIONS.find((s) => s.id === id);
    const info = t('sec.' + id);
    return `<div class="container">
      <header class="sec-head">
        <div class="sec-kicker"><span class="idx">${sec.idx}</span><span class="slash">/</span><span>${esc(info.sub)}</span><span class="slash">//</span><span class="tail">RAPEYTHVAN.ARCHIVE</span></div>
        <h2 class="sec-title">${esc(info.title)}</h2>
        <p class="sec-desc">${esc(info.desc)}</p>
      </header>`;
  }

  /* ------------------------------------------------------------------- vault */
  function proofChip(proof) {
    if (!proof) return '';
    const type = String(proof.type || 'pdf').toUpperCase();
    if (proof.url) {
      const href = String(proof.url).startsWith('http') || String(proof.url).startsWith('mailto:') ? proof.url : proof.url;
      return `<a class="chip chip-link" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(type)} ↗</a>`;
    }
    return `<span class="chip chip-off" title="${esc(t('vault.notAttached'))}">${esc(type)} —</span>`;
  }

  function meterHtml(level) {
    const lv = Math.max(0, Math.min(5, Number(level) || 0));
    return `<span class="meter" role="img" aria-label="${esc(t('vault.level'))} ${lv}/5">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= lv ? 'on' : ''}"></i>`).join('')}</span>`;
  }

  function renderVault() {
    const a = S.academic;
    const data = {
      achievements: a.achievements || [],
      skills: a.skills || [],
      papers: a.papers || [],
      coursework: a.coursework || [],
    };
    const tab = state.vaultTab;
    const items = data[tab] || [];
    const table = state.density === 'table';

    const tabsHtml = VAULT_TABS.map((id) => `<button type="button" role="tab" data-action="set-vault-tab" data-tab="${id}" aria-selected="${tab === id}">${esc(t('vault.tabs.' + id))}<span class="tab-count">${esc(fa((data[id] || []).length))}</span></button>`).join('');

    let body = '';
    if (!items.length) {
      body = `<div class="empty-state">${esc(t('vault.empty'))}</div>`;
    } else if (tab === 'achievements') {
      body = table ? tableWrap(`
        <table><thead><tr><th>ID</th><th>${esc(t('vault.titleCol'))}</th><th>${esc(t('vault.org'))}</th><th>${esc(t('vault.year'))}</th><th>${esc(t('vault.domain'))}</th><th>${esc(t('vault.status'))}</th><th>${esc(t('vault.proof'))}</th></tr></thead>
        <tbody>${items.map((x) => `<tr data-search-id="${esc(x.id)}">
          <td class="cell-id">${esc(String(x.id).toUpperCase())}</td>
          <td><span class="cell-title">${esc(L(x.title))}</span></td>
          <td>${esc(L(x.org))}</td><td class="cell-nowrap">${esc(L(x.year))}</td>
          <td>${esc(L(x.domain))}</td><td>${statusBadge(x.status)}</td><td>${proofChip(x.proof) || '—'}</td>
        </tr>`).join('')}</tbody></table>`) : `<div class="cards cards-vault">${items.map((x) => `
        <article class="card vault-card" data-search-id="${esc(x.id)}">
          <div class="card-top">${badge(String(x.id).toUpperCase(), 'badge-id')}${badge(L(x.year), 'badge-year')}<span class="card-id">ACH</span></div>
          <h3 class="card-title">${esc(L(x.title))}</h3>
          <p class="card-org">${esc(L(x.org))}</p>
          <p class="card-text">${esc(L(x.note))}</p>
          <div class="card-meta">${badge(L(x.domain), 'badge-domain')}${statusBadge(x.status)}</div>
          <div class="card-foot">${proofChip(x.proof)}</div>
        </article>`).join('')}</div>`;
    } else if (tab === 'skills') {
      body = table ? tableWrap(`
        <table><thead><tr><th>ID</th><th>${esc(t('vault.skill'))}</th><th>${esc(t('vault.domain'))}</th><th>${esc(t('vault.level'))}</th><th>${esc(t('vault.status'))}</th><th>${esc(t('vault.note'))}</th></tr></thead>
        <tbody>${items.map((x) => `<tr data-search-id="${esc(x.id)}">
          <td class="cell-id">${esc(String(x.id).toUpperCase())}</td>
          <td><span class="cell-title">${esc(L(x.name))}</span></td>
          <td>${esc(L(x.domain))}</td><td class="cell-nowrap">${meterHtml(x.level)} <span class="mono" style="font-size:12px;color:var(--muted)">${esc(x.level)}/5</span></td>
          <td>${statusBadge(x.status)}</td><td>${esc(L(x.note))}</td>
        </tr>`).join('')}</tbody></table>`) : `<div class="cards cards-vault">${items.map((x) => `
        <article class="card vault-card" data-search-id="${esc(x.id)}">
          <div class="card-top">${badge(String(x.id).toUpperCase(), 'badge-id')}${statusBadge(x.status)}</div>
          <h3 class="card-title">${esc(L(x.name))}</h3>
          <p class="card-org">${esc(L(x.domain))}</p>
          <div>${meterHtml(x.level)}</div>
          <p class="card-text">${esc(L(x.note))}</p>
          <div class="card-foot">${badge(L(x.domain), 'badge-domain')}</div>
        </article>`).join('')}</div>`;
    } else if (tab === 'papers') {
      body = table ? tableWrap(`
        <table><thead><tr><th>ID</th><th>${esc(t('vault.titleCol'))}</th><th>${esc(t('vault.year'))}</th><th>${esc(t('vault.venue'))}</th><th>${esc(t('vault.domain'))}</th><th>${esc(t('vault.status'))}</th><th>${esc(t('vault.proof'))}</th></tr></thead>
        <tbody>${items.map((x) => `<tr data-search-id="${esc(x.id)}">
          <td class="cell-id">${esc(String(x.id).toUpperCase())}</td>
          <td><span class="cell-title">${esc(L(x.title))}</span></td><td class="cell-nowrap">${esc(L(x.year))}</td>
          <td>${esc(L(x.venue))}</td><td>${esc(L(x.domain))}</td><td>${statusBadge(x.status)}</td>
          <td class="cell-nowrap">${[proofChip({ type: 'pdf', url: x.pdf }), proofChip({ type: 'doi', url: x.doi })].join(' ')}</td>
        </tr>`).join('')}</tbody></table>`) : `<div class="cards cards-vault">${items.map((x) => `
        <article class="card vault-card" data-search-id="${esc(x.id)}">
          <div class="card-top">${badge(String(x.id).toUpperCase(), 'badge-id')}${badge(L(x.year), 'badge-year')}${statusBadge(x.status)}</div>
          <h3 class="card-title">${esc(L(x.title))}</h3>
          <p class="card-org">${esc(L(x.venue))} · ${esc(L(x.domain))}</p>
          <p class="card-text">${esc(L(x.abstract))}</p>
          <div class="card-foot">${proofChip({ type: 'pdf', url: x.pdf })}${proofChip({ type: 'doi', url: x.doi })}</div>
        </article>`).join('')}</div>`;
    } else {
      body = table ? tableWrap(`
        <table><thead><tr><th>ID</th><th>${esc(t('vault.titleCol'))}</th><th>${esc(t('vault.term'))}</th><th>${esc(t('vault.institution'))}</th><th>${esc(t('vault.grade'))}</th><th>${esc(t('vault.status'))}</th></tr></thead>
        <tbody>${items.map((x) => `<tr data-search-id="${esc(x.id)}">
          <td class="cell-id">${esc(String(x.id).toUpperCase())}</td>
          <td><span class="cell-title">${esc(L(x.title))}</span></td><td class="cell-nowrap">${esc(L(x.term))}</td>
          <td>${esc(L(x.institution))}</td><td class="cell-nowrap">${esc(x.grade && x.grade !== '—' ? x.grade : '—')}</td><td>${statusBadge(x.status)}</td>
        </tr>`).join('')}</tbody></table>`) : `<div class="cards cards-vault">${items.map((x) => `
        <article class="card vault-card" data-search-id="${esc(x.id)}">
          <div class="card-top">${badge(String(x.id).toUpperCase(), 'badge-id')}${badge(L(x.term), 'badge-year')}${statusBadge(x.status)}</div>
          <h3 class="card-title">${esc(L(x.title))}</h3>
          <p class="card-org">${esc(L(x.institution))}</p>
          <div class="card-foot">${badge(L(x.term), 'badge-domain')}</div>
        </article>`).join('')}</div>`;
    }

    els.vault.className = 'section';
    els.vault.innerHTML = `${secHead('vault')}
      <div class="tabs" role="tablist" aria-label="${esc(t('sec.vault.title'))}">${tabsHtml}</div>
      <div role="tabpanel">${body}</div>
    </div>`;
    labelTables(els.vault);
  }

  function tableWrap(inner) { return `<div class="table-wrap">${inner}</div>`; }
  // Copy header labels onto body cells so stacked mobile tables keep their context.
  function labelTables(scope) {
    if (!scope) return;
    scope.querySelectorAll('.table-wrap table').forEach((tbl) => {
      const heads = [...tbl.querySelectorAll('thead th')].map((th) => th.textContent.trim());
      tbl.querySelectorAll('tbody tr').forEach((tr) => {
        [...tr.children].forEach((td, i) => {
          if (heads[i]) td.setAttribute('data-label', heads[i]);
        });
      });
    });
  }

  /* ---------------------------------------------------------------- projects */
  function renderProjects() {
    const items = (S.projects && S.projects.items) || [];
    const table = state.density === 'table';
    let body;
    if (!items.length) {
      body = `<div class="empty-state">${esc(t('vault.empty'))}</div>`;
    } else if (table) {
      body = tableWrap(`
        <table><thead><tr><th>${esc(t('proj.slotCol'))}</th><th>${esc(t('proj.titleCol'))}</th><th>${esc(t('proj.stack'))}</th><th>${esc(t('proj.repo'))}</th><th>${esc(t('proj.statusCol'))}</th></tr></thead>
        <tbody>${items.map((p, i) => {
          const title = L(p.title) || `${t('proj.slot')} ${String(i + 1).padStart(2, '0')}`;
          const stack = (p.stack || []).length ? p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join(' ') : `<span class="chip chip-off">—</span>`;
          const repo = p.repo ? `<a class="chip chip-link" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">REPO ↗</a>` : `<span class="chip chip-off">${esc(t('proj.queued'))} —</span>`;
          return `<tr data-search-id="${esc(p.id)}">
            <td class="cell-id">${esc(String(p.id).toUpperCase())}</td>
            <td><span class="cell-title">${esc(title)}</span><span class="cell-sub">${esc(L(p.summary))}</span></td>
            <td>${stack}</td><td>${repo}</td><td>${statusBadge(p.status)}</td>
          </tr>`;
        }).join('')}</tbody></table>`);
    } else {
      body = `<div class="cards cards-proj">${items.map((p, i) => {
        const hasTitle = !!(p.title && L(p.title));
        const title = hasTitle ? esc(L(p.title)) : `${esc(t('proj.slot'))} ${String(i + 1).padStart(2, '0')}`;
        const isQueued = p.status === 'queued';
        const stack = (p.stack || []).length
          ? p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join('')
          : '<span class="chip-empty" aria-hidden="true"></span><span class="chip-empty" aria-hidden="true"></span><span class="chip-empty" aria-hidden="true"></span>';
        return `<article class="card proj-card ${isQueued ? 'is-queued' : ''}" data-search-id="${esc(p.id)}">
          <div class="card-top">${badge(String(p.id).toUpperCase(), 'badge-id')}${statusBadge(p.status)}</div>
          <h3 class="proj-slot">${hasTitle ? title : `<span class="slot-en">${title}</span>`}${hasTitle ? '' : `<span class="q">// ${esc(t('proj.queued'))}</span>`}</h3>
          <p class="card-text">${esc(L(p.summary))}</p>
          <div class="slot-lines" aria-hidden="true"><i></i><i></i><i></i></div>
          <div class="proj-stack"><span class="lbl">${esc(t('proj.stack'))}</span>${stack}</div>
          <div class="card-foot">${p.repo && hasTitle ? `<a class="chip chip-link" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">REPO ↗</a>` : `<span class="chip chip-off">${esc(t('proj.repo'))} — ${esc(t('proj.queued'))}</span>`}</div>
        </article>`;
      }).join('')}</div>`;
    }

    els.projects.className = 'section';
    els.projects.innerHTML = `${secHead('projects')}
      <div class="lab-note"><span class="pill">${esc(t('proj.pill'))}</span><span>${t('proj.note')}</span></div>
      ${body}
    </div>`;
    labelTables(els.projects);
  }

  /* ------------------------------------------------------------------ garden */
  function renderGarden() {
    const all = visibleNotes();
    const coll = state.gardenCollection;
    const list = coll === 'all' ? all : all.filter((n) => n.collection === coll);
    const table = state.density === 'table';
    const selCount = [...state.selected].filter((id) => all.some((n) => n.id === id)).length;

    const collButtons = [['all', all.length]].concat(COLLECTIONS.map((c) => [c, all.filter((n) => n.collection === c).length]))
      .map(([id, n]) => `<li><button type="button" data-action="set-collection" data-collection="${id}" aria-pressed="${coll === id}"><span>${esc(id === 'all' ? t('garden.all') : collLabel(id))}</span><span class="rc">${esc(fa(n))}</span></button></li>`).join('');

    const legend = MATURITIES.map((m) => `<li><span class="g ${m}" aria-hidden="true">${MAT_GLYPH[m]}</span><span>${esc(maturityLabel(m))}</span><span class="rc">${esc(fa(all.filter((n) => n.maturity === m).length))}</span></li>`).join('');

    const rail = `<aside class="garden-rail" aria-label="${esc(t('sec.garden.title'))}">
      <div class="rail-block">
        <div class="rail-title"><span>${esc(t('garden.collections'))}</span><span class="c">${esc(fa(all.length))}</span></div>
        <ul class="rail-list">${collButtons}</ul>
      </div>
      <div class="rail-block">
        <div class="rail-title"><span>${esc(t('garden.maturity'))}</span></div>
        <ul class="legend">${legend}</ul>
      </div>
      <div class="rail-block">
        <label class="switch"><input type="checkbox" data-action="toggle-drafts" ${state.showDrafts ? 'checked' : ''}><span>${esc(t('garden.showDrafts'))}</span></label>
        <p class="rail-note">${esc(t('garden.draftsNote'))}</p>
      </div>
    </aside>`;

    let cards;
    if (!list.length) {
      cards = `<div class="empty-state">${esc(t('garden.empty'))}</div>`;
    } else if (table) {
      cards = tableWrap(`
        <table><thead><tr><th>${esc(t('garden.id'))}</th><th>${esc(t('garden.titleCol'))}</th><th>${esc(t('garden.collection'))}</th><th>${esc(t('garden.maturityCol'))}</th><th>${esc(t('garden.tags'))}</th><th>${esc(t('vault.status'))}</th><th></th></tr></thead>
        <tbody>${list.map((n) => {
          const on = state.selected.has(n.id);
          return `<tr data-search-id="${esc(n.id)}">
            <td class="cell-id">${esc(String(n.id).toUpperCase())}</td>
            <td><button class="link-btn cell-title" type="button" data-action="open-note" data-id="${esc(n.id)}">${esc(L(n.title))}</button><span class="cell-sub">${esc(L(n.summary))}</span></td>
            <td class="cell-nowrap">${esc(collLabel(n.collection))}</td>
            <td class="cell-nowrap">${maturityBadge(n.maturity)}</td>
            <td><div class="cell-tags">${(n.tags || []).map(tagHtml).join('')}</div></td>
            <td class="cell-nowrap">${n.status === 'draft' ? statusBadge('draft') : statusBadge('published')}</td>
            <td class="cell-nowrap"><button type="button" class="btn-select ${on ? 'is-on' : ''}" data-action="toggle-select" data-id="${esc(n.id)}" aria-pressed="${on}">${on ? '✓ ' + esc(t('garden.selected')) : '+ ' + esc(t('garden.selectNote'))}</button></td>
          </tr>`;
        }).join('')}</tbody></table>`);
    } else {
      cards = `<div class="cards cards-notes">${list.map((n) => {
        const on = state.selected.has(n.id);
        return `<article class="card note-card ${on ? 'is-selected' : ''}" data-search-id="${esc(n.id)}">
          <div class="card-top">${maturityBadge(n.maturity)}${badge(collLabel(n.collection), 'badge-domain')}${n.status === 'draft' ? statusBadge('draft') : ''}<span class="card-id">${esc(String(n.id).toUpperCase())}</span></div>
          <h3 class="note-title"><button class="link-btn" type="button" data-action="open-note" data-id="${esc(n.id)}">${esc(L(n.title))}</button></h3>
          <p class="card-text">${esc(L(n.summary))}</p>
          <div class="tag-row">${(n.tags || []).map(tagHtml).join('')}</div>
          <div class="card-foot note-foot">
            <span class="date">${esc(n.created || '')}</span>
            <button type="button" class="btn-select ${on ? 'is-on' : ''}" data-action="toggle-select" data-id="${esc(n.id)}" aria-pressed="${on}">${on ? '✓ ' + esc(t('garden.selected')) : '+ ' + esc(t('garden.selectNote'))}</button>
          </div>
        </article>`;
      }).join('')}</div>`;
    }

    const toolbar = `<div class="garden-toolbar">
      <span class="result-count">${esc(t('garden.resultCount')(fa(list.length)))}${selCount ? ' · ' + esc(t('garden.selectedCount')(fa(selCount))) : ''}</span>
      <div class="toolbar-actions">
        <button type="button" class="btn-ghost" data-action="clear-selection" ${selCount ? '' : 'disabled'}>${esc(t('garden.clear'))}</button>
        <button type="button" class="btn-acid" data-action="open-drawer" ${selCount ? '' : 'disabled'}>${esc(t('garden.compress'))}<span class="n">${esc(fa(selCount))}</span></button>
      </div>
    </div>`;

    els.garden.className = 'section';
    els.garden.innerHTML = `${secHead('garden')}
      <div class="garden-layout">${rail}
        <div class="garden-main">${toolbar}${cards}</div>
      </div>
    </div>`;
    labelTables(els.garden);
  }

  /* --------------------------------------------------------------- critiques */
  function relatedNoteChips(ids) {
    const map = noteIdx;
    const visible = new Set(visibleNotes().map((n) => n.id));
    const chips = (ids || []).map((id) => map.get(id)).filter((n) => n && visible.has(n.id))
      .map((n) => `<button type="button" class="chip" data-action="open-note" data-id="${esc(n.id)}">${esc(L(n.title))}</button>`);
    return chips.join('');
  }

  function renderCritiques() {
    const all = visibleCritiques();
    const kind = state.critiqueKind;
    const list = kind === 'all' ? all : all.filter((c) => c.kind === kind);
    const table = state.density === 'table';

    const chips = [['all', all.length]].concat(CRIT_KINDS.map((k) => [k, all.filter((c) => c.kind === k).length]))
      .map(([k, n]) => `<button type="button" data-action="set-kind" data-kind="${k}" aria-pressed="${kind === k}">${esc(k === 'all' ? t('crit.all') : kindLabel(k))}<span class="c">${esc(fa(n))}</span></button>`).join('');

    let body;
    if (!list.length) {
      body = `<div class="empty-state">${esc(t('crit.empty'))}</div>`;
    } else if (table) {
      body = tableWrap(`
        <table><thead><tr><th>ID</th><th>${esc(t('vault.titleCol'))}</th><th>${esc(t('crit.kind'))}</th><th>${esc(t('crit.year'))}</th><th>${esc(t('crit.rating'))}</th><th>${esc(t('crit.lenses'))}</th><th>${esc(t('crit.related'))}</th><th></th></tr></thead>
        <tbody>${list.map((c) => `<tr data-search-id="${esc(c.id)}">
          <td class="cell-id">${esc(String(c.id).toUpperCase())}</td>
          <td><button class="link-btn cell-title" type="button" data-action="open-critique" data-id="${esc(c.id)}">${esc(L(c.title))}</button>${L(c.title) !== c.originalTitle ? `<span class="cell-sub">${esc(c.originalTitle)}</span>` : ''}</td>
          <td class="cell-nowrap">${badge(kindLabel(c.kind), 'badge-kind')}</td>
          <td class="cell-nowrap">${esc(c.year)}</td>
          <td class="cell-nowrap mono" style="color:var(--acid);font-weight:700">${esc(Number(c.rating).toFixed(1))}</td>
          <td><div class="cell-tags">${(c.lenses || []).map((l) => `<span class="chip">${esc(L(l))}</span>`).join('')}</div></td>
          <td><div class="cell-tags">${relatedNoteChips(c.links)}</div></td>
          <td class="cell-nowrap"><button type="button" class="btn-select" data-action="open-critique" data-id="${esc(c.id)}">${esc(t('crit.open'))}</button></td>
        </tr>`).join('')}</tbody></table>`);
    } else {
      body = `<div class="cards cards-crit">${list.map((c) => `
        <article class="card crit-card" data-search-id="${esc(c.id)}">
          <div class="card-top">${badge(kindLabel(c.kind), 'badge-kind')}${badge(c.year, 'badge-year')}${ratingHtml(c.rating)}</div>
          <div>
            <h3 class="card-title"><button class="link-btn" type="button" data-action="open-critique" data-id="${esc(c.id)}">${esc(L(c.title))}</button></h3>
            ${L(c.title) !== c.originalTitle ? `<span class="crit-orig">${esc(c.originalTitle)}</span>` : ''}
          </div>
          <div class="tag-row">${(c.lenses || []).map((l) => `<span class="chip">${esc(L(l))}</span>`).join('')}</div>
          <ul class="takeaways">${(c.takeaways || []).map((k) => `<li>${esc(L(k))}</li>`).join('')}</ul>
          <div class="card-foot">
            <div class="related"><span class="related-lbl">${esc(t('crit.related'))}</span>${relatedNoteChips(c.links) || `<span class="chip chip-off">—</span>`}</div>
            <button type="button" class="btn-select" data-action="open-critique" data-id="${esc(c.id)}">${esc(t('crit.open'))}</button>
          </div>
        </article>`).join('')}</div>`;
    }

    els.critiques.className = 'section';
    els.critiques.innerHTML = `${secHead('critiques')}
      <div class="filter-chips" role="group" aria-label="${esc(t('crit.kind'))}">${chips}</div>
      ${body}
    </div>`;
    labelTables(els.critiques);
  }

  /* ----------------------------------------------------------------- contact */
  function renderContact() {
    const socials = visibleSocials();
    const email = socials.find((s) => s.id === 'email');
    const rows = socials.map((s, i) => {
      const isMail = String(s.url).startsWith('mailto:');
      return `<a class="sm-row" href="${esc(s.url)}" ${isMail ? '' : 'target="_blank" rel="noopener noreferrer"'}>
        <span class="n">S-${i + 1}</span>
        <span><span class="label">${esc(s.label)}</span><span class="handle">${esc(s.handle || s.url)}</span></span>
        <span class="arr" aria-hidden="true">↗</span>
      </a>`;
    }).join('');

    els.contact.className = 'section';
    els.contact.innerHTML = `${secHead('contact')}
      <div class="contact-grid">
        <div class="contact-main">
          <div class="contact-kicker">${esc(t('contact.kicker'))}</div>
          ${email ? `<a class="contact-email" href="${esc(email.url)}">${esc(email.handle)}<span class="arr" aria-hidden="true">↗</span></a>` : ''}
          <p class="contact-desc">${esc(t('contact.desc'))}</p>
        </div>
        <div class="social-matrix">
          <div class="sm-head"><span>${esc(t('contact.matrix'))}</span><span>${esc(fa(socials.length))}</span></div>
          ${rows}
        </div>
      </div>
    </div>`;
  }

  /* ------------------------------------------------------------------ footer */
  function renderFooter() {
    els.footer.innerHTML = `<div class="container footer-inner">
      <span><span class="acid">◈</span> ${esc(t('footer.rights'))}</span>
      <span>${esc(t('footer.note'))}</span>
      <span>${esc(t('footer.years'))}</span>
    </div>`;
  }

  /* ------------------------------------------------------------------ reader */
  function openReader(type, id) {
    state.reader = { type, id };
    closePalette();
    renderReader();
    lockScroll();
    const btn = els.reader.querySelector('.icon-btn');
    if (btn) btn.focus({ preventScroll: true });
  }
  function closeReader() {
    state.reader = null;
    renderReader();
    unlockScroll();
  }
  function renderReader() {
    const el = els.reader;
    if (!el) return;
    if (!state.reader) {
      el.classList.remove('open');
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = '';
      return;
    }
    const { type, id } = state.reader;
    let html = '';
    if (type === 'note') {
      const n = noteIdx.get(id);
      if (!n) { state.reader = null; renderReader(); return; }
      const sel = state.selected.has(n.id);
      const crits = critIdx ? new Map(visibleCritiques().map((c) => [c.id, c])) : new Map();
      const links = (n.links || []).map((cid) => crits.get(cid)).filter(Boolean);
      html = `<div class="reader-panel" role="document">
        <header class="reader-head">
          <div class="reader-meta"><span>${esc(t('reader.noteLabel'))}</span><span>//</span><span>${esc(String(n.id).toUpperCase())}</span>${maturityBadge(n.maturity)}${n.status === 'draft' ? statusBadge('draft') : ''}</div>
          <button class="icon-btn" type="button" data-action="close-reader" aria-label="${esc(t('close'))}">✕</button>
        </header>
        <div class="reader-body">
          <h2>${esc(L(n.title))}</h2>
          <div class="reader-sub"><span>${esc(collLabel(n.collection))}</span><span>${esc(t('garden.created'))} ${esc(n.created || '')}</span></div>
          <p class="reader-text">${esc(L(n.body))}</p>
          <div class="tag-row">${(n.tags || []).map(tagHtml).join('')}</div>
          ${links.length ? `<div class="reader-related"><span class="related-lbl">${esc(t('reader.relatedCrit'))}</span><div class="related">${links.map((c) => `<button type="button" class="chip" data-action="open-critique" data-id="${esc(c.id)}">${esc(L(c.title))} ↗</button>`).join('')}</div></div>` : ''}
        </div>
        <footer class="reader-foot">
          <button type="button" class="btn-select ${sel ? 'is-on' : ''}" data-action="toggle-select" data-id="${esc(n.id)}" aria-pressed="${sel}">${sel ? '✓ ' + esc(t('garden.selected')) : '+ ' + esc(t('garden.selectNote'))}</button>
          <button type="button" class="btn-ghost" data-action="copy-link" data-url="${esc(location.origin + location.pathname + '#note-' + n.id)}">${esc(state.lang === 'fa' ? 'کپی پیوند' : 'Copy link')}</button>
          <span class="hint">${esc(t('reader.hint'))}</span>
        </footer>
      </div>`;
    } else {
      const c = critIdx.get(id);
      if (!c) { state.reader = null; renderReader(); return; }
      html = `<div class="reader-panel" role="document">
        <header class="reader-head">
          <div class="reader-meta"><span>${esc(t('reader.critLabel'))}</span><span>//</span><span>${esc(String(c.id).toUpperCase())}</span>${badge(kindLabel(c.kind), 'badge-kind')}</div>
          <button class="icon-btn" type="button" data-action="close-reader" aria-label="${esc(t('close'))}">✕</button>
        </header>
        <div class="reader-body">
          <h2>${esc(L(c.title))}</h2>
          <div class="reader-sub"><span>${esc(c.originalTitle || '')}</span><span>${esc(c.year)}</span></div>
          <div class="reader-rating-row">${ratingHtml(c.rating)}<div class="tag-row">${(c.lenses || []).map((l) => `<span class="chip">${esc(L(l))}</span>`).join('')}</div></div>
          <div><div class="related-lbl" style="margin-bottom:6px">${esc(t('crit.takeaways'))}</div><ul class="takeaways">${(c.takeaways || []).map((k) => `<li>${esc(L(k))}</li>`).join('')}</ul></div>
          <p class="reader-text">${esc(L(c.body))}</p>
          <div class="reader-related"><span class="related-lbl">${esc(t('reader.relatedNotes'))}</span><div class="related">${relatedNoteChips(c.links) || `<span class="chip chip-off">—</span>`}</div></div>
        </div>
        <footer class="reader-foot"><button type="button" class="btn-ghost" data-action="copy-link" data-url="${esc(location.origin + location.pathname + '#critique-' + c.id)}">${esc(state.lang === 'fa' ? 'کپی پیوند' : 'Copy link')}</button><span class="hint">${esc(t('reader.hint'))}</span></footer>
      </div>`;
    }
    el.innerHTML = html;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
  }

  /* -------------------------------------------------------------- palette */
  function buildSearchItems() {
    const items = [];
    const push = (group, type, title, sub, hay, action) => {
      items.push({ group, type, title, sub: sub || '', hay: String(hay || '').toLowerCase(), action });
    };
    SECTIONS.forEach((s) => {
      const title = t('sec.' + s.id + '.title');
      push('sections', 'SEC', title, s.idx, `${title} ${s.id} ${t('sec.' + s.id + '.sub')} ${t('nav.' + s.id)}`, { type: 'section', target: s.id });
    });
    const a = S.academic || {};
    (a.achievements || []).forEach((x) => push('achievements', 'ACH', L(x.title), L(x.domain), `${x.title.fa} ${x.title.en} ${L(x.org)} ${L(x.note)} ${x.id}`, { type: 'focus', section: 'vault', tab: 'achievements', target: x.id }));
    (a.skills || []).forEach((x) => push('skills', 'SKL', L(x.name), L(x.domain), `${x.name.fa} ${x.name.en} ${L(x.domain)} ${L(x.note)} ${x.id}`, { type: 'focus', section: 'vault', tab: 'skills', target: x.id }));
    (a.papers || []).forEach((x) => push('papers', 'PAP', L(x.title), L(x.year), `${x.title.fa} ${x.title.en} ${L(x.abstract)} ${L(x.domain)} ${x.id}`, { type: 'focus', section: 'vault', tab: 'papers', target: x.id }));
    (a.coursework || []).forEach((x) => push('coursework', 'CRS', L(x.title), L(x.term), `${x.title.fa} ${x.title.en} ${L(x.institution)} ${x.id}`, { type: 'focus', section: 'vault', tab: 'coursework', target: x.id }));
    ((S.projects && S.projects.items) || []).forEach((p, i) => {
      const title = L(p.title) || `${t('proj.slot')} ${String(i + 1).padStart(2, '0')}`;
      push('projects', 'PRJ', title, statusLabel(p.status), `${title} ${p.title.fa} ${p.title.en} ${L(p.summary)} ${(p.stack || []).join(' ')} ${p.id}`, { type: 'focus', section: 'projects', target: p.id });
    });
    visibleNotes().forEach((n) => push('notes', 'NOTE', L(n.title), collLabel(n.collection), `${n.title.fa} ${n.title.en} ${n.summary.fa} ${n.summary.en} ${(n.tags || []).join(' ')} ${n.id}`, { type: 'note', id: n.id }));
    visibleCritiques().forEach((c) => push('critiques', 'CRIT', L(c.title), kindLabel(c.kind), `${c.title.fa} ${c.title.en} ${c.originalTitle} ${(c.takeaways || []).map(L).join(' ')} ${(c.lenses || []).map(L).join(' ')} ${c.id}`, { type: 'critique', id: c.id }));
    return items;
  }

  function paletteItemsFor(query) {
    const all = buildSearchItems();
    const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const filtered = tokens.length ? all.filter((it) => tokens.every((tk) => it.hay.includes(tk))) : all;
    const order = ['sections', 'notes', 'critiques', 'papers', 'achievements', 'skills', 'coursework', 'projects'];
    const groups = new Map();
    filtered.forEach((it) => { if (!groups.has(it.group)) groups.set(it.group, []); groups.get(it.group).push(it); });
    const flat = [];
    let html = '';
    order.forEach((g) => {
      const arr = groups.get(g);
      if (!arr || !arr.length) return;
      const limited = tokens.length ? arr.slice(0, 12) : arr.slice(0, g === 'sections' ? 12 : 5);
      const start = flat.length;
      limited.forEach((it) => flat.push(it));
      html += `<div class="pal-group"><div class="pal-group-head"><span>${esc(t('palette.' + g))}</span><span class="gc">${esc(fa(arr.length))}</span></div>${limited.map((it) => {
        const idx = flat.length - 1;
        return `<button type="button" class="pal-item" role="option" id="pal-item-${idx}" data-pal-index="${idx}" data-action="pal-run" aria-selected="${idx === state.palette.active}">
          <span class="p-type">${esc(it.type)}</span><span class="p-title">${esc(it.title)}</span>${it.sub ? `<span class="p-sub">${esc(it.sub)}</span>` : ''}
        </button>`;
        }).join('')}</div>`;
      void start;
    });
    if (!flat.length) html = `<div class="pal-empty">${esc(t('searchEmpty'))}</div>`;
    return { flat, html };
  }

  function renderPaletteResults() {
    const { flat, html } = paletteItemsFor(state.palette.input);
    state.palette.results = flat;
    if (state.palette.active >= flat.length) state.palette.active = 0;
    const box = $('#palette-results');
    if (!box) return;
    box.innerHTML = html;
    box.querySelectorAll('.pal-item').forEach((b) => b.classList.toggle('is-active', Number(b.dataset.palIndex) === state.palette.active));
    const activeEl = box.querySelector('.pal-item.is-active');
    if (activeEl && activeEl.scrollIntoView) activeEl.scrollIntoView({ block: 'nearest' });
    updatePaletteAria($('#palette-input'));
  }

  function openPalette() {
    if (!els.palette) return;
    paletteReturnFocus = document.activeElement;
    state.palette.open = true;
    state.palette.active = 0;
    state.palette.input = '';
    els.palette.innerHTML = `<div class="palette-panel" role="document">
      <div class="palette-input-row">
        <span class="ico" aria-hidden="true">⌕</span>
        <input id="palette-input" type="search" autocomplete="off" spellcheck="false" placeholder="${esc(t('searchPlaceholder'))}" aria-label="${esc(t('search'))}" role="combobox" aria-autocomplete="list" aria-controls="palette-results" aria-expanded="true">
        <kbd>ESC</kbd>
      </div>
      <div class="palette-results" id="palette-results" role="listbox"></div>
      <div class="palette-foot">${t('searchFoot').map((s) => `<span>${esc(s)}</span>`).join('')}</div>
    </div>`;
    els.palette.classList.add('open');
    els.palette.setAttribute('aria-hidden', 'false');
    lockScroll();
    const input = $('#palette-input');
    input.addEventListener('input', () => {
      state.palette.input = input.value;
      state.palette.active = 0;
      renderPaletteResults();
      updatePaletteAria(input);
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') e.preventDefault();
    });
    renderPaletteResults();
    updatePaletteAria(input);
    input.focus();
  }

  function updatePaletteAria(input) {
    if (!input) return;
    const active = state.palette.results[state.palette.active];
    if (active && state.palette.results.length) input.setAttribute('aria-activedescendant', `pal-item-${state.palette.active}`);
    else input.removeAttribute('aria-activedescendant');
  }

  function closePalette() {
    if (!state.palette.open) return;
    state.palette.open = false;
    els.palette.classList.remove('open');
    els.palette.setAttribute('aria-hidden', 'true');
    els.palette.innerHTML = '';
    unlockScroll();
    if (paletteReturnFocus && paletteReturnFocus.focus) paletteReturnFocus.focus({ preventScroll: true });
    paletteReturnFocus = null;
  }

  function movePalette(delta) {
    const n = state.palette.results.length;
    if (!n) return;
    state.palette.active = (state.palette.active + delta + n) % n;
    renderPaletteResults();
  }

  function runPaletteItem(index) {
    const it = state.palette.results[index];
    if (!it) return;
    closePalette();
    const a = it.action;
    if (a.type === 'note') { openReader('note', a.id); return; }
    if (a.type === 'critique') { openReader('critique', a.id); return; }
    if (a.type === 'section') { flashEl(document.getElementById(a.target)); scrollToEl(a.target); return; }
    if (a.type === 'focus') {
      if (a.section === 'vault' && a.tab) { state.vaultTab = a.tab; renderVault(); }
      const el = document.querySelector(`[data-search-id="${(window.CSS && CSS.escape) ? CSS.escape(a.target) : a.target}"]`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        flashEl(el);
      } else {
        scrollToEl(a.section);
      }
    }
  }

  /* ------------------------------------------------------------- synthesis */
  function today() { return new Date().toISOString().slice(0, 10); }
  function defaultDraftTitle() { return t('syn.draftName')(fa(today())); }
  function currentDraftTitle() { return (state.draftTitle != null && state.draftTitle.trim()) ? state.draftTitle.trim() : defaultDraftTitle(); }

  function selectedNotes() {
    const vis = visibleNotes();
    const ids = new Set(vis.map((n) => n.id));
    return vis.filter((n) => state.selected.has(n.id) && ids.has(n.id));
  }

  function buildSynthesis() {
    const lang = state.lang;
    const sel = selectedNotes();
    if (!sel.length) return null;
    const groups = COLLECTIONS.map((cid) => ({ cid, items: sel.filter((n) => n.collection === cid) })).filter((g) => g.items.length);
    const tagCount = {};
    sel.forEach((n) => (n.tags || []).forEach((tg) => { tagCount[tg] = (tagCount[tg] || 0) + 1; }));
    const topTags = Object.entries(tagCount).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map((e) => e[0]);
    const names = groups.map((g) => collLabel(g.cid));
    const sep = lang === 'fa' ? '، ' : ', ';
    const summaries = sel.map((n) => {
      const s = String(L(n.summary) || '').trim();
      return /[.!?؟…]$/.test(s) ? s : s + (lang === 'fa' ? '۔' : '.');
    }).join(' ');
    const tagsShown = topTags.slice(0, 3).join(sep);

    const nFa = fa(sel.length), gFa = fa(groups.length);
    const abstract = lang === 'fa'
      ? `این پیش‌نویس ${nFa} یادداشت را از ${gFa} مجموعه (${names.join(sep)}) گرد هم می‌آورد. ${summaries} کنار هم، این یادداشت‌ها خطی پیوسته از ${tagsShown} می‌سازند و یک پرسش مشترک را پیش می‌کشند: چگونه می‌توان این ایده‌ها را در یک چارچوب واحد کنار هم نشاند؟`
      : `This draft synthesizes ${sel.length} ${sel.length === 1 ? 'note' : 'notes'} across ${groups.length} ${groups.length === 1 ? 'collection' : 'collections'} (${names.join(sep)}). ${summaries} Read together, these notes trace a line through ${tagsShown} and raise one shared question: how can these ideas be brought into a single framework?`;

    const sections = groups.map((g, gi) => ({
      no: `${gi + 1}`,
      heading: collLabel(g.cid),
      items: g.items.map((n) => ({
        title: L(n.title),
        meta: `${maturityLabel(n.maturity)} · ${String(n.id).toUpperCase()} · ${n.created || ''}`,
        gist: firstSentence(L(n.body)),
      })),
    }));

    const synthesisText = lang === 'fa'
      ? `رشتهٔ مشترک این ${nFa} یادداشت، کلیدواژه‌های ${topTags.slice(0, 3).map((x) => '#' + x).join(' ')} است. برای تبدیل این طرح به مقاله، هر بخش را با یک پرسش محوری آغاز کن، یادداشت‌های هم‌موضوع را زیر آن بیاور و برای هر ادعا یک شاهد، مثال یا منبع مشخص کن.`
      : `The shared thread across these ${sel.length} ${sel.length === 1 ? 'note' : 'notes'} is ${topTags.slice(0, 3).map((x) => '#' + x).join(' ')}. To turn this outline into a paper, open each section with a central question, place the related notes under it, and attach evidence, an example or a source to every claim.`;

    const questions = [];
    if (sel.length >= 2) {
      questions.push(lang === 'fa' ? `چگونه «${L(sel[0].title)}» به «${L(sel[1].title)}» وصل می‌شود؟` : `How does "${L(sel[0].title)}" connect to "${L(sel[1].title)}"?`);
    }
    if (groups.length >= 2) {
      const a = groups[0].items[0], b = groups[1].items[0];
      questions.push(lang === 'fa' ? `چه ایدهٔ مشترکی میان «${L(a.title)}» و «${L(b.title)}» وجود دارد؟` : `What shared idea sits between "${L(a.title)}" and "${L(b.title)}"?`);
    } else {
      questions.push(lang === 'fa' ? 'کدام‌یک از این یادداشت‌ها هنوز بذر است و باید به جوانه یا همیشه‌سبز تبدیل شود؟' : 'Which of these notes is still a seed and should grow into a seedling or evergreen?');
    }
    questions.push(lang === 'fa' ? 'کدام ادعا در این یادداشت‌ها به شاهد، مثال یا منبع نیاز دارد؟' : 'Which claim across these notes needs evidence, an example or a source?');

    const refs = sel.map((n) => ({ id: String(n.id).toUpperCase(), meta: `${collLabel(n.collection)} · ${maturityLabel(n.maturity)} · ${n.created || ''}`, title: L(n.title) }));

    return { abstract, sections, synthesisText, questions, keywords: topTags, refs, count: sel.length, groups: groups.length };
  }

  function markdownFrom(draft, title) {
    const lang = state.lang;
    const lines = [];
    lines.push(`# ${title}`, '');
    lines.push(`> SYNTHESIS DRAFT // RAPEYTHVAN — ${today()}`, '');
    lines.push(`## ${t('syn.abstract')}`, '', draft.abstract, '');
    lines.push(`## ${t('syn.outline')}`, '');
    draft.sections.forEach((s) => {
      lines.push(`### ${s.no}. ${s.heading}`, '');
      s.items.forEach((it) => {
        lines.push(`- **${it.title}** — _${it.meta}_`);
        if (it.gist) lines.push(`  ${it.gist}`);
      });
      lines.push('');
    });
    lines.push(`## ${t('syn.synthesis')}`, '', draft.synthesisText, '');
    lines.push(`## ${t('syn.questions')}`, '');
    draft.questions.forEach((q, i) => lines.push(`${i + 1}. ${q}`));
    lines.push('');
    lines.push(`## ${t('syn.keywords')}`, '', draft.keywords.map((k) => '#' + k).join(' '), '');
    lines.push(`## ${t('syn.references')}`, '');
    draft.refs.forEach((r) => lines.push(`- [${r.id}] ${r.title} — ${r.meta}`));
    lines.push('');
    void lang;
    return lines.join('\n');
  }

  function renderDrawer() {
    const el = els.drawer;
    if (!el) return;
    el.classList.toggle('open', state.drawerOpen);
    el.setAttribute('aria-hidden', state.drawerOpen ? 'false' : 'true');
    document.body.classList.toggle('drawer-open', state.drawerOpen);
    if (!state.drawerOpen) { el.innerHTML = ''; return; }

    const draft = buildSynthesis();
    const title = currentDraftTitle();
    const draftTitleVal = state.draftTitle != null ? state.draftTitle : defaultDraftTitle();
    let body = '';
    if (!draft) {
      body = `<div class="empty-state">${esc(t('syn.empty'))}</div>`;
    } else {
      const outline = draft.sections.map((s) => `<li class="ol-sec">
        <div class="ol-sec-head"><span class="no">${esc(s.no)}.</span><span>${esc(s.heading)}</span></div>
        <ul class="ol-items">${s.items.map((it) => `<li class="ol-item">
          <div class="ol-item-title">${esc(it.title)}</div>
          ${it.gist ? `<div class="ol-item-gist">${esc(it.gist)}</div>` : ''}
          <div class="ol-item-meta">${esc(it.meta)}</div>
        </li>`).join('')}</ul>
      </li>`).join('');
      body = `<div class="drawer-note">${esc(t('syn.note'))}</div>
        <label class="field"><span>${esc(t('syn.fieldTitle'))}</span><input id="draft-title" type="text" value="${esc(draftTitleVal)}" autocomplete="off"></label>
        <section><h3 class="draft-h">${esc(t('syn.abstract'))}</h3><p class="draft-p">${esc(draft.abstract)}</p></section>
        <section><h3 class="draft-h">${esc(t('syn.outline'))}</h3><ol class="ol-list">${outline}</ol></section>
        <section><h3 class="draft-h">${esc(t('syn.synthesis'))}</h3><p class="draft-p">${esc(draft.synthesisText)}</p></section>
        <section><h3 class="draft-h">${esc(t('syn.questions'))}</h3><ol class="q-list">${draft.questions.map((q) => `<li>${esc(q)}</li>`).join('')}</ol></section>
        <section><h3 class="draft-h">${esc(t('syn.keywords'))}</h3><div class="tag-row">${draft.keywords.map(tagHtml).join('')}</div></section>
        <section><h3 class="draft-h">${esc(t('syn.references'))}</h3><ul class="ref-list">${draft.refs.map((r) => `<li><span class="rid">[${esc(r.id)}]</span><span>${esc(r.title)} — ${esc(r.meta)}</span></li>`).join('')}</ul></section>`;
    }

    el.innerHTML = `<header class="drawer-head">
        <div><div class="drawer-kicker">${esc(t('syn.kicker'))}</div><h2>${esc(title)}</h2></div>
        <button class="icon-btn" type="button" data-action="close-drawer" aria-label="${esc(t('close'))}">✕</button>
      </header>
      <div class="drawer-body">${body}</div>
      <footer class="drawer-foot">
        <button type="button" class="btn-acid" data-action="copy-draft" ${draft ? '' : 'disabled'}>${esc(t('syn.copy'))}</button>
        <button type="button" class="btn-ghost" data-action="download-draft" ${draft ? '' : 'disabled'}>${esc(t('syn.download'))}</button>
      </footer>`;
  }

  function openDrawer() {
    if (!selectedNotes().length) return;
    drawerReturnFocus = document.activeElement;
    state.drawerOpen = true;
    renderDrawer();
    lockScroll();
    const btn = els.drawer.querySelector('.icon-btn');
    if (btn) btn.focus({ preventScroll: true });
  }
  function closeDrawer() {
    state.drawerOpen = false;
    renderDrawer();
    unlockScroll();
    if (drawerReturnFocus && drawerReturnFocus.focus) drawerReturnFocus.focus({ preventScroll: true });
    drawerReturnFocus = null;
  }

  function renderMobileNav() {
    if (!els.mobileNav) return;
    const items = [['identity', t('nav.identity')]].concat(SECTIONS.map((s) => [s.id, t('nav.' + s.id)]));
    els.mobileNav.innerHTML = `
      <div class="mobile-nav-panel" role="document">
        <header class="mobile-nav-head">
          <div class="brand-lockup"><span>[ ${esc(String((S.profile && S.profile.brand) || 'Rapeythvan').toUpperCase())} ]</span></div>
          <button class="icon-btn" type="button" data-action="close-mobile-nav" aria-label="${esc(t('close'))}">✕</button>
        </header>
        <nav aria-label="${esc(t('hero.index'))}">
          <ul class="mobile-nav-list">
            ${items.map(([id, label]) => `<li><a href="#${id}" data-nav="${id}" data-action="close-mobile-nav">${esc(label)}</a></li>`).join('')}
          </ul>
        </nav>
      </div>`;
  }

  function openMobileNav() {
    if (!els.mobileNav) return;
    state.mobileNavOpen = true;
    renderMobileNav();
    els.mobileNav.classList.add('open');
    els.mobileNav.setAttribute('aria-hidden', 'false');
    if (els.mobileNavScrim) {
      els.mobileNavScrim.classList.add('open');
      els.mobileNavScrim.setAttribute('aria-hidden', 'false');
    }
    lockScroll();
    const toggle = document.querySelector('.mobile-nav-toggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    const first = els.mobileNav.querySelector('a, button');
    if (first) first.focus({ preventScroll: true });
  }

  function closeMobileNav(restoreFocus = true) {
    if (!state.mobileNavOpen) return;
    state.mobileNavOpen = false;
    if (els.mobileNav) {
      els.mobileNav.classList.remove('open');
      els.mobileNav.setAttribute('aria-hidden', 'true');
    }
    if (els.mobileNavScrim) {
      els.mobileNavScrim.classList.remove('open');
      els.mobileNavScrim.setAttribute('aria-hidden', 'true');
    }
    unlockScroll();
    const toggle = document.querySelector('.mobile-nav-toggle');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      if (restoreFocus) toggle.focus({ preventScroll: true });
    }
  }

  async function copyLink(url) {
    if (!url) return;
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        ok = true;
      }
    } catch (_) { ok = false; }
    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      document.body.removeChild(ta);
    }
    toast(ok ? (state.lang === 'fa' ? 'پیوند کپی شد' : 'Link copied') : (state.lang === 'fa' ? 'کپی نشد' : 'Copy failed'));
  }

  async function copyDraft() {
    const draft = buildSynthesis();
    if (!draft) return;
    const md = markdownFrom(draft, currentDraftTitle());
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(md);
        ok = true;
      }
    } catch (_) { ok = false; }
    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = md;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      document.body.removeChild(ta);
    }
    toast(ok ? t('syn.copied') : t('syn.copy'));
  }

  function downloadDraft() {
    const draft = buildSynthesis();
    if (!draft) return;
    const md = markdownFrom(draft, currentDraftTitle());
    const slug = (currentDraftTitle().toLowerCase().replace(/[^\w\u0600-\u06FF-]+/g, '-').replace(/^-+|-+$/g, '') || 'synthesis-draft').slice(0, 48);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    toast(t('syn.downloaded'));
  }

  /* --------------------------------------------------------------- mutations */
  function toggleSelect(id) {
    if (!id) return;
    if (state.selected.has(id)) state.selected.delete(id);
    else state.selected.add(id);
    renderGarden();
    renderReader();
    renderDrawer();
  }
  function clearSelection() {
    state.selected.clear();
    state.draftTitle = null;
    renderGarden();
    renderReader();
    renderDrawer();
  }
  function setShowDrafts(on) {
    state.showDrafts = !!on;
    if (!state.showDrafts) {
      const drafts = (S.notes || []).filter((n) => n.status === 'draft').map((n) => n.id);
      drafts.forEach((id) => state.selected.delete(id));
    }
    renderAll();
  }
  function setLang(lang) {
    if (lang !== 'fa' && lang !== 'en') return;
    if (state.lang === lang) return;
    state.lang = lang;
    state.draftTitle = null;
    savePref('rapeythvan.lang', lang);
    closePalette();
    applyDocumentLang();
    renderAll();
  }
  function setDensity(d) {
    if (d !== 'grid' && d !== 'table') return;
    if (state.density === d) return;
    state.density = d;
    document.body.dataset.density = d;
    savePref('rapeythvan.density', d);
    renderAll();
  }
  function applyDocumentLang() {
    const root = document.documentElement;
    root.lang = state.lang;
    root.dir = state.lang === 'fa' ? 'rtl' : 'ltr';
    document.title = state.lang === 'fa'
      ? 'رپیتوان — یگانه موسویان | آرشیو شخصی'
      : 'Rapeythvan — Yeganeh Mousavian | Personal Archive';
  }

  /* ----------------------------------------------------------------- render */
  function renderAll() {
    if (!S.profile) return;
    document.body.dataset.density = state.density;
    renderTopbar();
    renderHero();
    renderTelemetry();
    renderVault();
    renderProjects();
    renderGarden();
    renderCritiques();
    renderContact();
    renderFooter();
    renderReader();
    renderDrawer();
  }

  /* ---------------------------------------------------------------- scrollspy */
  let spyObserver = null;
  function initSpy() {
    if (!('IntersectionObserver' in window)) return;
    const ids = ['identity'].concat(SECTIONS.map((s) => s.id));
    const targets = ids.map((id) => document.getElementById(id)).filter(Boolean);
    spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const id = en.target.id;
        if (state.activeSection === id) return;
        state.activeSection = id;
        document.querySelectorAll('[data-nav]').forEach((a) => {
          a.classList.toggle('active', a.dataset.nav === id && a.closest('.nav'));
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    targets.forEach((el) => spyObserver.observe(el));
  }

  /* ------------------------------------------------------------- scroll lock */
  let scrollLocks = 0;
  let previousBodyOverflow = '';
  let paletteReturnFocus = null;
  let drawerReturnFocus = null;
  function lockScroll() {
    if (scrollLocks === 0) previousBodyOverflow = document.body.style.overflow;
    scrollLocks += 1;
    document.body.style.overflow = 'hidden';
  }
  function unlockScroll() {
    scrollLocks = Math.max(0, scrollLocks - 1);
    if (scrollLocks === 0) document.body.style.overflow = previousBodyOverflow;
  }

  /* ------------------------------------------------------------------ events */
  function isTypingTarget(target) {
    if (!target) return false;
    const tag = target.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
  }

  function bindEvents() {
    document.addEventListener('click', (e) => {
      if (e.target === els.palette) { closePalette(); return; }
      if (e.target === els.reader) { closeReader(); return; }
      if (e.target === els.scrim) { closeDrawer(); return; }
      if (e.target === els.mobileNavScrim) { closeMobileNav(); return; }
      const el = e.target.closest('[data-action]');
      if (!el) return;
      const act = el.dataset.action;
      switch (act) {
        case 'set-lang': setLang(el.dataset.lang); break;
        case 'set-density': setDensity(el.dataset.density); break;
        case 'open-palette': openPalette(); break;
        case 'pal-run': runPaletteItem(Number(el.dataset.palIndex)); break;
        case 'open-note': openReader('note', el.dataset.id); break;
        case 'open-critique': openReader('critique', el.dataset.id); break;
        case 'close-reader': closeReader(); break;
        case 'toggle-select': toggleSelect(el.dataset.id); break;
        case 'clear-selection': clearSelection(); break;
        case 'open-drawer': openDrawer(); break;
        case 'close-drawer': closeDrawer(); break;
        case 'open-mobile-nav': openMobileNav(); break;
        case 'close-mobile-nav': closeMobileNav(); break;
        case 'copy-draft': copyDraft(); break;
        case 'copy-link': copyLink(el.dataset.url); break;
        case 'download-draft': downloadDraft(); break;
        case 'set-vault-tab': state.vaultTab = el.dataset.tab; renderVault(); break;
        case 'set-collection': state.gardenCollection = el.dataset.collection; renderGarden(); break;
        case 'set-kind': state.critiqueKind = el.dataset.kind; renderCritiques(); break;
        default: break;
      }
    });

    document.addEventListener('change', (e) => {
      if (e.target && e.target.matches && e.target.matches('[data-action="toggle-drafts"]')) {
        setShowDrafts(e.target.checked);
      }
    });

    document.addEventListener('input', (e) => {
      if (e.target && e.target.id === 'draft-title') state.draftTitle = e.target.value;
    });

    document.addEventListener('keydown', (e) => {
      const isK = (e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey);
      if (isK) {
        e.preventDefault();
        if (state.palette.open) closePalette(); else openPalette();
        return;
      }
      if (state.mobileNavOpen) {
        if (e.key === 'Escape') { e.preventDefault(); closeMobileNav(); return; }
        if (e.key === 'Tab') {
          const focusables = els.mobileNav.querySelectorAll('a, button, input, [tabindex]:not([tabindex="-1"])');
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
          return;
        }
      }
      if (e.key === 'Escape') {
        if (state.palette.open) { closePalette(); return; }
        if (state.reader) { closeReader(); return; }
        if (state.drawerOpen) { closeDrawer(); return; }
      }
      if (state.palette.open) {
        if (e.key === 'ArrowDown') { e.preventDefault(); movePalette(1); return; }
        if (e.key === 'ArrowUp') { e.preventDefault(); movePalette(-1); return; }
        if (e.key === 'Enter') { e.preventDefault(); runPaletteItem(state.palette.active); return; }
      }
      if (e.key === '/' && !state.palette.open && !state.reader && !isTypingTarget(e.target)) {
        e.preventDefault();
        openPalette();
      }
    });
  }

  /* -------------------------------------------------------------------- boot */
  async function fetchJSON(url) {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    return res.json();
  }

  async function init() {
    els.topbar = $('#topbar');
    els.identity = $('#identity');
    els.telemetry = $('#telemetry');
    els.vault = $('#vault');
    els.projects = $('#projects');
    els.garden = $('#garden');
    els.critiques = $('#critiques');
    els.contact = $('#contact');
    els.footer = $('#footer');
    els.drawer = $('#drawer');
    els.scrim = $('#drawer-scrim');
    els.mobileNav = $('#mobile-nav');
    els.mobileNavScrim = $('#mobile-nav-scrim');
    els.reader = $('#reader');
    els.palette = $('#palette');
    els.toast = $('#toast');
    els.boot = $('#boot');

    loadPrefs();
    bindEvents();

    try {
      const [profile, academic, projects, notes, critiques] = await Promise.all([
        fetchJSON('data/profile.json'),
        fetchJSON('data/academic.json'),
        fetchJSON('data/projects.json'),
        fetchJSON('data/notes.json'),
        fetchJSON('data/critiques.json'),
      ]);
      S.profile = profile;
      S.academic = academic;
      S.projects = projects;
      S.notes = notes;
      S.critiques = critiques;
    } catch (err) {
      if (els.boot) {
        els.boot.classList.add('error');
        const txt = els.boot.querySelector('.boot-text');
        if (txt) txt.textContent = 'DATA LOAD FAILED — SERVE THIS FOLDER OVER HTTP (e.g. npm start)';
      }
      // eslint-disable-next-line no-console
      console.error(err);
      return;
    }

    noteIdx = new Map(S.notes.map((n) => [n.id, n]));
    critIdx = new Map(S.critiques.map((c) => [c.id, c]));

    applyDocumentLang();
    renderAll();
    initSpy();

    if (els.boot) {
      els.boot.classList.add('hidden');
      setTimeout(() => { if (els.boot && els.boot.parentNode) els.boot.parentNode.removeChild(els.boot); }, 500);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
