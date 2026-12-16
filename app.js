/* Ombre ("Phoenix" v2.0.0) — ombre.cash
 * Single unified vanilla script: theme toggle + mobile menu toggle.
 * Pages remain completely usable if JavaScript is disabled.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'theme';
  var root = document.documentElement;
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function getStoredTheme() {
    try {
      var val = localStorage.getItem(STORAGE_KEY);
      return val === 'dark' || val === 'light' ? val : null;
    } catch (err) {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (err) {
      // Ignore storage failures in strict privacy modes.
    }
  }

  function getActiveTheme() {
    var attr = root.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') {
      return attr;
    }
    return darkQuery.matches ? 'dark' : 'light';
  }

  function applyTheme(theme, toggleBtn) {
    root.setAttribute('data-theme', theme);
    if (!toggleBtn) {
      return;
    }
    var isDark = theme === 'dark';
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    toggleBtn.setAttribute(
      'aria-label',
      isDark ? 'Switch to light mode' : 'Switch to dark mode'
    );
    toggleBtn.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    toggleBtn.textContent = isDark ? '\u2600\uFE0F' : '\uD83C\uDF19';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var themeToggle = document.getElementById('theme-toggle');
    var navToggle = document.getElementById('nav-toggle');
    var siteNav = document.getElementById('site-nav');

    applyTheme(getActiveTheme(), themeToggle);

    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        var next = getActiveTheme() === 'dark' ? 'light' : 'dark';
        setStoredTheme(next);
        applyTheme(next, themeToggle);
      });
    }

    if (typeof darkQuery.addEventListener === 'function') {
      darkQuery.addEventListener('change', function (event) {
        if (!getStoredTheme()) {
          applyTheme(event.matches ? 'dark' : 'light', themeToggle);
        }
      });
    }

    if (navToggle && siteNav) {
      navToggle.addEventListener('click', function () {
        var isOpen = siteNav.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
          siteNav.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.focus();
        }
      });
    }
  });
})();
