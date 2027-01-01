(function () {
  'use strict';

  // U+0301, U+0307 and U+0328 are left out on purpose: they build Polish letters,
  // so the cleaner can always tell an original letter from added noise.
  // U+0340, U+0341, U+0343 and U+0344 are left out because normalization rewrites them.
  function range(from, to) {
    var list = [];
    for (var code = from; code <= to; code++) list.push(String.fromCharCode(code));
    return list;
  }
  var MARKS = {
    up: [].concat(range(0x0300, 0x0300), range(0x0302, 0x0306), range(0x0308, 0x0315),
      range(0x033D, 0x033F), range(0x034A, 0x034C), range(0x0350, 0x0352), range(0x0363, 0x036F)),
    mid: range(0x0334, 0x0338),
    down: [].concat(range(0x0316, 0x0319), range(0x031C, 0x0320), range(0x0323, 0x0326),
      range(0x0329, 0x0333), range(0x0339, 0x033C), range(0x0347, 0x0349), range(0x0353, 0x0356))
  };
  var NOISE = /[\u0300-\u036F\u0483-\u0489\u1AB0-\u1AFF\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F]/;
  var POLISH = { a: '\u0328', e: '\u0328', c: '\u0301', n: '\u0301', o: '\u0301', s: '\u0301', z: '\u0301\u0307' };
  var LIMITS = [
    ['Pseudonim na Discordzie', 32], ['Nazwa wyświetlana na X', 50], ['Bio na TikToku', 80],
    ['Bio na Instagramie', 150], ['Wiadomość na Discordzie', 2000]
  ];
  var PRESETS = [['Lekki', 2], ['Średni', 5], ['Mocny', 10], ['Ekstremalny', 18]];
  var SAMPLE = 'Zalgo nadchodzi';

  function randomFrom(seed) {
    return function () {
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function zalgo(text, level, zones, seed) {
    var random = randomFrom(seed);
    if (!zones.length) return text;
    return Array.from(text.normalize('NFC')).map(function (char) {
      if (!/[\p{L}\p{N}]/u.test(char)) return char;
      var out = char;
      var start = Math.floor(random() * zones.length);
      for (var i = 0; i < level; i++) {
        var pool = MARKS[zones[(start + i) % zones.length]];
        out += pool[Math.floor(random() * pool.length)];
      }
      return out;
    }).join('');
  }

  function clean(text, keepPolish) {
    var base = '';
    return Array.from(text.normalize('NFD')).filter(function (char) {
      if (!NOISE.test(char)) {
        base = char.toLowerCase();
        return true;
      }
      return keepPolish && (POLISH[base] || '').indexOf(char) !== -1;
    }).join('').normalize('NFC');
  }

  function init() {
    var app = document.getElementById('zg-app');
    if (!app) return;
    function el(id) { return document.getElementById('zg-' + id); }
    var input = el('input'), output = el('output'), level = el('level'), status = el('status');
    var mode = 'make', seed = 1, timer;

    function zones() {
      return ['up', 'mid', 'down'].filter(function (name) { return el(name).checked; });
    }

    function say(message) {
      status.textContent = message;
      clearTimeout(timer);
      timer = setTimeout(function () { status.textContent = ''; }, 2500);
    }

    function copy(text) {
      if (!text) return say('Najpierw wpisz tekst.');
      function fallback() {
        var box = document.createElement('textarea');
        box.value = text;
        document.body.appendChild(box);
        box.select();
        var ok = document.execCommand('copy');
        box.remove();
        say(ok ? 'Skopiowano!' : 'Nie udało się skopiować.');
      }
      if (!navigator.clipboard) return fallback();
      navigator.clipboard.writeText(text).then(function () { say('Skopiowano!'); }, fallback);
    }

    function presetText(amount) {
      return zalgo(input.value || SAMPLE, amount, ['up', 'mid', 'down'], seed);
    }

    function render() {
      var making = mode === 'make';
      var safe = el('safe').checked;
      var amount = safe ? Math.min(Number(level.value), 2) : Number(level.value);
      el('level-value').textContent = safe ? amount + ' (tryb bezpieczny)' : amount;
      output.value = making ? zalgo(input.value, amount, zones(), seed) : clean(input.value, el('keep').checked);
      el('options').hidden = !making;
      el('extras').hidden = !making;
      el('clean-options').hidden = making;
      el('shuffle').hidden = !making;
      el('png').hidden = !making;
      if (!making) return;

      var shown = output.value || zalgo(SAMPLE, amount, zones(), seed);
      el('preview').textContent = shown;
      PRESETS.forEach(function (preset, i) {
        el('presets').children[i].querySelector('.zg-sample').textContent = presetText(preset[1]);
      });
      var length = Array.from(output.value).length;
      el('count').textContent = 'Długość wyniku razem z dodanymi znakami: ' + length;
      el('fit').textContent = '';
      LIMITS.forEach(function (limit) {
        var item = document.createElement('li');
        item.textContent = (length <= limit[1] ? '✅ ' : '❌ ') + limit[0] + ' (limit ok. ' + limit[1] + ')';
        el('fit').appendChild(item);
      });
    }

    PRESETS.forEach(function (preset) {
      var card = document.createElement('div');
      card.className = 'zg-card';
      var title = document.createElement('strong');
      title.textContent = preset[0];
      var sample = document.createElement('div');
      sample.className = 'zg-sample';
      sample.setAttribute('aria-hidden', 'true');
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'zg-btn';
      button.textContent = 'Kopiuj';
      button.setAttribute('aria-label', 'Kopiuj styl: ' + preset[0]);
      button.addEventListener('click', function () { copy(presetText(preset[1])); });
      card.append(title, sample, button);
      el('presets').appendChild(card);
    });

    function downloadPng() {
      if (!output.value) return say('Najpierw wpisz tekst.');
      var canvas = document.createElement('canvas');
      var ctx = canvas.getContext('2d');
      var font = '32px sans-serif';
      var width = 1000, padding = 40;
      var lineHeight = 60 + Number(level.value) * 14;
      ctx.font = font;
      var lines = [];
      output.value.split('\n').forEach(function (paragraph) {
        var line = '';
        // Each unit is one character with its marks, so wrapping never splits them.
        (paragraph.match(/\P{M}\p{M}*/gu) || []).forEach(function (unit) {
          if (line && ctx.measureText(line + unit).width > width - padding * 2) {
            lines.push(line);
            line = '';
          }
          line += unit;
        });
        lines.push(line);
      });
      if (lines.length > 40) return say('Tekst jest za długi na obraz.');
      canvas.width = width;
      canvas.height = lines.length * lineHeight + padding * 2;
      ctx.fillStyle = '#111';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#fff';
      ctx.font = font;
      ctx.textBaseline = 'middle';
      lines.forEach(function (line, i) {
        ctx.fillText(line, padding, padding + lineHeight * i + lineHeight / 2);
      });
      var link = document.createElement('a');
      link.download = 'zalgo.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    }

    app.querySelectorAll('.zg-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        mode = tab.dataset.mode;
        app.querySelectorAll('.zg-tab').forEach(function (other) {
          other.setAttribute('aria-pressed', String(other === tab));
        });
        render();
      });
    });
    input.addEventListener('input', render);
    ['level', 'up', 'mid', 'down', 'safe', 'keep'].forEach(function (name) {
      el(name).addEventListener('input', render);
    });
    el('shuffle').addEventListener('click', function () { seed++; render(); });
    el('copy').addEventListener('click', function () { copy(output.value); });
    el('clear').addEventListener('click', function () { input.value = ''; render(); input.focus(); });
    el('png').addEventListener('click', downloadPng);
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
