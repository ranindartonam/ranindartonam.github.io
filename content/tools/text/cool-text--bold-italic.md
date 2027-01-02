---
title: "Pogrubienie i kursywa online – generator do kopiowania"
h1: "Pogrubienie / kursywa"
description: "Pogrubienie i kursywa online: wpisz tekst, wybierz styl i skopiuj go na Instagram, LinkedIn lub X. Darmowy generator czcionek z podglądem, bez rejestracji."
slug: "bold-italic"
url: "/cool-text/bold-italic/"
lastmod: 2027-01-02
draft: false
css: ["css/cool-text--bold-italic.css"]
js: ["js/cool-text--bold-italic.js"]
---

Wpisz tekst, wybierz styl i skopiuj gotowy wynik. Generator tworzy **pogrubienie, kursywę** i inne style ze znaków Unicode, które możesz wkleić do postów, opisów profilu i wiadomości.

<div class="bi-tool" id="bi-tool">
<div class="bi-top">
<label for="bi-input">Twój tekst</label>
<button type="button" id="bi-theme" aria-pressed="false">Tryb ciemny</button>
</div>
<div class="bi-toolbar" role="group" aria-label="Formatowanie zaznaczonego tekstu">
<button type="button" data-format="sansBold"><b>Pogrubienie</b></button>
<button type="button" data-format="sansItalic"><i>Kursywa</i></button>
<button type="button" data-format="sansBoldItalic"><b><i>Oba style</i></b></button>
<button type="button" data-format="underline"><u>Podkreślenie</u></button>
<button type="button" data-format="strike"><s>Przekreślenie</s></button>
<button type="button" data-format="plain">Usuń formatowanie</button>
</div>
<textarea id="bi-input" rows="5" placeholder="Wpisz lub wklej tekst…">Dzień dobry</textarea>
<label class="bi-check"><input type="checkbox" id="bi-stroke-l"> Stylizuj też literę „ł” (wygląd zależy od urządzenia)</label>
<div class="bi-actions">
<button type="button" id="bi-copy-input" class="bi-primary">Kopiuj tekst z pola</button>
<button type="button" id="bi-clear">Wyczyść</button>
</div>
<p id="bi-status" class="bi-status" role="status" aria-live="polite"></p>
<p id="bi-warning" class="bi-warning" hidden>Uwaga: czytniki ekranu mogą źle odczytywać stylizowane znaki, a wyszukiwarki w aplikacjach mogą ich nie znaleźć. Używaj ich tylko do krótkich wyróżnień.</p>
<h2>Gotowe style</h2>
<div id="bi-results" class="bi-results"></div>
<noscript><p>Aby korzystać z generatora, włącz JavaScript.</p></noscript>
<h2>Podgląd na platformie</h2>
<label for="bi-platform">Platforma</label>
<select id="bi-platform">
<option value="instagram" data-limit="2200">Instagram – opis posta</option>
<option value="bio" data-limit="150">Instagram – bio</option>
<option value="x" data-limit="280">X (Twitter) – post</option>
<option value="linkedin" data-limit="3000">LinkedIn – post</option>
</select>
<div id="bi-preview" class="bi-preview"></div>
<p id="bi-counter" class="bi-counter"></p>
<h2>Ostatnio skopiowane</h2>
<ul id="bi-history" class="bi-history"></ul>
<button type="button" id="bi-history-clear">Wyczyść historię</button>
</div>

## Jak korzystać z generatora

1. **Wpisz lub wklej tekst** w polu „Twój tekst”.
2. **Sformatuj fragment:** zaznacz słowo i kliknij np. „Pogrubienie”. Bez zaznaczenia zmieni się cały tekst.
3. **Albo wybierz gotowy styl** z listy i kliknij „Kopiuj”.
4. **Sprawdź podgląd** i licznik znaków dla wybranej platformy.
5. **Wklej tekst** w aplikacji (Ctrl+V, na Macu Cmd+V, na telefonie przytrzymaj pole i wybierz „Wklej”).

Gwiazdka przy stylu przypina go na górę listy. Ulubione i historia są zapisywane tylko w Twojej przeglądarce.

## Słowniczek: co oznaczają nazwy stylów

| Pojęcie | Opis | Przykład |
|---|---|---|
| Pogrubienie (bold) | Grubsze litery, które przyciągają wzrok. | 𝗧𝗲𝗸𝘀𝘁 |
| Kursywa (italic) | Litery pochylone, dobre do cytatów i tytułów. | 𝘛𝘦𝘬𝘴𝘵 |
| Pogrubiona kursywa | Połączenie grubych i pochylonych liter. | 𝙏𝙚𝙠𝙨𝙩 |
| Szeryfowy (serif) | Litery z małymi kreskami na końcach, bardziej klasyczne. | 𝐓𝐞𝐤𝐬𝐭 |
| Bezszeryfowy (sans-serif) | Proste litery bez ozdobnych kresek. | 𝖳𝖾𝗄𝗌𝗍 |
| Pismo odręczne (script) | Styl przypominający ręczne pismo. | 𝒯ℯ𝓀𝓈𝓉 |
| Gotyk (fraktur) | Dawny, ozdobny krój o łamanych liniach. | 𝔗𝔢𝔨𝔰𝔱 |
| Podwójny kontur | Litery z podwójną linią, znane z matematyki. | 𝕋𝕖𝕜𝕤𝕥 |
| Maszynowy (monospace) | Każda litera ma taką samą szerokość. | 𝚃𝚎𝚔𝚜𝚝 |
| Podkreślenie | Linia pod tekstem. | T̲e̲k̲s̲t̲ |
| Przekreślenie | Linia przez środek tekstu. | T̶e̶k̶s̶t̶ |
| Unicode | Światowy standard znaków obsługiwany przez urządzenia i aplikacje. | U+1D5D4 |

## Kiedy używać pogrubienia i kursywy

- **Media społecznościowe:** wyróżnij nagłówek posta lub jedno ważne słowo.
- **Bio i nazwa profilu:** nadaj opisowi własny charakter.
- **Wiadomości:** podkreśl datę, godzinę lub warunek.

Nie stylizuj całych akapitów, linków, hashtagów ani @wzmianek. Mogą przestać działać i trudniej je przeczytać.

## Najczęstsze pytania

### Czy to jest prawdziwa czcionka?

Nie. To osobne znaki Unicode, które wyglądają jak inny krój pisma. Dlatego styl zostaje po wklejeniu.

### Dlaczego widzę puste kwadraty?

Urządzenie lub aplikacja nie ma czcionki z tymi znakami. Wybierz inny styl, najlepiej bezszeryfowy.

### Czy polskie znaki działają?

Litery ą, ć, ę, ń, ó, ś, ź i ż są stylizowane z zachowaniem znaków diakrytycznych, choć ich położenie może się różnić między urządzeniami. Litera ł domyślnie pozostaje zwykła.

### Dlaczego cyfry czasem się nie zmieniają?

Unicode nie ma osobnych cyfr dla wszystkich stylów, np. dla samej kursywy.

### Czy mój tekst jest wysyłany na serwer?

Generator przetwarza tekst w Twojej przeglądarce i sam nigdzie go nie wysyła.