(function () {
  'use strict';

  var ZERO = '\u200B', ONE = '\u200C', EDGE = '\u2063';
  var MARKS = { millions: '\u0489', strike: '\u0336', slash: '\u0338' };
  // Marks that never merge with a letter, so the cleaner can remove them safely.
  var ZALGO = ['\u033D', '\u033E', '\u033F', '\u0346', '\u034A', '\u034B', '\u0353', '\u0354', '\u0355', '\u0356', '\u0359', '\u035A'];
  var NAMES = {
    0x00AD: 'miękki łącznik', 0x0334: 'tylda nakładana', 0x0335: 'krótka kreska', 0x0336: 'przekreślenie',
    0x0338: 'ukośnik', 0x0489: 'znak milionów', 0x180E: 'separator mongolski', 0x200B: 'spacja zerowej szerokości',
    0x200C: 'rozdzielacz (ZWNJ)', 0x200D: 'łącznik (ZWJ)', 0x2060: 'łącznik wyrazów', 0x2063: 'niewidoczny separator',
    0x2800: 'pusty Braille', 0x3164: 'Hangul Filler', 0xFEFF: 'BOM'
  };

  function $(id) { return document.getElementById(id); }

  function graphemes(text) {
    if (window.Intl && Intl.Segmenter) {
      return Array.from(new Intl.Segmenter('pl').segment(text), function (s) { return s.segment; });
    }
    return Array.from(text);
  }

  function applyStyle(text, type, level) {
    var index = 0;
    var step = 4 - level; // level 3 = every character
    return graphemes(text).map(function (ch) {
      if (/^\s+$/.test(ch)) return ch;
      var hit = index++ % step === 0;
      if (type === 'zalgo') {
        var extra = '';
        for (var i = 0; i < level * 2; i++) extra += ZALGO[Math.floor(Math.random() * ZALGO.length)];
        return ch + extra;
      }
      if (!hit) return ch;
      return type === 'blocks' ? '░' : ch + MARKS[type];
    }).join('');
  }

  function hide(cover, secret) {
    var bits = Array.from(new TextEncoder().encode(secret), function (b) {
      return b.toString(2).padStart(8, '0');
    }).join('');
    var payload = EDGE + bits.replace(/0/g, ZERO).replace(/1/g, ONE) + EDGE;
    var parts = graphemes(cover);
    return parts.slice(0, 1).join('') + payload + parts.slice(1).join('');
  }

  function unhide(text) {
    var match = text.match(/\u2063([\u200B\u200C]+)\u2063/);
    if (!match || match[1].length % 8) return null;
    var bytes = match[1].match(/.{8}/g).map(function (chunk) {
      return parseInt(chunk.replace(/\u200B/g, '0').replace(/\u200C/g, '1'), 2);
    });
    return new TextDecoder().decode(new Uint8Array(bytes));
  }

  function clean(text) {
    var found = {};
    var emoji = /\p{Extended_Pictographic}/u;
    var chars = Array.from(text);
    var suspicious = /[\u00AD\u0334-\u0336\u0338\u033D-\u033F\u0346\u034A\u034B\u0353-\u0356\u0359\u035A\u0489\u180E\u200B-\u200D\u2060-\u2064\u2800\u3164\uFEFF]/;
    var result = chars.filter(function (ch, i) {
      if (!suspicious.test(ch)) return true;
      // Keep the joiner inside emoji such as family or profession emoji.
      if (ch === '\u200D' && emoji.test(chars[i + 1] || '') && i > 0) return true;
      var code = ch.codePointAt(0);
      found[code] = (found[code] || 0) + 1;
      return false;
    }).join('');
    return { text: result, found: found };
  }

  function toLink(message) {
    var binary = String.fromCharCode.apply(null, new TextEncoder().encode(message));
    var data = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return location.href.split('#')[0] + '#msg=' + data;
  }

  function fromHash() {
    var match = location.hash.match(/^#msg=([A-Za-z0-9_-]+)$/);
    if (!match) return null;
    try {
      var binary = atob(match[1].replace(/-/g, '+').replace(/_/g, '/'));
      return new TextDecoder().decode(Uint8Array.from(binary, function (c) { return c.charCodeAt(0); }));
    } catch (e) {
      return null;
    }
  }

  function init() {
    var root = $('ink-tool');
    if (!root || root.dataset.ready) return;
    root.dataset.ready = '1';

    var status = $('ink-status');
    var timer;
    function say(message) {
      status.textContent = message;
      clearTimeout(timer);
      timer = setTimeout(function () { status.textContent = ''; }, 2500);
    }

    function legacyCopy(text) {
      var area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      area.remove();
      say(ok ? 'Skopiowano!' : 'Nie udało się skopiować.');
    }

    function copy(text) {
      if (!text) { say('Nie ma czego kopiować.'); return; }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () { say('Skopiowano!'); },
          function () { legacyCopy(text); }
        );
      } else {
        legacyCopy(text);
      }
    }

    var tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    function openTab(tab) {
      tabs.forEach(function (t) {
        var active = t === tab;
        t.setAttribute('aria-selected', String(active));
        t.tabIndex = active ? 0 : -1;
        $(t.getAttribute('aria-controls')).hidden = !active;
      });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { openTab(tab); });
      tab.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        openTab(next);
        next.focus();
      });
    });
    openTab(tabs[0]);

    function updateStyle() {
      $('style-out').value = applyStyle($('style-in').value, $('style-type').value, Number($('style-level').value));
    }
    ['style-in', 'style-type', 'style-level'].forEach(function (id) {
      $(id).addEventListener('input', updateStyle);
    });

    function updateBlank() {
      var count = Math.min(500, Math.max(1, parseInt($('blank-count').value, 10) || 1));
      $('blank-out').value = String.fromCharCode(parseInt($('blank-type').value, 16)).repeat(count);
      $('blank-info').textContent = 'Gotowe do skopiowania: ' + count + ' (liczba znaków).';
    }
    ['blank-type', 'blank-count'].forEach(function (id) { $(id).addEventListener('input', updateBlank); });
    updateBlank();

    function updateSecret() {
      var secret = $('secret-msg').value;
      var cover = $('secret-cover').value;
      $('secret-out').value = secret && cover ? hide(cover, secret) : '';
    }
    ['secret-cover', 'secret-msg'].forEach(function (id) { $(id).addEventListener('input', updateSecret); });
    $('decode-in').addEventListener('input', function () {
      var value = this.value;
      var secret = unhide(value);
      $('decode-out').textContent = !value ? '' : secret === null ? 'Nie znaleziono ukrytej wiadomości.' : 'Ukryta wiadomość: ' + secret;
    });

    var box = $('reveal-box');
    function setRevealed(open) {
      box.setAttribute('aria-pressed', String(open));
      // Screen readers should not read the message while it is covered.
      $('reveal-text').setAttribute('aria-hidden', String(!open));
      box.setAttribute('aria-label', open ? 'Zakryj wiadomość' : 'Odkryj wiadomość');
      if (open) box.removeAttribute('aria-label');
    }
    function showMessage(message) {
      $('reveal-text').textContent = message || 'Twoja wiadomość';
      setRevealed(false);
    }
    box.addEventListener('click', function () { setRevealed(box.getAttribute('aria-pressed') !== 'true'); });
    $('reveal-in').addEventListener('input', function () { showMessage(this.value); });
    $('reveal-link').addEventListener('click', function () {
      var message = $('reveal-in').value;
      copy(message ? toLink(message) : '');
    });

    function openShared() {
      var message = fromHash();
      if (message === null) return;
      $('reveal-in').value = message;
      showMessage(message);
      openTab($('tab-reveal'));
    }
    showMessage('');
    openShared();
    window.addEventListener('hashchange', openShared);

    $('clean-in').addEventListener('input', function () {
      var value = this.value;
      var result = clean(value);
      var list = Object.keys(result.found).map(function (code) {
        var hex = Number(code).toString(16).toUpperCase().padStart(4, '0');
        return (NAMES[code] || 'znak dodatkowy') + ' U+' + hex + ' × ' + result.found[code];
      });
      $('clean-out').value = result.text;
      $('clean-info').textContent = !value ? '' : list.length ? 'Znaleziono: ' + list.join(', ') : 'Nie znaleziono ukrytych znaków.';
    });

    root.addEventListener('click', function (e) {
      var copyButton = e.target.closest('[data-copy]');
      if (copyButton) copy($(copyButton.dataset.copy).value);
      var clearButton = e.target.closest('[data-clear]');
      if (clearButton) {
        var field = $(clearButton.dataset.clear);
        field.value = '';
        field.dispatchEvent(new Event('input'));
        field.focus();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
