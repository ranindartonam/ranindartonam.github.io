---
title: "Generator przekreślonego tekstu"
h1: "Generator przekreślonego tekstu"
slug: "strikethrough-text"
url: "/cool-text/strikethrough-text/"
description: "Generator przekreślonego tekstu online: przekreśl cały tekst lub fragment, skopiuj wynik na WhatsApp, Instagram, Discord i X albo pobierz go jako PNG."
lastmod: 2027-01-01
draft: false
---

Wpisz tekst, wybierz styl i skopiuj wynik. Możesz przekreślić całość albo tylko fragment, na przykład starą cenę czy nieaktualną datę.

<link rel="stylesheet" href="/css/cool-text--strikethrough-text.css">
<div id="stt" class="stt">
<noscript><p>Włącz JavaScript, aby korzystać z generatora.</p></noscript>
<label class="stt-label" for="stt-input">Twój tekst</label>
<textarea id="stt-input" rows="4" placeholder="Np. Cena: 199 zł 149 zł"></textarea>
<fieldset class="stt-options">
<legend>Opcje</legend>
<label><input type="checkbox" id="stt-selection"> Tylko zaznaczony fragment</label>
<label><input type="checkbox" id="stt-spaces"> Nie przekreślaj spacji</label>
<label><input type="checkbox" id="stt-links" checked> Pomiń linki, e-maile, #hashtagi i @wzmianki</label>
<label><input type="checkbox" id="stt-emoji" checked> Pomiń emoji</label>
</fieldset>
<div class="stt-actions">
<button type="button" id="stt-clean">Usuń przekreślenie</button>
<button type="button" id="stt-clear">Wyczyść pole</button>
</div>
<p id="stt-status" class="stt-status" role="status" aria-live="polite"></p>
<div id="stt-results" class="stt-results"></div>
<div class="stt-preview-panel">
<label class="stt-label" for="stt-view">Podgląd wybranego stylu</label>
<select id="stt-view">
<option value="chat">Czat</option>
<option value="post">Post</option>
<option value="bio">Bio</option>
</select>
<div id="stt-preview" class="stt-preview stt-chat"></div>
<ul id="stt-counts" class="stt-counts"></ul>
<button type="button" id="stt-png">Pobierz jako PNG</button>
</div>
</div>
<script src="/js/cool-text--strikethrough-text.js" defer></script>

## Jak korzystać z generatora

1. Wpisz lub wklej tekst w polu „Twój tekst”.
2. Aby przekreślić tylko część, zaznacz ją w polu i włącz opcję „Tylko zaznaczony fragment”.
3. Ustaw, czy pomijać spacje, linki lub emoji.
4. Kliknij „Kopiuj” przy wybranym stylu i wklej wynik tam, gdzie chcesz.
5. Kliknij „Podgląd”, aby sprawdzić wygląd i liczbę znaków albo pobrać obraz PNG.

## Dostępne style

| Styl | Opis |
| --- | --- |
| Przekreślenie | Długa pozioma linia przez środek liter. |
| Krótka kreska | Krótsza linia, często z przerwami między literami. |
| Falowane przekreślenie | Tylda nałożona na środek litery. |
| Ukośnik | Krótka skośna kreska przez każdy znak. |
| Długi ukośnik | Dłuższa skośna kreska przez każdy znak. |
| Podkreślenie | Linia pod tekstem. |
| Podwójne podkreślenie | Dwie linie pod tekstem. |
| Kropki pod tekstem | Kropka pod każdym znakiem. |
| Fala pod tekstem | Falista linia pod tekstem. |
| Przekreślenie z podkreśleniem | Linia przez środek i druga pod spodem. |
| Format WhatsApp | Tekst między tyldami: `~tekst~`. |
| Format Discord | Tekst między podwójnymi tyldami: `~~tekst~~`. |

## Słowniczek pojęć

- **Przekreślony tekst:** tekst z linią przez środek, który pokazuje, że coś jest nieaktualne lub poprawione.
- **Unicode:** międzynarodowy standard, który przypisuje numery literom, symbolom i emoji.
- **Znak łączący:** znak Unicode nakładany na poprzedzającą go literę. Tak powstaje efekt przekreślenia.
- **Format aplikacji:** symbole takie jak `~`, które dana aplikacja sama zamienia na przekreślenie.
- **Markdown:** prosty sposób formatowania tekstu za pomocą symboli, używany między innymi na Discordzie.
- **Hashtag:** słowo poprzedzone znakiem `#`, które grupuje treści na dany temat.
- **Wzmianka:** nazwa użytkownika poprzedzona znakiem `@`.
- **Emoji:** małe obrazki wstawiane w tekście.
- **Licznik znaków:** informacja, ile miejsca zajmuje wynik w porównaniu z limitem platformy.
- **PNG:** format pliku graficznego. Obraz wygląda tak samo niezależnie od aplikacji, w której go otworzysz.

## Ograniczenia

- Wygląd zależy od czcionki i urządzenia. Linia może być przerywana lub przesunięta.
- Niektóre pisma, na przykład chińskie, japońskie i koreańskie, mogą wyświetlać się niepoprawnie.
- Czytniki ekranu mogą błędnie odczytywać tekst ze znakami łączącymi. Nie używaj go w ważnych informacjach.
- Wyszukiwarka w aplikacji może nie znaleźć tak zapisanych słów.
- Liczniki znaków są orientacyjne. Platformy mogą zmieniać limity i sposób liczenia.

## Najczęstsze pytania

### Jak przekreślić tekst na WhatsAppie?

Użyj stylu „Format WhatsApp” i wklej wynik do czatu. WhatsApp zamieni tekst między tyldami na przekreślony.

### Czy przekreślony tekst zajmuje więcej znaków?

Tak. Każda kreska to dodatkowy znak, dlatego przed publikacją sprawdź licznik.

### Jak usunąć przekreślenie?

Wklej tekst do pola i kliknij „Usuń przekreślenie”.

### Czy mój tekst jest wysyłany na serwer?

Skrypt generatora przetwarza tekst w przeglądarce i nigdzie go nie wysyła.