(function () {
  'use strict';

  var UNDERLINE = '\u0332';
  var STRIKE = '\u0336';
  var SLASH = '\u0337';
  var KEYCAP = '\u20E3';

  // [id, nazwa, początek A, początek a, początek 0, wyjątki]
  var STYLES = [
    ['sansBold', 'Pogrubienie', 0x1D5D4, 0x1D5EE, 0x1D7EC],
    ['sansItalic', 'Kursywa', 0x1D608, 0x1D622],
    ['sansBoldItalic', 'Pogrubiona kursywa', 0x1D63C, 0x1D656],
    ['serifBold', 'Pogrubienie szeryfowe', 0x1D400, 0x1D41A, 0x1D7CE],
    ['serifItalic', 'Kursywa szeryfowa', 0x1D434, 0x1D44E, null, { h: 0x210E }],
    ['serifBoldItalic', 'Pogrubiona kursywa szeryfowa', 0x1D468, 0x1D482],
    ['sans', 'Bezszeryfowy', 0x1D5A0, 0x1D5BA, 0x1D7E2],
    ['script', 'Pismo odręczne', 0x1D49C, 0x1D4B6, null, {
      B: 0x212C, E: 0x2130, F: 0x2131, H: 0x210B, I: 0x2110, L: 0x2112,
      M: 0x2133, R: 0x211B, e: 0x212F, g: 0x210A, o: 0x2134
    }],
    ['scriptBold', 'Pismo odręczne pogrubione', 0x1D4D0, 0x1D4EA],
    ['fraktur', 'Gotyk', 0x1D504, 0x1D51E, null, {
      C: 0x212D, H: 0x210C, I: 0x2111, R: 0x211C, Z: 0x2128
    }],
    ['double', 'Podwójny kontur', 0x1D538, 0x1D552, 0x1D7D8, {
      C: 0x2102, H: 0x210D, N: 0x2115, P: 0x2119, Q: 0x211A, R: 0x211D, Z: 0x2124
    }],
    ['mono', 'Maszynowy', 0x1D670, 0x1D68A, 0x1D7F6],
    ['underline', 'Podkreślenie'],
    ['strike', 'Przekreślenie']
  ];

  var maps = {};
  var reverse = new Map();

  STYLES.forEach(function (style) {
    if (!style[2]) return;
    var map = {};
    var extra = style[5] || {};
    function add(first, count, base) {
      if (!base) return;
      for (var i = 0; i < count; i++) {
        var plain = String.fromCharCode(first.charCodeAt(0) + i);
        var styled = String.fromCodePoint(extra[plain] || base + i);
        map[plain] = styled;
        reverse.set(styled, plain);
      }
    }
    add('A', 26, style[2]);
    add('a', 26, style[3]);
    add('0', 10, style[4]);
    maps[style[0]] = map;
  });

  // Znak bazowy razem ze znakami łączącymi
  function clusters(text) {
    return text.match(/[\s\S]\p{M}*/gu) || [];
  }

  function toPlain(text, keepLines) {
    var out = Array.from(text, function (ch) { return reverse.get(ch) || ch; }).join('');
    out = out.replace(/l\u0337/g, 'ł').replace(/L\u0337/g, 'Ł');
    if (!keepLines) out = out.replace(/[\u0332\u0336]/g, '');
    return out.normalize('NFC');
  }

  function toggleLine(text, mark) {
    var parts = clusters(text);
    function eligible(part) {
      return /^[\p{L}\p{N}\p{P}\p{Zs}]/u.test(part) && part.indexOf(KEYCAP) === -1;
    }
    var targets = parts.filter(eligible);
    var remove = targets.length > 0 && targets.every(function (p) { return p.indexOf(mark) !== -1; });
    return parts.map(function (part) {
      if (!eligible(part)) return part;
      var clean = part.split(mark).join('');
      return remove ? clean : clean + mark;
    }).join('');
  }

  function convert(text, id, strokeL) {
    if (id === 'plain') return toPlain(text);
    if (id === 'underline') return toggleLine(text, UNDERLINE);
    if (id === 'strike') return toggleLine(text, STRIKE);
    var map = maps[id];
    return clusters(toPlain(text, true)).map(function (part) {
      if (part.indexOf(KEYCAP) !== -1) return part;
      var decomposed = part.normalize('NFD');
      var base = decomposed.charAt(0);
      var marks = decomposed.slice(1);
      if (strokeL && (base === 'ł' || base === 'Ł')) {
        return map[base === 'ł' ? 'l' : 'L'] + SLASH + marks;
      }
      return map[base] ? map[base] + marks : part;
    }).join('');
  }

  // Liczenie przybliżone; X liczy wiele znaków Unicode i emoji podwójnie
  function countChars(text, platform) {
    if (platform !== 'x') return Array.from(text).length;
    var emoji = /\p{Extended_Pictographic}(\uFE0F|\p{Emoji_Modifier})?(\u200D\p{Extended_Pictographic}(\uFE0F|\p{Emoji_Modifier})?)*/gu;
    var normalized = text.normalize('NFC').replace(emoji, '\u4E00');
    return Array.from(normalized).reduce(function (sum, ch) {
      var c = ch.codePointAt(0);
      var light = c <= 0x10FF || (c >= 0x2000 && c <= 0x200D) ||
        (c >= 0x2010 && c <= 0x201F) || (c >= 0x2032 && c <= 0x2037);
      return sum + (light ? 1 : 2);
    }, 0);
  }

  function load(key, fallback) {
    try {
      var value = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(fallback)) return Array.isArray(value) ? value : fallback;
      return value === null ? fallback : value;
    } catch (e) {
      return fallback;
    }
  }

  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* brak dostępu */ }
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function init() {
    var root = document.getElementById('bi-tool');
    if (!root) return;
    function byId(id) { return document.getElementById(id); }

    var input = byId('bi-input');
    var strokeL = byId('bi-stroke-l');
    var results = byId('bi-results');
    var platform = byId('bi-platform');
    var history = load('biHistory', []);
    var favorites = load('biFavorites', []);

    function status(message) { byId('bi-status').textContent = message; }

    function fallbackCopy(text) {
      var area = el('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      area.remove();
      return ok;
    }

    function copy(text) {
      if (!text) return status('Najpierw wpisz tekst.');
      function done() {
        history = [text].concat(history.filter(function (t) { return t !== text; })).slice(0, 8);
        save('biHistory', history);
        renderHistory();
        status('Skopiowano!');
      }
      function fail() {
        if (fallbackCopy(text)) done();
        else status('Nie udało się skopiować. Zaznacz tekst i skopiuj ręcznie.');
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fail);
      } else {
        fail();
      }
    }

    function renderResults() {
      var text = toPlain(input.value);
      var ordered = STYLES.slice().sort(function (a, b) {
        return (favorites.indexOf(b[0]) !== -1) - (favorites.indexOf(a[0]) !== -1);
      });
      results.textContent = '';
      ordered.forEach(function (style) {
        var id = style[0];
        var output = convert(text, id, strokeL.checked);
        var isFavorite = favorites.indexOf(id) !== -1;
        var card = el('div', 'bi-card');
        var body = el('div', 'bi-card-body');
        body.appendChild(el('span', 'bi-name', style[1]));
        body.appendChild(el('p', 'bi-output', output));

        var star = el('button', 'bi-star', isFavorite ? '★' : '☆');
        star.type = 'button';
        star.setAttribute('aria-pressed', String(isFavorite));
        star.setAttribute('aria-label', 'Ulubiony styl: ' + style[1]);
        star.addEventListener('click', function () {
          favorites = isFavorite
            ? favorites.filter(function (f) { return f !== id; })
            : favorites.concat(id);
          save('biFavorites', favorites);
          renderResults();
        });

        var button = el('button', 'bi-primary', 'Kopiuj');
        button.type = 'button';
        button.setAttribute('aria-label', 'Kopiuj styl: ' + style[1]);
        button.addEventListener('click', function () { copy(output); });

        card.appendChild(body);
        card.appendChild(star);
        card.appendChild(button);
        results.appendChild(card);
      });
    }

    function renderPreview() {
      var text = input.value;
      var option = platform.options[platform.selectedIndex];
      var limit = Number(option.getAttribute('data-limit'));
      var count = countChars(text, platform.value);
      var counter = byId('bi-counter');
      byId('bi-preview').textContent = text || 'Tu pojawi się podgląd.';
      counter.textContent = 'Znaki (szacunkowo): ' + count + ' / ' + limit;
      counter.classList.toggle('bi-over', count > limit);
      byId('bi-warning').hidden = toPlain(text) === text.normalize('NFC');
    }

    function renderHistory() {
      var list = byId('bi-history');
      list.textContent = '';
      if (!history.length) list.appendChild(el('li', '', 'Brak historii.'));
      history.forEach(function (text) {
        var item = el('li');
        var button = el('button', '', String(text));
        button.type = 'button';
        button.title = 'Kopiuj ponownie';
        button.addEventListener('click', function () { copy(String(text)); });
        item.appendChild(button);
        list.appendChild(item);
      });
    }

    function update() {
      renderResults();
      renderPreview();
    }

    function format(id) {
      var start = input.selectionStart;
      var end = input.selectionEnd;
      if (start === end) {
        start = 0;
        end = input.value.length;
      }
      if (start === end) return;
      var replacement = convert(input.value.slice(start, end), id, strokeL.checked);
      input.focus();
      input.setSelectionRange(start, end);
      // insertText zachowuje cofanie (Ctrl+Z)
      var inserted = false;
      try { inserted = document.execCommand('insertText', false, replacement); } catch (e) { inserted = false; }
      if (!inserted) input.setRangeText(replacement, start, end, 'end');
      input.setSelectionRange(start, start + replacement.length);
      update();
    }

    function setTheme(dark) {
      root.classList.toggle('bi-dark', dark);
      byId('bi-theme').setAttribute('aria-pressed', String(dark));
      byId('bi-theme').textContent = dark ? 'Tryb jasny' : 'Tryb ciemny';
    }

    root.querySelectorAll('[data-format]').forEach(function (button) {
      button.addEventListener('click', function () { format(button.getAttribute('data-format')); });
    });
    input.addEventListener('input', update);
    strokeL.addEventListener('change', update);
    platform.addEventListener('change', renderPreview);
    byId('bi-copy-input').addEventListener('click', function () { copy(input.value); });
    byId('bi-clear').addEventListener('click', function () {
      input.value = '';
      input.focus();
      status('');
      update();
    });
    byId('bi-history-clear').addEventListener('click', function () {
      history = [];
      save('biHistory', history);
      renderHistory();
    });
    byId('bi-theme').addEventListener('click', function () {
      var dark = !root.classList.contains('bi-dark');
      setTheme(dark);
      save('biDark', dark);
    });

    setTheme(load('biDark', !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) === true);
    update();
    renderHistory();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
