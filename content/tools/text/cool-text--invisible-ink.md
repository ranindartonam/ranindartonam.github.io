---
title: "Niewidzialny tusz – generator tekstu"
h1: "Niewidzialny tusz"
slug: "invisible-ink"
url: "/cool-text/invisible-ink/"
description: "Niewidzialny tusz online: stwórz ozdobny lub pusty tekst, ukryj tajną wiadomość i wykryj niewidoczne znaki. Darmowy generator, kopiuj i wklej w sekundę."
lastmod: 2026-12-31
draft: false
---

<link rel="stylesheet" href="/css/cool-text--invisible-ink.css">

<div id="ink-tool" class="ink">
<div class="ink-tabs" role="tablist" aria-label="Narzędzia">
<button type="button" role="tab" id="tab-style" aria-controls="panel-style">Efekt tuszu</button>
<button type="button" role="tab" id="tab-blank" aria-controls="panel-blank">Pusty tekst</button>
<button type="button" role="tab" id="tab-secret" aria-controls="panel-secret">Ukryta wiadomość</button>
<button type="button" role="tab" id="tab-reveal" aria-controls="panel-reveal">Odkryj dotykiem</button>
<button type="button" role="tab" id="tab-clean" aria-controls="panel-clean">Wykrywacz</button>
</div>
<section class="ink-panel" id="panel-style" role="tabpanel" aria-labelledby="tab-style">
<label for="style-in">Wpisz tekst</label>
<textarea id="style-in" rows="3" placeholder="Np. Tajna wiadomość"></textarea>
<div class="ink-row">
<label for="style-type">Styl</label>
<select id="style-type">
<option value="millions">Tusz ҉</option>
<option value="strike">Przekreślenie</option>
<option value="slash">Ukośnik</option>
<option value="blocks">Zamazanie ░</option>
<option value="zalgo">Lekkie zalgo</option>
</select>
<label for="style-level">Intensywność</label>
<input type="range" id="style-level" min="1" max="3" value="3">
</div>
<label for="style-out">Wynik</label>
<textarea id="style-out" rows="3" readonly></textarea>
<div class="ink-row">
<button type="button" data-copy="style-out">Kopiuj</button>
<button type="button" data-clear="style-in">Wyczyść</button>
</div>
</section>
<section class="ink-panel" id="panel-blank" role="tabpanel" aria-labelledby="tab-blank">
<div class="ink-row">
<label for="blank-type">Znak</label>
<select id="blank-type">
<option value="3164">Hangul Filler (U+3164)</option>
<option value="2800">Pusty Braille (U+2800)</option>
<option value="200B">Spacja zerowej szerokości (U+200B)</option>
</select>
<label for="blank-count">Liczba znaków</label>
<input type="number" id="blank-count" min="1" max="500" value="1">
</div>
<label for="blank-out">Pusty tekst (w polu nic nie widać)</label>
<textarea id="blank-out" rows="2" readonly></textarea>
<p id="blank-info" class="ink-note"></p>
<div class="ink-row">
<button type="button" data-copy="blank-out">Kopiuj pusty tekst</button>
</div>
</section>
<section class="ink-panel" id="panel-secret" role="tabpanel" aria-labelledby="tab-secret">
<h3>Ukryj</h3>
<label for="secret-cover">Widoczny tekst</label>
<input type="text" id="secret-cover" placeholder="Np. Miłego dnia!">
<label for="secret-msg">Tajna wiadomość</label>
<textarea id="secret-msg" rows="2" maxlength="500"></textarea>
<label for="secret-out">Tekst z ukrytą wiadomością</label>
<textarea id="secret-out" rows="2" readonly></textarea>
<div class="ink-row">
<button type="button" data-copy="secret-out">Kopiuj</button>
</div>
<h3>Odczytaj</h3>
<label for="decode-in">Wklej otrzymany tekst</label>
<textarea id="decode-in" rows="2"></textarea>
<p id="decode-out" class="ink-result" aria-live="polite"></p>
</section>
<section class="ink-panel" id="panel-reveal" role="tabpanel" aria-labelledby="tab-reveal">
<label for="reveal-in">Wiadomość do zakrycia</label>
<textarea id="reveal-in" rows="2" maxlength="500"></textarea>
<p class="ink-note">Podgląd: kliknij lub dotknij, aby odkryć albo zakryć.</p>
<button type="button" id="reveal-box" class="ink-cover" aria-pressed="false"><span id="reveal-text"></span></button>
<div class="ink-row">
<button type="button" id="reveal-link">Kopiuj link do wiadomości</button>
</div>
</section>
<section class="ink-panel" id="panel-clean" role="tabpanel" aria-labelledby="tab-clean">
<label for="clean-in">Wklej tekst do sprawdzenia</label>
<textarea id="clean-in" rows="3"></textarea>
<p id="clean-info" class="ink-result" aria-live="polite"></p>
<label for="clean-out">Oczyszczony tekst</label>
<textarea id="clean-out" rows="3" readonly></textarea>
<div class="ink-row">
<button type="button" data-copy="clean-out">Kopiuj czysty tekst</button>
</div>
</section>
<p id="ink-status" class="ink-status" role="status" aria-live="polite"></p>
</div>

<script src="/js/cool-text--invisible-ink.js" defer></script>

Generator tworzy ozdobny „tusz”, puste znaki i ukryte wiadomości. Wszystko działa w Twojej przeglądarce, a wpisany tekst nie jest wysyłany na serwer.

## Jak korzystać z narzędzia

### Efekt tuszu

1. Wpisz tekst.
2. Wybierz styl i intensywność.
3. Kliknij **Kopiuj** i wklej wynik w wybranym miejscu.

### Pusty tekst

1. Wybierz znak i liczbę powtórzeń (od 1 do 500).
2. Kliknij **Kopiuj pusty tekst**.
3. Wklej w polu wiadomości, opisu lub nazwy. Jeśli aplikacja usunie znak, spróbuj innego.

### Ukryta wiadomość

1. Wpisz widoczny tekst i tajną wiadomość.
2. Skopiuj wynik i wyślij go odbiorcy.
3. Odbiorca wkleja całość w polu **Odczytaj**.

### Odkryj dotykiem

1. Wpisz wiadomość i sprawdź podgląd.
2. Skopiuj link i wyślij go. Odbiorca dotyka zasłony, aby przeczytać treść.

### Wykrywacz

1. Wklej podejrzany tekst.
2. Sprawdź listę znalezionych znaków.
3. Skopiuj oczyszczoną wersję.

## Słowniczek pojęć

- **Niewidzialny tusz:** tutaj to efekt, który utrudnia czytanie tekstu. W iMessage tak nazywa się animowana zasłona odkrywana dotknięciem.
- **Unicode:** światowy standard, który przypisuje numer każdemu znakowi.
- **Znak łączący:** znak nakładany na poprzednią literę, np. ҉.
- **Tusz ҉:** cyrylicki znak milionów (U+0489) dodawany do liter.
- **Przekreślenie i ukośnik:** linie nakładane na litery.
- **Zamazanie ░:** litery są zastępowane blokami, więc oryginału nie da się z nich odczytać.
- **Zalgo:** dodatkowe znaczki nad i pod literami, dające efekt „zakłóceń”.
- **Hangul Filler:** znak z alfabetu koreańskiego, który zwykle wygląda jak puste miejsce.
- **Pusty Braille:** wzór brajlowski bez żadnej kropki.
- **Spacja zerowej szerokości:** znak, który nie zajmuje miejsca na ekranie.
- **Ukryta wiadomość:** tekst zapisany znakami o zerowej szerokości wewnątrz zwykłego zdania.

## Najczęstsze pytania

### Czy to jest szyfrowanie?

Nie. Ukrytą wiadomość i link może odczytać każdy, kto je otrzyma i użyje odpowiedniego narzędzia. Nie przesyłaj w ten sposób haseł ani danych osobowych.

### Czy efekt działa w każdej aplikacji?

Nie zawsze. Aplikacje i czcionki mogą wyświetlać znaki inaczej lub je usuwać. Przed wysłaniem zrób próbę, np. wysyłając wiadomość do siebie.

### Czy to to samo co niewidzialny tusz na iPhonie?

Nie. Efektu iMessage nie da się przenieść zwykłym kopiowaniem. Zakładka **Odkryj dotykiem** daje podobne wrażenie na stronie otwieranej z linku.

### Czy ozdobny tekst jest dostępny dla czytników ekranu?

Zwykle słabo. Czytnik może go przekręcać, dlatego ważne informacje zapisuj zwykłym tekstem.