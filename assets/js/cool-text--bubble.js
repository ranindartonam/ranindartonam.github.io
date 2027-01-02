(function () {
  'use strict';

  var STORE = 'bubbleTool.v1';
  var DEFAULT_TEXT = 'Dzień dobry';
  var POLISH = 'ąćęłńóśźżĄĆĘŁŃÓŚŹŻ';

  var STYLES = [
    { id: 'circle', name: 'Litery w kółkach', upper: 0x24B6, lower: 0x24D0, digits: 'circle',
      note: 'Osobne małe i wielkie litery oraz cyfry 0–9.' },
    { id: 'circleFill', name: 'Czarne kółka', upper: 0x1F150, lower: null, digits: 'circleFill',
      note: 'Tylko wielkie litery. Cyfry 0–9.' },
    { id: 'square', name: 'Litery w kwadratach', upper: 0x1F130, lower: null, digits: null,
      note: 'Tylko wielkie litery. Cyfry bez zmian.' },
    { id: 'squareFill', name: 'Czarne kwadraty', upper: 0x1F170, lower: null, digits: null,
      note: 'Tylko wielkie litery. Niektóre znaki mogą wyglądać jak emoji.' }
  ];

  var DECORATIONS = [
    { id: 'none', label: 'Bez ozdób', left: '', right: '' },
    { id: 'sparkle', label: '✨ tekst ✨', left: '✨ ', right: ' ✨' },
    { id: 'flower', label: '✿ tekst ✿', left: '✿ ', right: ' ✿' },
    { id: 'bracket', label: '꒰ tekst ꒱', left: '꒰ ', right: ' ꒱' },
    { id: 'star', label: '★彡 tekst 彡★', left: '★彡 ', right: ' 彡★' },
    { id: 'heart', label: '♡ tekst ♡', left: '♡ ', right: ' ♡' }
  ];

  var PLATFORMS = [
    { id: 'instagram', label: 'Bio na Instagramie', limit: 150 },
    { id: 'discord', label: 'Nazwa na Discordzie', limit: 32 },
    { id: 'whatsapp', label: 'Wiadomość WhatsApp', limit: null }
  ];

  function load() {
    try {
      var data = JSON.parse(window.localStorage.getItem(STORE)) || {};
      return {
        favorites: Array.isArray(data.favorites) ? data.favorites : [],
        history: Array.isArray(data.history) ? data.history : [],
        dark: data.dark === true
      };
    } catch (e) {
      return { favorites: [], history: [], dark: false };
    }
  }

  function save(state) {
    try {
      window.localStorage.setItem(STORE, JSON.stringify({
        favorites: state.favorites, history: state.history, dark: state.dark
      }));
    } catch (e) { /* pamięć przeglądarki niedostępna */ }
  }

  function convertDigit(ch, set) {
    var n = ch.charCodeAt(0) - 48;
    if (set === 'circle') return String.fromCodePoint(n === 0 ? 0x24EA : 0x2460 + n - 1);
    if (set === 'circleFill') return String.fromCodePoint(n === 0 ? 0x24FF : 0x2776 + n - 1);
    return ch;
  }

  function convertBasic(ch, style) {
    var out = ch;
    if (/^[A-Z]$/.test(ch)) {
      out = String.fromCodePoint(style.upper + ch.charCodeAt(0) - 65);
    } else if (/^[a-z]$/.test(ch)) {
      var base = style.lower === null ? style.upper : style.lower;
      out = String.fromCodePoint(base + ch.charCodeAt(0) - 97);
    } else if (/^[0-9]$/.test(ch)) {
      out = convertDigit(ch, style.digits);
    }
    // U+FE0E prosi o wyświetlenie znaku jako tekstu, a nie emoji.
    if (style.id === 'squareFill' && out !== ch && /[ABOPabop]/.test(ch)) out += '\uFE0E';
    return out;
  }

  function stripPolish(ch) {
    if (ch === 'ł') return 'l';
    if (ch === 'Ł') return 'L';
    return ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function convertChar(ch, style, polishMode) {
    if (POLISH.indexOf(ch) === -1) return convertBasic(ch, style);
    if (polishMode === 'strip') return convertBasic(stripPolish(ch), style);
    if (polishMode === 'combine') {
      if (ch === 'ł' || ch === 'Ł') {
        return convertBasic(stripPolish(ch), style) + '\u0337';
      }
      var parts = ch.normalize('NFD');
      return convertBasic(parts[0], style) + parts.slice(1);
    }
    return ch;
  }

  function convert(text, style, options) {
    var spacer = options.spacing ? ' ' : '';
    var deco = DECORATIONS.filter(function (d) { return d.id === options.decoration; })[0] || DECORATIONS[0];
    return text.normalize('NFC').split('\n').map(function (line) {
      if (!line) return '';
      var body = Array.from(line).map(function (ch) {
        return convertChar(ch, style, options.polish);
      }).join(spacer);
      return deco.left + body + deco.right;
    }).join('\n');
  }

  function unchangedChars(text, style, polishMode) {
    var found = [];
    Array.from(text.normalize('NFC')).forEach(function (ch) {
      if (!/[\p{L}\p{N}]/u.test(ch)) return;
      if (convertChar(ch, style, polishMode) === ch && found.indexOf(ch) === -1) found.push(ch);
    });
    return found;
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (key === 'text') node.textContent = attrs[key];
      else if (key === 'class') node.className = attrs[key];
      else node.setAttribute(key, attrs[key]);
    });
    (children || []).forEach(function (child) { node.appendChild(child); });
    return node;
  }

  function button(label, className, onClick) {
    var node = el('button', { type: 'button', class: className, text: label });
    node.addEventListener('click', onClick);
    return node;
  }

  function select(id, label, items) {
    var node = el('select', { id: id });
    items.forEach(function (item) {
      node.appendChild(el('option', { value: item.id, text: item.label }));
    });
    return { field: el('label', { class: 'bt-field', for: id }, [el('span', { text: label }), node]), input: node };
  }

  function legacyCopy(text) {
    var area = el('textarea', { class: 'bt-offscreen', readonly: 'readonly' });
    area.value = text;
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function escapeXml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function download(blob, name) {
    var url = URL.createObjectURL(blob);
    var link = el('a', { href: url, download: name });
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function findMount() {
    var existing = document.getElementById('bubble-tool');
    if (existing) return existing;
    // Zapas, gdy generator strony usuwa HTML z Markdowna.
    var root = document.querySelector('article') || document.querySelector('main') || document.body;
    var mount = el('div', { id: 'bubble-tool' });
    var heading = root.querySelector('h2');
    if (heading) heading.parentNode.insertBefore(mount, heading);
    else root.appendChild(mount);
    return mount;
  }

  function init() {
    var mount = findMount();
    if (mount.getAttribute('data-ready')) return;
    mount.setAttribute('data-ready', 'true');
    mount.textContent = '';
    mount.classList.add('bt');

    var state = load();
    var activeStyle = 'circle';

    var status = el('p', { class: 'bt-status', role: 'status', 'aria-live': 'polite' });
    var input = el('textarea', { id: 'bt-input', rows: '3', maxlength: '500', placeholder: 'Wpisz tutaj swój tekst…' });
    input.value = DEFAULT_TEXT;

    var polish = select('bt-polish', 'Polskie znaki', [
      { id: 'keep', label: 'Zostaw bez zmian' },
      { id: 'strip', label: 'Zamień na litery bez ogonków' },
      { id: 'combine', label: 'Bąbelek + ogonek (eksperymentalne)' }
    ]);
    var decoration = select('bt-deco', 'Ozdoby', DECORATIONS);
    var spacing = el('input', { type: 'checkbox', id: 'bt-spacing' });

    var themeButton = button('', 'bt-btn bt-btn-ghost', function () {
      state.dark = !state.dark;
      save(state);
      applyTheme();
    });
    var clearButton = button('Wyczyść', 'bt-btn bt-btn-ghost', function () {
      input.value = '';
      input.focus();
      render();
    });

    var results = el('div', { class: 'bt-results' });

    var platform = select('bt-platform', 'Podgląd', PLATFORMS);
    var previewText = el('div', { class: 'bt-preview-text' });
    var counter = el('p', { class: 'bt-counter' });

    var textColor = el('input', { type: 'color', id: 'bt-fg', value: '#111111' });
    var bgColor = el('input', { type: 'color', id: 'bt-bg', value: '#ffffff' });
    var transparent = el('input', { type: 'checkbox', id: 'bt-transparent' });

    var historyList = el('ul', { class: 'bt-history' });

    function applyTheme() {
      mount.setAttribute('data-theme', state.dark ? 'dark' : 'light');
      themeButton.textContent = state.dark ? 'Tryb jasny' : 'Tryb ciemny';
    }

    function options() {
      return { polish: polish.input.value, decoration: decoration.input.value, spacing: spacing.checked };
    }

    function currentStyle() {
      return STYLES.filter(function (s) { return s.id === activeStyle; })[0];
    }

    function currentOutput() {
      return convert(input.value, currentStyle(), options());
    }

    function copy(value) {
      if (!value) {
        status.textContent = 'Najpierw wpisz tekst.';
        return;
      }
      copyText(value).then(function (ok) {
        if (!ok) {
          status.textContent = 'Nie udało się skopiować. Zaznacz tekst i skopiuj go ręcznie.';
          return;
        }
        status.textContent = 'Skopiowano!';
        state.history = [value].concat(state.history.filter(function (h) { return h !== value; })).slice(0, 10);
        save(state);
        renderHistory();
      });
    }

    function toggleFavorite(id) {
      var index = state.favorites.indexOf(id);
      if (index === -1) state.favorites.push(id);
      else state.favorites.splice(index, 1);
      save(state);
      renderResults();
    }

    function renderResults() {
      results.textContent = '';
      var ordered = STYLES.slice().sort(function (a, b) {
        return (state.favorites.indexOf(b.id) > -1) - (state.favorites.indexOf(a.id) > -1);
      });
      ordered.forEach(function (style) {
        var output = convert(input.value, style, options());
        var isFavorite = state.favorites.indexOf(style.id) > -1;
        var star = button(isFavorite ? '★' : '☆', 'bt-star', function () { toggleFavorite(style.id); });
        star.setAttribute('aria-pressed', String(isFavorite));
        star.setAttribute('aria-label', 'Ulubiony styl: ' + style.name);

        var choose = button('Podgląd', 'bt-btn bt-btn-ghost', function () {
          activeStyle = style.id;
          renderResults();
          renderPreview();
        });
        choose.setAttribute('aria-pressed', String(activeStyle === style.id));

        var card = el('div', { class: 'bt-card' + (activeStyle === style.id ? ' is-active' : '') }, [
          el('div', { class: 'bt-card-head' }, [el('strong', { text: style.name }), star]),
          el('div', { class: 'bt-output', text: output || '—' }),
          el('p', { class: 'bt-note', text: style.note })
        ]);
        var unchanged = unchangedChars(input.value, style, polish.input.value);
        if (unchanged.length) {
          card.appendChild(el('p', { class: 'bt-warning', text: 'Bez zmian zostają: ' + unchanged.join(' ') }));
        }
        card.appendChild(el('div', { class: 'bt-actions' }, [
          button('Kopiuj', 'bt-btn', function () { copy(output); }),
          choose
        ]));
        results.appendChild(card);
      });
    }

    function renderPreview() {
      var chosen = PLATFORMS.filter(function (p) { return p.id === platform.input.value; })[0];
      var output = currentOutput();
      var length = Array.from(output).length;
      previewText.textContent = output || '—';
      previewText.className = 'bt-preview-text bt-preview-' + chosen.id;
      counter.textContent = currentStyle().name + ' · liczba znaków Unicode: ' + length +
        (chosen.limit ? ' / ' + chosen.limit : '');
      counter.classList.toggle('is-over', Boolean(chosen.limit) && length > chosen.limit);
    }

    function renderHistory() {
      historyList.textContent = '';
      if (!state.history.length) {
        historyList.appendChild(el('li', { class: 'bt-note', text: 'Tu pojawią się skopiowane teksty.' }));
        return;
      }
      state.history.forEach(function (item) {
        historyList.appendChild(el('li', {}, [
          el('span', { text: item }),
          button('Kopiuj', 'bt-btn bt-btn-ghost', function () { copy(item); })
        ]));
      });
    }

    function render() {
      renderResults();
      renderPreview();
    }

    function layout() {
      var lines = currentOutput().split('\n');
      var size = 64;
      var font = size + 'px sans-serif';
      var ctx = document.createElement('canvas').getContext('2d');
      ctx.font = font;
      var width = Math.max.apply(null, lines.map(function (l) { return ctx.measureText(l).width; }));
      return {
        lines: lines, size: size, font: font, lineHeight: size * 1.5,
        width: Math.ceil(width) + size * 2,
        height: Math.ceil(lines.length * size * 1.5) + size
      };
    }

    function downloadPng() {
      if (!input.value.trim()) { status.textContent = 'Najpierw wpisz tekst.'; return; }
      var box = layout();
      var scale = Math.min(1, 8000 / box.width);
      var canvas = document.createElement('canvas');
      canvas.width = Math.ceil(box.width * scale);
      canvas.height = Math.ceil(box.height * scale);
      var ctx = canvas.getContext('2d');
      ctx.scale(scale, scale);
      if (!transparent.checked) {
        ctx.fillStyle = bgColor.value;
        ctx.fillRect(0, 0, box.width, box.height);
      }
      ctx.fillStyle = textColor.value;
      ctx.font = box.font;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      box.lines.forEach(function (line, i) {
        ctx.fillText(line, box.width / 2, box.size / 2 + box.lineHeight * (i + 0.5));
      });
      canvas.toBlob(function (blob) {
        if (blob) download(blob, 'tekst-babelkowy.png');
        else status.textContent = 'Nie udało się utworzyć obrazu.';
      }, 'image/png');
    }

    function downloadSvg() {
      if (!input.value.trim()) { status.textContent = 'Najpierw wpisz tekst.'; return; }
      var box = layout();
      var background = transparent.checked ? '' : '<rect width="100%" height="100%" fill="' + bgColor.value + '"/>';
      var texts = box.lines.map(function (line, i) {
        return '<text x="50%" y="' + (box.size / 2 + box.lineHeight * (i + 0.5)) + '" text-anchor="middle" ' +
          'dominant-baseline="middle" font-family="sans-serif" font-size="' + box.size + '" fill="' +
          textColor.value + '">' + escapeXml(line) + '</text>';
      }).join('');
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + box.width + '" height="' + box.height + '">' +
        background + texts + '</svg>';
      download(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), 'tekst-babelkowy.svg');
    }

    mount.appendChild(el('div', { class: 'bt-toolbar' }, [
      el('label', { for: 'bt-input', class: 'bt-label', text: 'Twój tekst' }),
      el('div', { class: 'bt-actions' }, [clearButton, themeButton])
    ]));
    mount.appendChild(input);
    mount.appendChild(el('div', { class: 'bt-options' }, [
      polish.field,
      decoration.field,
      el('label', { class: 'bt-check', for: 'bt-spacing' }, [spacing, el('span', { text: 'Odstępy między literami' })])
    ]));
    mount.appendChild(status);
    mount.appendChild(results);

    mount.appendChild(el('div', { class: 'bt-panel' }, [platform.field, previewText, counter]));

    mount.appendChild(el('div', { class: 'bt-panel' }, [
      el('strong', { text: 'Pobierz jako obraz' }),
      el('div', { class: 'bt-options' }, [
        el('label', { class: 'bt-check', for: 'bt-fg' }, [el('span', { text: 'Kolor tekstu' }), textColor]),
        el('label', { class: 'bt-check', for: 'bt-bg' }, [el('span', { text: 'Kolor tła' }), bgColor]),
        el('label', { class: 'bt-check', for: 'bt-transparent' }, [transparent, el('span', { text: 'Przezroczyste tło' })])
      ]),
      el('div', { class: 'bt-actions' }, [
        button('Pobierz PNG', 'bt-btn', downloadPng),
        button('Pobierz SVG', 'bt-btn', downloadSvg)
      ])
    ]));

    mount.appendChild(el('div', { class: 'bt-panel' }, [
      el('div', { class: 'bt-toolbar' }, [
        el('strong', { text: 'Historia kopiowania' }),
        button('Usuń historię', 'bt-btn bt-btn-ghost', function () {
          state.history = [];
          save(state);
          renderHistory();
        })
      ]),
      historyList
    ]));

    input.addEventListener('input', function () { status.textContent = ''; render(); });
    [polish.input, decoration.input, spacing].forEach(function (node) {
      node.addEventListener('change', render);
    });
    platform.input.addEventListener('change', renderPreview);

    applyTheme();
    render();
    renderHistory();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
