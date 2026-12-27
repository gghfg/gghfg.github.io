/* Bob 的小站 · 交互脚本
   深浅主题、移动端导航、头栏滚动状态与文章阅读进度。 */
(() => {
  'use strict';

  const root = document.documentElement;
  const storageKey = 'bob-site-theme';
  const header = document.getElementById('siteHeader');
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  // -----------------------------------------------------------------------
  // 深浅主题
  // -----------------------------------------------------------------------

  function currentTheme() {
    return root.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function syncThemeUi() {
    const dark = currentTheme() === 'dark';
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', dark ? '切换到浅色主题' : '切换到深色主题');
      themeToggle.setAttribute('title', dark ? '切换到浅色主题' : '切换到深色主题');
    }
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#16130f' : '#f5f0e6');
  }

  function setTheme(theme, persist = true) {
    root.dataset.theme = theme === 'dark' ? 'dark' : 'light';
    if (persist) {
      try {
        localStorage.setItem(storageKey, root.dataset.theme);
      } catch {
        // 隐私模式下 localStorage 可能不可用，切换仍对当前页面生效。
      }
    }
    syncThemeUi();
  }

  syncThemeUi();
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    });
  }

  // -----------------------------------------------------------------------
  // 顶栏与移动端菜单
  // -----------------------------------------------------------------------

  function syncHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', (window.scrollY || 0) > 8);
  }

  function closeMenu(returnFocus = false) {
    if (!nav || !menuToggle) return;
    const wasOpen = nav.classList.contains('is-open');
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '打开菜单');
    if (wasOpen && returnFocus) menuToggle.focus();
  }

  function toggleMenu() {
    if (!nav || !menuToggle) return;
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleMenu();
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('click', (event) => {
      if (!nav.classList.contains('is-open')) return;
      if (header && header.contains(event.target)) return;
      closeMenu();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu(true);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 820) closeMenu();
    });
  }

  // -----------------------------------------------------------------------
  // 阅读进度
  // -----------------------------------------------------------------------

  const progressBar = document.querySelector('#readingProgress span');
  let ticking = false;

  function syncProgress() {
    if (!progressBar) return;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, (window.scrollY || 0) / max)) : 0;
    progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      ticking = false;
      syncHeader();
      syncProgress();
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', () => {
    syncHeader();
    syncProgress();
  });
  syncHeader();
  syncProgress();
})();
