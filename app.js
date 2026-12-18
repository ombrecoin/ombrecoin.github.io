/* Ombre ("Phoenix" v2.0.0) — ombre.cash
 * Single unified vanilla script:
 *   1. Light/dark theme toggle (respecting system preference & localStorage)
 *   2. Responsive mobile menu toggle
 *   3. Code block line numbers (non-selectable gutter) + one-click Copy button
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

  function copyPlainText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopyText(text);
      });
    }
    return legacyCopyText(text);
  }

  function legacyCopyText(text) {
    return new Promise(function (resolve, reject) {
      try {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-9999px';
        area.style.left = '-9999px';
        document.body.appendChild(area);
        area.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(area);
        if (ok) {
          resolve();
        } else {
          reject(new Error('execCommand copy returned false'));
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  function enhanceCodeBlocks() {
    var preList = document.querySelectorAll('pre');
    for (var i = 0; i < preList.length; i++) {
      var pre = preList[i];
      if (pre.closest('.code-block')) {
        continue;
      }
      var codeEl = pre.querySelector('code');
      if (!codeEl) {
        continue;
      }

      // Preserve exact raw code without a trailing blank newline so line count matches cleanly.
      var rawCode = codeEl.textContent.replace(/\r\n/g, '\n').replace(/\n$/, '');
      codeEl.textContent = rawCode;

      var lineCount = rawCode.length === 0 ? 1 : rawCode.split('\n').length;
      var numbers = [];
      for (var n = 1; n <= lineCount; n++) {
        numbers.push(String(n));
      }

      var wrapper = document.createElement('div');
      wrapper.className = 'code-block';

      var toolbar = document.createElement('div');
      toolbar.className = 'code-toolbar';

      var label = document.createElement('span');
      label.className = 'code-lang';
      var langAttr = pre.getAttribute('data-lang') || codeEl.getAttribute('data-lang');
      label.textContent = (langAttr ? langAttr + ' \u00B7 ' : '') + lineCount + (lineCount === 1 ? ' line' : ' lines');

      var copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'copy-btn';
      copyBtn.textContent = 'Copy';
      copyBtn.setAttribute('aria-label', 'Copy code without line numbers');

      (function (btn, textToCopy) {
        var timerId = null;
        btn.addEventListener('click', function () {
          copyPlainText(textToCopy).then(function () {
            btn.textContent = 'Copied';
            btn.classList.add('is-copied');
            if (timerId) {
              clearTimeout(timerId);
            }
            timerId = setTimeout(function () {
              btn.textContent = 'Copy';
              btn.classList.remove('is-copied');
            }, 1800);
          }).catch(function () {
            btn.textContent = 'Copy failed';
            if (timerId) {
              clearTimeout(timerId);
            }
            timerId = setTimeout(function () {
              btn.textContent = 'Copy';
            }, 1800);
          });
        });
      })(copyBtn, rawCode);

      toolbar.appendChild(label);
      toolbar.appendChild(copyBtn);

      var gutter = document.createElement('span');
      gutter.className = 'code-gutter';
      gutter.setAttribute('aria-hidden', 'true');
      gutter.textContent = numbers.join('\n');

      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(toolbar);
      wrapper.appendChild(pre);
      pre.insertBefore(gutter, codeEl);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var themeToggle = document.getElementById('theme-toggle');
    var navToggle = document.getElementById('nav-toggle');
    var siteNav = document.getElementById('site-nav');

    applyTheme(getActiveTheme(), themeToggle);
    enhanceCodeBlocks();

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

    // Progressive enhancement for native <details class="nav-dropdown"> menus:
    // close open dropdowns on outside click or Escape key.
    var dropdowns = document.querySelectorAll('details.nav-dropdown');
    if (dropdowns.length > 0) {
      document.addEventListener('click', function (event) {
        for (var d = 0; d < dropdowns.length; d++) {
          if (dropdowns[d].hasAttribute('open') && !dropdowns[d].contains(event.target)) {
            dropdowns[d].removeAttribute('open');
          }
        }
      });

      document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') {
          return;
        }
        for (var d = 0; d < dropdowns.length; d++) {
          if (dropdowns[d].hasAttribute('open')) {
            dropdowns[d].removeAttribute('open');
            var sum = dropdowns[d].querySelector('summary');
            if (sum) {
              sum.focus();
            }
          }
        }
      });
    }
  });
})();
