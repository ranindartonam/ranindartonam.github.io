---
title: "Generator małych liter (kapitalików) z polskimi znakami"
h1: "Generator małych liter z polskimi znakami"
description: "Darmowy generator małych liter z polskimi znakami. Zamień tekst na kapitaliki Unicode, skopiuj jednym kliknięciem i wklej na Instagramie, X lub Discordzie."
slug: "small-caps"
url: "/cool-text/small-caps/"
lastmod: 2027-01-01
draft: false
---

<link rel="stylesheet" href="/css/cool-text--small-caps.css">

<div id="sc-tool">
<label for="sc-input">Wpisz lub wklej tekst:</label>
<textarea id="sc-input" placeholder="dzień dobry"></textarea>
<div class="sc-options">
<label><input type="checkbox" id="sc-strip"> Usuń polskie znaki (ą → ᴀ)</label>
<label><input type="checkbox" id="sc-q"> Użyj kapitalika Q (ꞯ)</label>
<button type="button" id="sc-clear">Wyczyść</button>
</div>
<p id="sc-warning" class="sc-warning" role="status" hidden></p>
<div id="sc-results"></div>
<ul id="sc-counter" aria-label="Liczba znaków"></ul>
<details class="sc-reverse">
<summary>Zamień kapitaliki z powrotem na zwykły tekst</summary>
<textarea id="sc-reverse-input" aria-label="Tekst zapisany kapitalikami" placeholder="ᴅᴢɪᴇɴ́ ᴅᴏʙʀʏ"></textarea>
<output id="sc-reverse-output"></output>
<button type="button" id="sc-reverse-copy">Kopiuj</button>
</details>
<noscript><p>Włącz obsługę JavaScript, aby korzystać z generatora.</p></noscript>
</div>

<script src="/js/cool-text--small-caps.js" defer></script>

Ten darmowy generator zamienia zwykły tekst na **ᴋᴀᴘɪᴛᴀʟɪᴋɪ**, czyli małe litery o kształcie wielkich. Działa w przeglądarce, bez rejestracji, i zachowuje polskie znaki.

## Jak korzystać z generatora

1. **Wpisz tekst** w polu na górze strony. Wyniki pojawiają się od razu.
2. **Ustaw opcje.** Możesz usunąć polskie znaki, jeśli na Twoim urządzeniu wyglądają źle, lub włączyć kapitalik Q.
3. **Wybierz styl:** same kapitaliki, z zachowaniem wielkich liter, rozstrzelone albo z ozdobami.
4. **Kliknij „Kopiuj”** przy wybranym stylu.
5. **Wklej tekst** w bio, nicku, poście lub wiadomości i sprawdź, jak wygląda przed publikacją.

Licznik pod wynikami dotyczy pierwszego stylu. Limity mają charakter orientacyjny, ponieważ serwisy mogą je zmieniać.

## Słowniczek pojęć

- **Małe litery (minuskuły):** zwykłe litery, np. a, b, c.
- **Wielkie litery (majuskuły, wersaliki):** duże litery, np. A, B, C.
- **Kapitaliki:** litery w kształcie wielkich, ale o wysokości zbliżonej do małych, np. ᴀ, ʙ, ᴄ.
- **Unicode:** międzynarodowy standard, który przypisuje znakom osobne kody. Dzięki niemu kapitaliki można kopiować jako tekst.
- **Znaki diakrytyczne:** kreski, kropki i ogonki, np. w literach ć, ż, ą.
- **Znak łączący:** znak Unicode nakładany na poprzednią literę, np. ogonek dodany do ᴀ.
- **Czcionka (font):** zestaw kształtów liter. Generator nie zmienia czcionki, tylko podmienia znaki.
- **Rozstrzelenie:** zwiększone odstępy między literami.

## Alfabet kapitalików

| Litery | Kapitaliki |
|---|---|
| a b c d e f g | ᴀ ʙ ᴄ ᴅ ᴇ ꜰ ɢ |
| h i j k l m n | ʜ ɪ ᴊ ᴋ ʟ ᴍ ɴ |
| o p q r s t u | ᴏ ᴘ ꞯ ʀ ꜱ ᴛ ᴜ |
| v w x y z | ᴠ ᴡ x ʏ ᴢ |
| ą ć ę ł ń | ᴀ̨ ᴄ́ ᴇ̨ ᴌ ɴ́ |
| ó ś ź ż | ᴏ́ ꜱ́ ᴢ́ ᴢ̇ |

## Jak zrobić kapitaliki w Wordzie, Dokumentach Google i CSS

- **Microsoft Word:** zaznacz tekst i naciśnij Ctrl+Shift+K (na Macu Cmd+Shift+K) albo zaznacz „Kapitaliki” w oknie „Czcionka”.
- **Dokumenty Google:** nie mają przycisku kapitalików. Użyj czcionki z dopiskiem SC, np. Alegreya SC, lub wklej wynik z generatora.
- **CSS:** dodaj regułę `font-variant: small-caps;`. Na własnej stronie to lepsze rozwiązanie niż znaki Unicode.

## Najczęstsze pytania

### Czy generator obsługuje polskie znaki?

Tak. Litera ł ma własny znak (ᴌ), a pozostałe polskie litery powstają z kapitalika i znaku łączącego. Ich wygląd zależy od czcionki na urządzeniu.

### Dlaczego niektóre litery wyglądają inaczej?

Kapitaliki pochodzą z różnych bloków Unicode, więc czcionka może rysować je nierówno. Litera X nie ma kapitalika, a Q jest słabo obsługiwane.

### Czy kapitaliki Unicode nadają się do każdego tekstu?

Nie. Czytniki ekranu mogą je odczytywać błędnie lub pomijać, a wyszukiwarki i funkcja „Znajdź” mogą ich nie rozpoznać. Używaj ich do krótkich ozdobników, nie do ważnych informacji.

## Inne narzędzia tekstowe

- [Generator odwróconego tekstu](/cool-text/upside-down/)
- [Generator tekstu Zalgo](/cool-text/zalgo-text/)