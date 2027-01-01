(function () {
  'use strict';

  var root = document.getElementById('stt');
  if (!root) return;

  var STYLES = [
    { name: 'Przekreślenie', marks: '\u0336' },
    { name: 'Krótka kreska', marks: '\u0335' },
    { name: 'Falowane przekreślenie', marks: '\u0334' },
    { name: 'Ukośnik', marks: '\u0337' },
    { name: 'Długi ukośnik', marks: '\u0338' },
    { name: 'Podkreślenie', marks: '\u0332' },
    { name: 'Podwójne podkreślenie', marks: '\u0333' },
    { name: 'Kropki pod tekstem', marks: '\u0323' },
    { name: 'Fala pod tekstem', marks: '\u0330' },
    { name: 'Przekreślenie z podkreśleniem', marks: '\u0336\u0332' },
    { name: 'Format WhatsApp', wrap: '~' },
    { name: 'Format Discord', wrap: '~~' }
  ];
  var SAMPLE = 'Przekreślony tekst';

  function el(id) { return document.getElementById(id); }
  var input = el('stt-input');
  var results = el('stt-results');
  var preview = el('stt-preview');
  var counts = el('stt-counts');
  var status = el('stt-status');
  var view = el('stt-view');
  var active = 0;
  var cards = [];

  var segmenter = window.Intl && Intl.Segmenter ? new Intl.Segmenter('pl') : null;
  function graphemes(text) {
    if (!segmenter) return Array.from(text);
    return Array.from(segmenter.segment(text), function (s) { return s.segment; });
  }

  var EMOJI = /\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20E3/u;

  function protectedRanges(text) {
    var pattern = /(https?:\/\/\S+|www\.\S+|[^\s@]+@[^\s@]+\.[^\s@]+)|(^|[^\p{L}\p{N}_])([#@][\p{L}\p{N}_]+)/gu;
    var ranges = [];
    var match;
    while ((match = pattern.exec(text)) !== null) {
      if (match[1]) {
        var link = match[1].replace(/[.,;:!?)\]]+$/, '');
        ranges.push([match.index, match.index + link.length]);
      } else {
        var start = match.index + match[2].length;
        ranges.push([start, start + match[3].length]);
      }
    }
    return ranges;
  }

  function convert(text, style) {
    var start = 0;
    var end = text.length;
    if (el('stt-selection').checked) {
      start = input.value ? input.selectionStart : 0;
      end = input.value ? input.selectionEnd : 0;
    }
    if (style.wrap) {
      // Znaczniki aplikacji działają osobno w każdym wierszu i bez spacji przy tyldach.
      var part = text.slice(start, end).split('\n').map(function (line) {
        return line.replace(/^(\s*)(.*?)(\s*)$/, function (all, before, body, after) {
          return body ? before + style.wrap + body + style.wrap + after : all;
        });
      }).join('\n');
      return text.slice(0, start) + part + text.slice(end);
    }
    var skipSpaces = el('stt-spaces').checked;
    var skipEmoji = el('stt-emoji').checked;
    var ranges = el('stt-links').checked ? protectedRanges(text) : [];
    var position = 0;
    return graphemes(text).map(function (char) {
      var at = position;
      position += char.length;
      var skip = at < start || at >= end || /[\r\n]/.test(char) ||
        (skipSpaces && /^\s+$/.test(char)) ||
        (skipEmoji && EMOJI.test(char)) ||
        ranges.some(function (r) { return at >= r[0] && at < r[1]; });
      return skip ? char : char + style.marks;
    }).join('');
  }

  // X liczy część znaków podwójnie, a każdy link jako 23.
  function countForX(text) {
    var total = 0;
    var rest = text.replace(/https?:\/\/\S+/g, function () { total += 23; return ''; });
    graphemes(rest.normalize('NFC')).forEach(function (char) {
      if (EMOJI.test(char)) { total += 2; return; }
      Array.from(char).forEach(function (c) {
        var n = c.codePointAt(0);
        var single = n <= 4351 || (n >= 8192 && n <= 8205) ||
          (n >= 8208 && n <= 8223) || (n >= 8242 && n <= 8247);
        total += single ? 1 : 2;
      });
    });
    return total;
  }

  function updateCounts(text) {
    var plain = Array.from(text).length;
    var limits = [
      ['X (post)', countForX(text), 280],
      ['Instagram (bio)', plain, 150],
      ['Instagram (podpis)', plain, 2200],
      ['Discord (wiadomość)', plain, 2000]
    ];
    counts.textContent = '';
    limits.forEach(function (row) {
      var item = document.createElement('li');
      item.textContent = row[0] + ': ' + row[1] + ' / ' + row[2];
      if (row[1] > row[2]) item.className = 'stt-over';
      counts.appendChild(item);
    });
  }

  function currentText() {
    return input.value ? convert(input.value, STYLES[active]) : '';
  }

  function render() {
    var text = input.value;
    cards.forEach(function (card, i) {
      if (text) {
        card.output.textContent = convert(text, STYLES[i]);
      } else {
        var w = STYLES[i].wrap;
        card.output.textContent = w ? w + SAMPLE + w :
          graphemes(SAMPLE).map(function (c) { return c + STYLES[i].marks; }).join('');
      }
      card.copy.disabled = !text;
      card.box.classList.toggle('stt-active', i === active);
      card.show.setAttribute('aria-pressed', String(i === active));
    });
    var result = currentText();
    preview.textContent = result || 'Tu pojawi się podgląd.';
    updateCounts(result);
    el('stt-png').disabled = !result;
    var noSelection = el('stt-selection').checked && input.selectionStart === input.selectionEnd;
    status.textContent = noSelection ? 'Zaznacz w polu tekst, który chcesz przekreślić.' : '';
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.className = 'stt-hidden';
    document.body.appendChild(area);
    area.select();
    var ok = document.execCommand('copy');
    area.remove();
    return ok;
  }

  function copy(text) {
    function done(ok) {
      status.textContent = ok ? 'Skopiowano do schowka.' : 'Nie udało się skopiować. Zaznacz wynik ręcznie.';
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
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.addEventListener('click', onClick);
    return b;
  }

  STYLES.forEach(function (style, i) {
    var box = document.createElement('div');
    box.className = 'stt-card';
    var title = document.createElement('strong');
    title.textContent = style.name;
    var output = document.createElement('div');
    output.className = 'stt-output';
    var copyButton = button('Kopiuj', function () { copy(convert(input.value, style)); });
    var showButton = button('Podgląd', function () { active = i; render(); });
    box.append(title, output, copyButton, showButton);
    results.appendChild(box);
    cards.push({ box: box, output: output, copy: copyButton, show: showButton });
  });

  function wrapLines(context, text, width) {
    var lines = [];
    text.split('\n').forEach(function (paragraph) {
      var line = '';
      paragraph.split(/( )/).forEach(function (word) {
        if (context.measureText(line + word).width <= width) { line += word; return; }
        if (line.trim()) lines.push(line);
        line = '';
        graphemes(word).forEach(function (char) {
          if (line && context.measureText(line + char).width > width) {
            lines.push(line);
            line = '';
          }
          line += char;
        });
      });
      lines.push(line);
    });
    return lines;
  }

  function downloadPng() {
    var canvas = document.createElement('canvas');
    var context = canvas.getContext('2d');
    var font = '32px Arial, sans-serif';
    context.font = font;
    var lines = wrapLines(context, currentText(), 920);
    if (lines.length > 100) {
      status.textContent = 'Tekst jest za długi na obraz. Skróć go do około 100 wierszy.';
      return;
    }
    canvas.width = 1000;
    canvas.height = 80 + lines.length * 52;
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#111111';
    context.font = font;
    context.textBaseline = 'middle';
    lines.forEach(function (line, i) { context.fillText(line, 40, 66 + i * 52); });
    var link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = 'przekreslony-tekst.png';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  ['input', 'select', 'keyup', 'mouseup'].forEach(function (name) {
    input.addEventListener(name, render);
  });
  document.addEventListener('selectionchange', function () {
    if (document.activeElement === input) render();
  });
  ['stt-selection', 'stt-spaces', 'stt-links', 'stt-emoji'].forEach(function (id) {
    el(id).addEventListener('change', render);
  });
  view.addEventListener('change', function () {
    preview.className = 'stt-preview stt-' + view.value;
  });
  el('stt-clean').addEventListener('click', function () {
    input.value = input.value.normalize('NFC')
      .replace(/[\u0323\u0330\u0332-\u0338]/g, '')
      .replace(/~~([^~\n]+)~~/g, '$1')
      .replace(/~([^~\n]+)~/g, '$1');
    el('stt-selection').checked = false;
    render();
    status.textContent = 'Usunięto przekreślenie.';
  });
  el('stt-clear').addEventListener('click', function () {
    input.value = '';
    render();
    input.focus();
  });
  el('stt-png').addEventListener('click', downloadPng);

  render();
})();
