(function () {
  'use strict';

  var UP = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var LOW = 'abcdefghijklmnopqrstuvwxyz';
  var NUM = '0123456789';

  function range(map, chars, start) {
    if (start === null) return;
    Array.from(chars).forEach(function (c, i) { map[c] = String.fromCodePoint(start + i); });
  }

  function alphabet(up, low, num, fixes) {
    var map = {};
    range(map, UP, up);
    range(map, LOW, low);
    range(map, NUM, num);
    return Object.assign(map, fixes || {});
  }

  function pairs(from, to) {
    var map = {};
    var target = Array.from(to);
    Array.from(from).forEach(function (c, i) { map[c] = target[i]; });
    return map;
  }

  var smallCaps = pairs(LOW, 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ');
  var superscript = pairs(LOW + NUM, 'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ⁰¹²³⁴⁵⁶⁷⁸⁹');
  var flipped = pairs(LOW + NUM + '.,!?\'"()[]{}<>_', 'ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz0ƖᄅƐㄣϛ9ㄥ86˙\'¡¿,„)(][}{><‾');

  var circled = alphabet(0x24B6, 0x24D0, null, pairs(NUM, '⓪①②③④⑤⑥⑦⑧⑨'));
  var negCircled = alphabet(0x1F150, 0x1F150, null, pairs(NUM, '⓿❶❷❸❹❺❻❼❽❾'));

  var wide = {};
  for (var code = 33; code < 127; code++) wide[String.fromCharCode(code)] = String.fromCharCode(code + 0xFEE0);

  // [id, nazwa, kategoria, mapa, dobra zgodność, czytelny, znak łączący]
  var STYLES = [
    ['bold', 'Pogrubione', 'bold', alphabet(0x1D400, 0x1D41A, 0x1D7CE), true, true],
    ['sansBold', 'Pogrubione bezszeryfowe', 'bold', alphabet(0x1D5D4, 0x1D5EE, 0x1D7EC), true, true],
    ['italic', 'Kursywa', 'bold', alphabet(0x1D434, 0x1D44E, null, { h: 'ℎ' }), true, true],
    ['boldItalic', 'Pogrubiona kursywa', 'bold', alphabet(0x1D468, 0x1D482, null), true, true],
    ['sans', 'Bezszeryfowe', 'bold', alphabet(0x1D5A0, 0x1D5BA, 0x1D7E2), true, true],
    ['sansItalic', 'Bezszeryfowa kursywa', 'bold', alphabet(0x1D608, 0x1D622, null), true, true],
    ['mono', 'Maszynowe', 'bold', alphabet(0x1D670, 0x1D68A, 0x1D7F6), true, true],
    ['script', 'Pismo odręczne', 'fancy', alphabet(0x1D49C, 0x1D4B6, null, { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' }), true, false],
    ['boldScript', 'Pogrubione odręczne', 'fancy', alphabet(0x1D4D0, 0x1D4EA, null), true, false],
    ['fraktur', 'Gotyk', 'fancy', alphabet(0x1D504, 0x1D51E, null, { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' }), true, false],
    ['boldFraktur', 'Pogrubiony gotyk', 'fancy', alphabet(0x1D56C, 0x1D586, null), true, false],
    ['double', 'Podwójne', 'fancy', alphabet(0x1D538, 0x1D552, 0x1D7D8, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' }), true, false],
    ['smallCaps', 'Kapitaliki', 'fancy', smallCaps, true, true],
    ['wide', 'Szerokie', 'fancy', wide, true, true],
    ['super', 'Indeks górny', 'fancy', superscript, false, false],
    ['circled', 'Bąbelki', 'symbol', circled, true, false],
    ['negCircled', 'Czarne bąbelki', 'symbol', negCircled, false, false],
    ['squared', 'Kwadraty', 'symbol', alphabet(0x1F130, 0x1F130, null), false, false],
    ['negSquared', 'Czarne kwadraty', 'symbol', alphabet(0x1F170, 0x1F170, null), false, false],
    ['flip', 'Odwrócony tekst', 'effect', flipped, false, false],
    ['strike', 'Przekreślenie', 'effect', {}, true, false, '\u0336'],
    ['underline', 'Podkreślenie', 'effect', {}, true, false, '\u0332'],
    ['zalgo', 'Zalgo', 'effect', {}, false, false, '\u030D\u0323\u0351']
  ];

  var CATEGORIES = [['all', 'Wszystkie'], ['bold', 'Proste'], ['fancy', 'Ozdobne'], ['symbol', 'Symbole'], ['effect', 'Efekty']];
  var TEMPLATES = {
    'Sklep online': '🛍️ Nazwa sklepu\n✨ Nowości co tydzień\n📦 Wysyłka w całej Polsce\n👇 Zamów tutaj',
    'Twórca': '🎬 Tworzę o: ...\n📍 Warszawa\n💌 Współpraca w DM\n👇 Najnowszy film',
    'Student': '📚 Kierunek: ...\n☕ Kawa i notatki\n🌍 Kraków\n✨ Uczę się na bieżąco',
    'Gracz': '🎮 Nick: ...\n🏆 Ulubiona gra: ...\n🔴 Transmisje w piątki\n👇 Dołącz'
  };
  var SYMBOLS = ['✨', '★', '♡', '➜', '•', '✿', '☾', '✔', '📍', '📩', '👇', '｜'];
  var SAMPLE = 'Twój tekst na Instagram';
  // Wzmianki, hashtagi, e-maile i linki zostają bez zmian
  var PROTECTED = /^([@#]|https?:\/\/|www\.)|\S@\S+\.\S|^[\w-]+(\.[\w-]+)*\.[a-z]{2,}(\/\S*)?$/i;

  function clusters(text) {
    return text.match(/\P{M}\p{M}*|\p{M}+/gu) || [];
  }

  function convert(text, style) {
    var id = style[0];
    var map = style[3];
    var mark = style[6];
    var tokens = text.split(/(\s+)/).map(function (token) {
      if (!token || /^\s+$/.test(token) || PROTECTED.test(token)) return token;
      var parts = clusters(token.normalize('NFD')).map(function (cluster) {
        var chars = Array.from(cluster);
        var base = chars.shift();
        if (id === 'smallCaps' || id === 'super' || id === 'flip') base = map[base] || map[base.toLowerCase()] || base;
        else base = map[base] || base;
        return base + chars.join('') + (mark || '');
      });
      if (id === 'flip') parts.reverse();
      return parts.join('').normalize('NFC');
    });
    if (id === 'flip') tokens.reverse();
    return tokens.join('');
  }

  function load(key) {
    try {
      var value = JSON.parse(localStorage.getItem(key));
      return Array.isArray(value) ? value : [];
    } catch (e) {
      return [];
    }
  }

  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* brak dostępu do pamięci */ }
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function button(label, onClick, className) {
    var node = el('button', 'igf-btn' + (className ? ' ' + className : ''), label);
    node.type = 'button';
    node.addEventListener('click', onClick);
    return node;
  }

  function init() {
    var app = document.getElementById('igf-app');
    if (!app) {
      // Gdy generator stron usuwa HTML z Markdown, wstaw narzędzie przed pierwszym nagłówkiem H2
      var heading = document.querySelector('main h2, article h2, h2');
      if (!heading) return;
      app = document.createElement('div');
      app.id = 'igf-app';
      heading.parentNode.insertBefore(app, heading);
    }
    if (app.dataset.ready) return;
    app.dataset.ready = '1';
    app.textContent = '';

    var favorites = load('igf-favorites');
    var history = load('igf-history');
    var category = 'all';
    var previewStyle = STYLES[0];

    var input = el('textarea', 'igf-input');
    input.placeholder = 'Wpisz lub wklej tekst...';
    input.setAttribute('aria-label', 'Tekst do zamiany na ozdobne czcionki');
    var counter = el('div', 'igf-row igf-count');
    var status = el('div', 'igf-status');
    status.setAttribute('role', 'status');
    var list = el('div', 'igf-list');
    var filters = el('div', 'igf-row');
    var preview = el('div', 'igf-preview');
    var bio = el('div', 'igf-bio');
    var historyBox = el('div', 'igf-row');

    function insert(text) {
      input.setRangeText(text, input.selectionStart, input.selectionEnd, 'end');
      input.focus();
      render();
    }

    function copy(text) {
      function done() {
        status.textContent = 'Skopiowano! Wklej tekst na Instagramie.';
        history = [text].concat(history.filter(function (t) { return t !== text; })).slice(0, 5);
        save('igf-history', history);
        renderHistory();
      }
      function fallback() {
        var area = el('textarea');
        area.value = text;
        document.body.appendChild(area);
        area.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        area.remove();
        if (ok) done();
        else status.textContent = 'Nie udało się skopiować. Zaznacz tekst ręcznie.';
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    }

    function renderHistory() {
      historyBox.textContent = '';
      if (!history.length) {
        historyBox.textContent = 'Brak skopiowanych tekstów.';
        return;
      }
      history.forEach(function (text) {
        var label = Array.from(text).slice(0, 24).join('');
        historyBox.appendChild(button(label, function () { copy(text); }));
      });
      historyBox.appendChild(button('Wyczyść historię', function () {
        history = [];
        save('igf-history', history);
        renderHistory();
      }));
    }

    function render() {
      var text = input.value || SAMPLE;
      var length = Array.from(input.value).length;
      counter.textContent = '';
      [['Bio', 150], ['Opis posta', 2200]].forEach(function (limit) {
        counter.appendChild(el('span', length > limit[1] ? 'igf-over' : '', limit[0] + ': ' + length + '/' + limit[1]));
      });

      list.textContent = '';
      STYLES.filter(function (s) { return category === 'all' || s[2] === category; })
        .sort(function (a, b) { return favorites.includes(b[0]) - favorites.includes(a[0]); })
        .forEach(function (style) {
          var output = convert(text, style);
          var card = el('div', 'igf-card');
          card.appendChild(el('div', 'igf-name', style[1]));
          card.appendChild(el('div', 'igf-out', output));
          var tags = el('div', 'igf-row');
          tags.appendChild(el('span', 'igf-tag ' + (style[4] ? 'igf-ok' : 'igf-warn'), style[4] ? 'Dobra zgodność' : 'Sprawdź na telefonie'));
          tags.appendChild(el('span', 'igf-tag ' + (style[5] ? 'igf-ok' : 'igf-warn'), style[5] ? 'Czytelny' : 'Tylko na krótkie hasła'));
          card.appendChild(tags);
          var actions = el('div', 'igf-row');
          actions.appendChild(button('Kopiuj', function () { copy(output); }, 'igf-primary'));
          actions.appendChild(button('Podgląd', function () {
            previewStyle = style;
            bio.textContent = convert(input.value || SAMPLE, style);
            preview.scrollIntoView({ block: 'nearest' });
          }));
          var isFavorite = favorites.includes(style[0]);
          var star = button(isFavorite ? '★' : '☆', function () {
            favorites = isFavorite ? favorites.filter(function (f) { return f !== style[0]; }) : favorites.concat(style[0]);
            save('igf-favorites', favorites);
            render();
          });
          star.setAttribute('aria-label', 'Ulubiony styl: ' + style[1]);
          star.setAttribute('aria-pressed', String(isFavorite));
          actions.appendChild(star);
          card.appendChild(actions);
          list.appendChild(card);
        });

      bio.textContent = convert(text, previewStyle);
    }

    CATEGORIES.forEach(function (item) {
      var node = button(item[1], function () {
        category = item[0];
        Array.from(filters.children).forEach(function (b) { b.setAttribute('aria-pressed', String(b === node)); });
        render();
      });
      node.setAttribute('aria-pressed', String(item[0] === category));
      filters.appendChild(node);
    });

    var tools = el('div', 'igf-row');
    var select = el('select', 'igf-select');
    select.setAttribute('aria-label', 'Styl dla zaznaczonego fragmentu');
    STYLES.forEach(function (style) {
      var option = el('option', '', style[1]);
      option.value = style[0];
      select.appendChild(option);
    });
    tools.appendChild(select);
    tools.appendChild(button('Zastosuj do zaznaczenia', function () {
      var selected = input.value.slice(input.selectionStart, input.selectionEnd);
      if (!selected) {
        status.textContent = 'Najpierw zaznacz fragment tekstu.';
        return;
      }
      insert(convert(selected, STYLES.find(function (s) { return s[0] === select.value; })));
    }));
    tools.appendChild(button('Pusta linia', function () { insert('\n\u2800\n'); }));
    tools.appendChild(button('Wyczyść', function () { input.value = ''; input.focus(); render(); }));

    var symbols = el('div', 'igf-row');
    SYMBOLS.forEach(function (symbol) {
      symbols.appendChild(button(symbol, function () { insert(symbol); }));
    });

    var templates = el('details');
    templates.appendChild(el('summary', '', 'Szablony bio'));
    var templateRow = el('div', 'igf-row');
    Object.keys(TEMPLATES).forEach(function (name) {
      templateRow.appendChild(button(name, function () {
        input.value = TEMPLATES[name];
        render();
      }));
    });
    templates.appendChild(templateRow);

    var previewHead = el('div', 'igf-row');
    previewHead.appendChild(el('div', 'igf-avatar'));
    previewHead.appendChild(el('strong', '', 'twoj_profil'));
    preview.appendChild(previewHead);
    preview.appendChild(bio);

    var historyDetails = el('details');
    historyDetails.appendChild(el('summary', '', 'Historia kopiowania'));
    historyDetails.appendChild(historyBox);

    [input, counter, tools, symbols, templates, filters, status, list, preview, historyDetails]
      .forEach(function (node) { app.appendChild(node); });

    input.addEventListener('input', render);
    render();
    renderHistory();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
