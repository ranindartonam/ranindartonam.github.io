(function () {
  'use strict';

  var root = document.getElementById('kg');
  if (!root) return;

  function $(id) { return document.getElementById(id); }
  var input = $('kg-input'), deco = $('kg-deco'), list = $('kg-list');
  var platform = $('kg-platform'), preview = $('kg-preview'), count = $('kg-count');
  var statusBox = $('kg-status'), historyList = $('kg-history');

  var COMMON = 'Zwykle działa';
  var OLDER = 'Może nie działać na starszych urządzeniach';
  var STYLES = [
    { id: 'script', name: 'Pismo odręczne', upper: 0x1D49C, lower: 0x1D4B6, note: COMMON,
      holes: { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' } },
    { id: 'boldScript', name: 'Pogrubione pismo odręczne', upper: 0x1D4D0, lower: 0x1D4EA, digit: 0x1D7CE, note: COMMON },
    { id: 'italic', name: 'Kursywa', upper: 0x1D434, lower: 0x1D44E, note: COMMON, holes: { h: 'ℎ' } },
    { id: 'boldItalic', name: 'Pogrubiona kursywa', upper: 0x1D468, lower: 0x1D482, digit: 0x1D7CE, note: COMMON },
    { id: 'sansItalic', name: 'Kursywa bezszeryfowa', upper: 0x1D608, lower: 0x1D622, note: OLDER },
    { id: 'sansBoldItalic', name: 'Pogrubiona kursywa bezszeryfowa', upper: 0x1D63C, lower: 0x1D656, digit: 0x1D7EC, note: OLDER },
    { id: 'bold', name: 'Pogrubienie', upper: 0x1D400, lower: 0x1D41A, digit: 0x1D7CE, note: COMMON }
  ];

  function load(key) {
    try {
      var value = JSON.parse(localStorage.getItem(key));
      return Array.isArray(value) ? value : [];
    } catch (e) { return []; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* brak dostępu */ }
  }

  var favorites = load('kg-favorites');
  var history = load('kg-history');
  var selected = 'script';

  function mapBase(c, style) {
    if (style.holes && style.holes[c]) return style.holes[c];
    var code = c.charCodeAt(0);
    if (c >= 'A' && c <= 'Z') return String.fromCodePoint(style.upper + code - 65);
    if (c >= 'a' && c <= 'z') return String.fromCodePoint(style.lower + code - 97);
    if (c >= '0' && c <= '9' && style.digit) return String.fromCodePoint(style.digit + code - 48);
    return c;
  }

  function convert(text, style) {
    return Array.from(text.normalize('NFC')).map(function (ch) {
      if (ch === 'ł') return mapBase('l', style) + '\u0335';
      if (ch === 'Ł') return mapBase('L', style) + '\u0335';
      var parts = ch.normalize('NFD');
      if (/^[A-Za-z0-9]/.test(parts)) return mapBase(parts[0], style) + parts.slice(1);
      return ch;
    }).join('');
  }

  function output(style) {
    var text = input.value || input.placeholder;
    var sides = deco.value.split('|');
    return (sides[0] + convert(text, style) + sides[1]).trim();
  }

  function currentStyle() {
    return STYLES.filter(function (s) { return s.id === selected; })[0];
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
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
    function done(ok) {
      statusBox.textContent = ok ? 'Skopiowano!' : 'Nie udało się skopiować. Zaznacz tekst ręcznie.';
      if (!ok) return;
      history = [text].concat(history.filter(function (t) { return t !== text; })).slice(0, 10);
      save('kg-history', history);
      renderHistory();
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () { done(true); },
        function () { done(fallbackCopy(text)); }
      );
    } else {
      done(fallbackCopy(text));
    }
  }

  function button(label, onClick) {
    var el = document.createElement('button');
    el.type = 'button';
    el.textContent = label;
    el.addEventListener('click', onClick);
    return el;
  }

  function renderList() {
    list.textContent = '';
    var sorted = STYLES.slice().sort(function (a, b) {
      return (favorites.indexOf(b.id) > -1) - (favorites.indexOf(a.id) > -1);
    });
    sorted.forEach(function (style) {
      var card = document.createElement('div');
      card.className = 'kg-card';

      var meta = document.createElement('div');
      meta.className = 'kg-meta';
      var name = document.createElement('span');
      name.textContent = style.name;
      var note = document.createElement('span');
      note.textContent = style.note;
      meta.append(name, note);

      var out = document.createElement('div');
      out.className = 'kg-output';
      out.textContent = output(style);

      var row = document.createElement('div');
      row.className = 'kg-row';
      var isFav = favorites.indexOf(style.id) > -1;
      var fav = button(isFav ? '★ Ulubiony' : '☆ Dodaj do ulubionych', function () {
        favorites = isFav
          ? favorites.filter(function (id) { return id !== style.id; })
          : favorites.concat(style.id);
        save('kg-favorites', favorites);
        renderList();
      });
      fav.setAttribute('aria-pressed', String(isFav));
      row.append(
        button('Kopiuj', function () { selected = style.id; renderPreview(); copy(output(style)); }),
        button('Podgląd', function () { selected = style.id; renderPreview(); }),
        fav
      );

      card.append(meta, out, row);
      list.appendChild(card);
    });
  }

  function renderPreview() {
    var text = output(currentStyle());
    var limit = Number(platform.value);
    var points = Array.from(text).length;
    var units = text.length;
    var verdict = 'Mieści się w limicie.';
    if (points > limit) verdict = 'Tekst jest za długi.';
    else if (units > limit) verdict = 'Może się nie zmieścić, sprawdź w aplikacji.';
    preview.textContent = text;
    count.textContent = 'Znaki: ' + points + ' (UTF-16: ' + units + ') / ' + limit + '. ' + verdict;
  }

  function renderHistory() {
    historyList.textContent = '';
    history.forEach(function (text) {
      var item = document.createElement('li');
      item.appendChild(button(text, function () { copy(text); }));
      historyList.appendChild(item);
    });
  }

  function download(blob, filename) {
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function imageData() {
    var lines = output(currentStyle()).split('\n');
    var ctx = document.createElement('canvas').getContext('2d');
    ctx.font = '48px serif';
    var width = Math.ceil(Math.max.apply(null, lines.map(function (l) { return ctx.measureText(l).width; }))) + 80;
    return { lines: lines, width: width, height: lines.length * 72 + 60 };
  }

  $('kg-png').addEventListener('click', function () {
    var data = imageData();
    var canvas = document.createElement('canvas');
    var scale = Math.min(1, 8000 / data.width);
    canvas.width = Math.ceil(data.width * scale);
    canvas.height = Math.ceil(data.height * scale);
    var ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, data.width, data.height);
    ctx.fillStyle = '#111';
    ctx.font = '48px serif';
    data.lines.forEach(function (line, i) { ctx.fillText(line, 40, 80 + i * 72); });
    canvas.toBlob(function (blob) {
      if (blob) download(blob, 'kursywa.png');
      else statusBox.textContent = 'Nie udało się utworzyć obrazu.';
    });
  });

  $('kg-svg').addEventListener('click', function () {
    var data = imageData();
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', data.width);
    svg.setAttribute('height', data.height);
    data.lines.forEach(function (line, i) {
      var text = document.createElementNS(ns, 'text');
      text.setAttribute('x', 40);
      text.setAttribute('y', 80 + i * 72);
      text.setAttribute('font-size', 48);
      text.setAttribute('font-family', 'serif');
      text.textContent = line;
      svg.appendChild(text);
    });
    var source = new XMLSerializer().serializeToString(svg);
    download(new Blob([source], { type: 'image/svg+xml;charset=utf-8' }), 'kursywa.svg');
  });

  function update() {
    statusBox.textContent = '';
    renderList();
    renderPreview();
  }

  input.addEventListener('input', update);
  deco.addEventListener('change', update);
  platform.addEventListener('change', renderPreview);
  $('kg-clear').addEventListener('click', function () { input.value = ''; update(); input.focus(); });
  $('kg-clear-history').addEventListener('click', function () {
    history = [];
    save('kg-history', history);
    renderHistory();
  });

  update();
  renderHistory();
})();