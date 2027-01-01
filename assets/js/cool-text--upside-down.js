/* Generator tekstu do góry nogami – działa w całości w przeglądarce */
(function () {
  'use strict';

  var LIMITS = { instagram: 150, x: 280, discord: 32 };

  function buildMap(pairs) {
    var map = Object.create(null);
    pairs.forEach(function (p) {
      map[p[0]] = p[1];
      map[p[1]] = p[0];
    });
    return map;
  }

  // Pary działają w obie strony, więc tekst można też odwrócić z powrotem.
  var FLIP = buildMap([
    ['a', 'ɐ'], ['b', 'q'], ['c', 'ɔ'], ['d', 'p'], ['e', 'ǝ'], ['f', 'ɟ'], ['g', 'ƃ'],
    ['h', 'ɥ'], ['i', 'ᴉ'], ['j', 'ɾ'], ['k', 'ʞ'], ['l', 'ʅ'], ['m', 'ɯ'], ['n', 'u'],
    ['r', 'ɹ'], ['t', 'ʇ'], ['v', 'ʌ'], ['w', 'ʍ'], ['y', 'ʎ'],
    ['A', '∀'], ['B', 'ꓭ'], ['C', 'Ɔ'], ['D', 'ꓷ'], ['E', 'Ǝ'], ['F', 'Ⅎ'], ['G', '⅁'],
    ['J', 'ſ'], ['K', 'ꓘ'], ['L', '⅂'], ['M', 'W'], ['P', 'Ԁ'], ['Q', 'Ꝺ'], ['R', 'ꓤ'],
    ['T', '⊥'], ['U', '∩'], ['V', 'Λ'], ['Y', '⅄'],
    ['1', 'Ɩ'], ['2', 'ᘔ'], ['3', 'Ɛ'], ['4', 'ㄣ'], ['5', 'ϛ'], ['6', '9'], ['7', 'ㄥ'],
    ['.', '˙'], [',', "'"], ['"', '„'], ['?', '¿'], ['!', '¡'], ['_', '‾'], ['&', '⅋'],
    [';', '⸵'], ['(', ')'], ['[', ']'], ['{', '}'], ['<', '>']
  ]);

  var MIRROR = buildMap([
    ['a', 'ɒ'], ['b', 'd'], ['p', 'q'], ['c', 'ɔ'], ['e', 'ɘ'], ['f', 'ꟻ'], ['k', 'ʞ'],
    ['r', 'ɿ'], ['s', 'ꙅ'], ['z', 'ƹ'],
    ['B', 'ꓭ'], ['C', 'Ɔ'], ['D', 'ꓷ'], ['E', 'Ǝ'], ['L', '⅃'], ['N', 'И'], ['R', 'Я'],
    ['S', 'Ƨ'], ['3', 'Ɛ'], ['?', '⸮'], ['(', ')'], ['[', ']'], ['{', '}'], ['<', '>'],
    ['/', '\\']
  ]);

  // Znaki diakrytyczne: kreska, kropka, ogonek itd. zmieniają położenie.
  var FLIP_MARKS = buildMap([
    ['\u0301', '\u0317'], ['\u0300', '\u0316'], ['\u0307', '\u0323'], ['\u0328', '\u0309'],
    ['\u0308', '\u0324'], ['\u0302', '\u032C'], ['\u030C', '\u032D'], ['\u030A', '\u0325'],
    ['\u0303', '\u0330']
  ]);
  var MIRROR_MARKS = buildMap([['\u0301', '\u0300']]);

  // Litery i cyfry, które po przekształceniu wyglądają tak samo.
  var FLIP_SAME = 'losxzłHINOSXZ08';
  var MIRROR_SAME = 'ilmnotuvwxłAHIMOTUVWXY018';

  var PROTECTED = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+|https?:\/\/\S+|www\.\S+|[@#][\p{L}\p{N}_]+(?:\.[\p{L}\p{N}_]+)*)/u;

  function graphemes(text) {
    if (window.Intl && Intl.Segmenter) {
      return Array.from(new Intl.Segmenter('pl').segment(text), function (s) { return s.segment; });
    }
    return text.match(/\P{M}\p{M}*|\p{M}/gu) || [];
  }

  // Dzieli tekst na jednostki; linki, e-maile, @wzmianki i #hashtagi zostają w całości.
  function tokenize(text, keepLinks) {
    var parts = keepLinks ? text.split(PROTECTED) : [text];
    var units = [];
    parts.forEach(function (part, i) {
      if (!part) return;
      if (i % 2) units.push({ value: part, locked: true });
      else graphemes(part).forEach(function (g) { units.push({ value: g, locked: false }); });
    });
    return units;
  }

  function convert(grapheme, map, marks, same, missing) {
    if (map === FLIP) {
      if (grapheme.normalize('NFC') === 'Ł') return '⅂\u0335';
      if (grapheme === '⅂\u0335') return 'Ł';
    }
    var chars = Array.from(grapheme.normalize('NFD'));
    var base = chars.shift();
    if (map[base] === undefined && /[\p{L}\p{N}]/u.test(base) && same.indexOf(base) === -1) {
      missing.add(grapheme);
    }
    var rest = chars.map(function (c) { return marks[c] || c; });
    return ((map[base] || base) + rest.join('')).normalize('NFC');
  }

  function transform(text, mode, keepLinks) {
    var missing = new Set();
    text = text.replace(/\r\n?/g, '\n');

    function flip(u) {
      return u.locked ? u.value : convert(u.value, FLIP, FLIP_MARKS, FLIP_SAME, missing);
    }
    function mirror(u) {
      return u.locked ? u.value : convert(u.value, MIRROR, MIRROR_MARKS, MIRROR_SAME, missing);
    }
    function raw(u) { return u.value; }
    function perLine(fn) { return text.split('\n').map(fn).join('\n'); }

    var result;
    if (mode === 'flip') {
      result = tokenize(text, keepLinks).reverse().map(flip).join('');
    } else if (mode === 'keep') {
      result = tokenize(text, keepLinks).map(flip).join('');
    } else if (mode === 'mirror') {
      result = perLine(function (line) {
        return tokenize(line, keepLinks).reverse().map(mirror).join('');
      });
    } else if (mode === 'letters') {
      result = perLine(function (line) {
        return tokenize(line, keepLinks).reverse().map(raw).join('');
      });
    } else {
      result = perLine(function (line) { return line.split(' ').reverse().join(' '); });
    }
    return { text: result, missing: Array.from(missing) };
  }

  function init() {
    var root = document.getElementById('udt');
    if (!root || root.dataset.ready) return;
    root.dataset.ready = '1';

    function $(name) { return root.querySelector('[data-udt="' + name + '"]'); }
    var input = $('input');
    var output = $('output');
    var keep = $('keep');
    var status = $('status');
    var warning = $('warning');
    var mode = 'flip';

    function say(message) {
      status.textContent = message;
      window.clearTimeout(say.timer);
      say.timer = window.setTimeout(function () { status.textContent = ''; }, 3000);
    }

    function render() {
      var result = transform(input.value, mode, keep.checked);
      output.value = result.text;

      warning.hidden = !result.missing.length;
      warning.textContent = result.missing.length
        ? 'Te znaki nie mają odpowiednika i zostają bez zmian: ' + result.missing.join(' ')
        : '';

      var length = Array.from(result.text).length;
      $('count').textContent = 'Liczba znaków: ' + length;
      Object.keys(LIMITS).forEach(function (key) {
        var el = root.querySelector('[data-limit="' + key + '"]');
        el.textContent = length + ' / ' + LIMITS[key];
        el.classList.toggle('udt-over', length > LIMITS[key]);
      });
      root.querySelectorAll('[data-preview]').forEach(function (el) {
        el.textContent = result.text || 'Tu pojawi się podgląd';
      });
    }

    function setMode(next) {
      mode = next;
      root.querySelectorAll('[data-mode]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
      });
      render();
    }

    function copy(value, message) {
      function fallback() {
        var helper = document.createElement('textarea');
        helper.value = value;
        document.body.appendChild(helper);
        helper.select();
        var ok = document.execCommand('copy');
        helper.remove();
        say(ok ? message : 'Nie udało się skopiować. Zaznacz tekst ręcznie.');
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(function () { say(message); }, fallback);
      } else {
        fallback();
      }
    }

    // Dane do grafiki: dla obrotu i lustra używamy oryginału, więc każda litera jest poprawna.
    function picture() {
      var rotate = mode === 'flip';
      var mirrored = mode === 'mirror';
      var lines = (rotate || mirrored ? input.value : output.value).split('\n');
      var font = '48px Arial, sans-serif';
      var ctx = document.createElement('canvas').getContext('2d');
      ctx.font = font;
      var width = Math.ceil(Math.max.apply(null, lines.map(function (l) {
        return ctx.measureText(l).width;
      }))) + 64;
      var height = lines.length * 64 + 48;
      var matrix = rotate ? [-1, 0, 0, -1, width, height]
        : mirrored ? [-1, 0, 0, 1, width, 0]
        : [1, 0, 0, 1, 0, 0];
      return { lines: lines, font: font, width: width, height: height, matrix: matrix };
    }

    function save(blob, name) {
      var link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
    }

    function downloadPng() {
      var p = picture();
      var canvas = document.createElement('canvas');
      canvas.width = p.width;
      canvas.height = p.height;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, p.width, p.height);
      ctx.setTransform.apply(ctx, p.matrix);
      ctx.fillStyle = '#111';
      ctx.font = p.font;
      p.lines.forEach(function (line, i) { ctx.fillText(line, 32, 72 + i * 64); });
      canvas.toBlob(function (blob) {
        if (blob) save(blob, 'tekst-do-gory-nogami.png');
        else say('Tekst jest zbyt długi na obraz.');
      });
    }

    function downloadSvg() {
      var p = picture();
      var ns = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('width', p.width);
      svg.setAttribute('height', p.height);
      var group = document.createElementNS(ns, 'g');
      group.setAttribute('transform', 'matrix(' + p.matrix.join(' ') + ')');
      p.lines.forEach(function (line, i) {
        var t = document.createElementNS(ns, 'text');
        t.setAttribute('x', 32);
        t.setAttribute('y', 72 + i * 64);
        t.setAttribute('font-family', 'Arial, sans-serif');
        t.setAttribute('font-size', 48);
        t.setAttribute('fill', '#111');
        t.setAttributeNS('http://www.w3.org/XML/1998/namespace', 'xml:space', 'preserve');
        t.textContent = line;
        group.appendChild(t);
      });
      svg.appendChild(group);
      save(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' }),
        'tekst-do-gory-nogami.svg');
    }

    var actions = {
      copy: function () { copy(output.value, 'Skopiowano wynik.'); },
      swap: function () { input.value = output.value; render(); input.focus(); },
      clear: function () { input.value = ''; render(); input.focus(); },
      share: function () {
        var params = new URLSearchParams({ t: input.value, m: mode });
        copy(location.href.split('#')[0] + '#' + params.toString(), 'Skopiowano link.');
      },
      png: downloadPng,
      svg: downloadSvg
    };

    root.addEventListener('click', function (event) {
      var button = event.target.closest('button');
      if (!button) return;
      if (button.dataset.mode) setMode(button.dataset.mode);
      else if (actions[button.dataset.action]) {
        var needsText = button.dataset.action !== 'clear';
        if (needsText && !input.value) say('Najpierw wpisz tekst.');
        else actions[button.dataset.action]();
      }
    });
    input.addEventListener('input', render);
    keep.addEventListener('change', render);

    // Tekst z udostępnionego linku (część po # nie jest wysyłana na serwer).
    var shared = new URLSearchParams(location.hash.slice(1));
    if (shared.has('t')) input.value = shared.get('t');
    var sharedMode = shared.get('m');
    setMode(['flip', 'keep', 'mirror', 'letters', 'words'].indexOf(sharedMode) > -1 ? sharedMode : 'flip');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
