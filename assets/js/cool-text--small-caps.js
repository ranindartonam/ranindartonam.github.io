(function () {
  'use strict';

  // Kapitaliki Unicode zapisane jako kody, aby kodowanie pliku ich nie popsulo
  var MAP = {
    a: '\u1D00', b: '\u0299', c: '\u1D04', d: '\u1D05', e: '\u1D07', f: '\uA730',
    g: '\u0262', h: '\u029C', i: '\u026A', j: '\u1D0A', k: '\u1D0B', l: '\u029F',
    m: '\u1D0D', n: '\u0274', o: '\u1D0F', p: '\u1D18', r: '\u0280', s: '\uA731',
    t: '\u1D1B', u: '\u1D1C', v: '\u1D20', w: '\u1D21', y: '\u028F', z: '\u1D22',
    '\u0142': '\u1D0C'
  };
  var REVERSE = { '\uA7AF': 'q' };
  Object.keys(MAP).forEach(function (key) { REVERSE[MAP[key]] = key; });

  var STYLES = [
    { name: 'Kapitaliki (wszystkie litery)', keepCaps: false },
    { name: 'Wielkie litery bez zmian', keepCaps: true },
    { name: 'Rozstrzelone', keepCaps: false, spaced: true },
    { name: 'Z gwiazdkami', keepCaps: false, before: '\u2726 ', after: ' \u2726' },
    { name: 'W nawiasach', keepCaps: false, before: '\u3010', after: '\u3011' },
    { name: 'Z falami', keepCaps: false, before: '\uFE4F ', after: ' \uFE4F' }
  ];

  function convertChar(ch, options) {
    var lower = ch.toLowerCase();
    if (options.keepCaps && ch !== lower) {
      return options.strip ? stripMarks(ch) : ch;
    }
    if (lower === '\u0142') {
      return options.strip ? MAP.l : MAP[lower];
    }
    var parts = lower.normalize('NFD');
    var base = parts.charAt(0);
    var marks = parts.slice(1);
    if (!/^[a-z]$/.test(base)) {
      return ch;
    }
    var small = base === 'q' ? (options.useQ ? '\uA7AF' : 'q') : (MAP[base] || base);
    return small + (options.strip ? '' : marks);
  }

  function stripMarks(ch) {
    if (ch === '\u0141') { return 'L'; }
    return ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function graphemes(text) {
    if (window.Intl && Intl.Segmenter) {
      return Array.from(new Intl.Segmenter('pl').segment(text), function (s) { return s.segment; });
    }
    return text.match(/[\s\S][\u0300-\u036f]*/gu) || [];
  }

  function convert(text, options) {
    var result = Array.from(text.normalize('NFC'), function (ch) {
      return convertChar(ch, options);
    }).join('');
    if (options.spaced) {
      result = result.split('\n').map(function (line) {
        return graphemes(line).join(' ');
      }).join('\n');
    }
    if (result && options.before) {
      result = options.before + result + options.after;
    }
    return result;
  }

  function toPlain(text) {
    return Array.from(text, function (ch) { return REVERSE[ch] || ch; }).join('').normalize('NFC');
  }

  // X liczy wiekszosc znakow spoza podstawowych alfabetow podwojnie
  function xLength(text) {
    return Array.from(text.normalize('NFC')).reduce(function (sum, ch) {
      var c = ch.codePointAt(0);
      var single = c <= 4351 || (c >= 8192 && c <= 8205) ||
        (c >= 8208 && c <= 8223) || (c >= 8242 && c <= 8247);
      return sum + (single ? 1 : 2);
    }, 0);
  }

  function copyText(text, button) {
    function done(ok) {
      button.textContent = ok ? 'Skopiowano!' : 'Zaznacz i skopiuj ręcznie';
      setTimeout(function () { button.textContent = 'Kopiuj'; }, 1500);
    }
    function fallback() {
      var area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(area);
      done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else {
      fallback();
    }
  }

  function init() {
    var root = document.getElementById('sc-tool');
    if (!root || root.dataset.ready) { return; }
    root.dataset.ready = 'true';

    var input = root.querySelector('#sc-input');
    var list = root.querySelector('#sc-results');
    var strip = root.querySelector('#sc-strip');
    var useQ = root.querySelector('#sc-q');
    var warning = root.querySelector('#sc-warning');
    var counter = root.querySelector('#sc-counter');
    var reverseInput = root.querySelector('#sc-reverse-input');
    var reverseOutput = root.querySelector('#sc-reverse-output');

    var rows = STYLES.map(function (style) {
      var row = document.createElement('div');
      row.className = 'sc-row';
      var label = document.createElement('span');
      label.className = 'sc-label';
      label.textContent = style.name;
      var output = document.createElement('output');
      output.className = 'sc-output';
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'sc-copy';
      button.textContent = 'Kopiuj';
      button.setAttribute('aria-label', 'Kopiuj styl: ' + style.name);
      button.addEventListener('click', function () { copyText(output.textContent, button); });
      row.append(label, output, button);
      list.appendChild(row);
      return { style: style, output: output };
    });

    function render() {
      var text = input.value || input.placeholder;
      rows.forEach(function (row) {
        row.output.textContent = convert(text, Object.assign({ strip: strip.checked, useQ: useQ.checked }, row.style));
      });

      var notes = [];
      if (/x/i.test(input.value)) { notes.push('Litera X nie ma kapitalika w Unicode, więc zostaje bez zmian.'); }
      if (/q/i.test(input.value)) {
        notes.push(useQ.checked
          ? 'Kapitalik Q może wyświetlać się jako pusty kwadrat na starszych urządzeniach.'
          : 'Litera Q zostaje bez zmian. Możesz włączyć jej kapitalik powyżej.');
      }
      warning.textContent = notes.join(' ');
      warning.hidden = notes.length === 0;

      var first = input.value ? rows[0].output.textContent : '';
      var length = Array.from(first).length;
      var limits = [
        ['Nick na Discordzie', length, 32],
        ['Bio na Instagramie', length, 150],
        ['O mnie na Discordzie', length, 190],
        ['Wpis na X', xLength(first), 280]
      ];
      counter.textContent = '';
      limits.forEach(function (limit) {
        var item = document.createElement('li');
        item.textContent = limit[0] + ': ' + limit[1] + '/' + limit[2];
        if (limit[1] > limit[2]) { item.className = 'sc-over'; }
        counter.appendChild(item);
      });
    }

    input.addEventListener('input', render);
    strip.addEventListener('change', render);
    useQ.addEventListener('change', render);
    root.querySelector('#sc-clear').addEventListener('click', function () {
      input.value = '';
      render();
      input.focus();
    });
    reverseInput.addEventListener('input', function () {
      reverseOutput.textContent = toPlain(reverseInput.value);
    });
    root.querySelector('#sc-reverse-copy').addEventListener('click', function () {
      copyText(reverseOutput.textContent, this);
    });
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
