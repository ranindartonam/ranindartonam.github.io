---
title: "Generator tekstu do góry nogami"
h1: "Generator tekstu do góry nogami"
description: "Generator tekstu do góry nogami online: odwróć napis o 180° lub stwórz lustrzane odbicie. Obsługuje polskie litery. Skopiuj wynik lub pobierz jako obraz."
slug: "upside-down"
url: "/cool-text/upside-down/"
lastmod: 2027-01-01
draft: false
---

Wpisz tekst, a od razu zobaczysz go do góry nogami. Skopiuj wynik i wklej go w mediach społecznościowych, na czacie lub w nazwie użytkownika. Narzędzie obsługuje polskie litery i działa w Twojej przeglądarce.

<link rel="stylesheet" href="/css/cool-text--upside-down.css">

<div id="udt">
  <label for="udt-input">Twój tekst</label>
  <textarea id="udt-input" data-udt="input" placeholder="Np. Zażółć gęślą jaźń"></textarea>
  <div class="udt-row" role="group" aria-label="Tryb przekształcenia">
    <button type="button" data-mode="flip" aria-pressed="true">Do góry nogami</button>
    <button type="button" data-mode="keep" aria-pressed="false">Ta sama kolejność</button>
    <button type="button" data-mode="mirror" aria-pressed="false">Lustrzane odbicie</button>
    <button type="button" data-mode="letters" aria-pressed="false">Wspak (litery)</button>
    <button type="button" data-mode="words" aria-pressed="false">Odwróć słowa</button>
  </div>
  <label class="udt-check"><input type="checkbox" data-udt="keep" checked> Nie zmieniaj linków, e-maili, @wzmianek i #hashtagów (nie dotyczy trybu „Odwróć słowa”)</label>
  <label for="udt-output">Wynik</label>
  <textarea id="udt-output" data-udt="output" readonly></textarea>
  <p class="udt-meta" data-udt="count"></p>
  <p class="udt-warning" data-udt="warning" hidden></p>
  <div class="udt-row udt-actions">
    <button type="button" class="udt-primary" data-action="copy">Kopiuj wynik</button>
    <button type="button" data-action="swap">Wynik jako tekst</button>
    <button type="button" data-action="clear">Wyczyść</button>
    <button type="button" data-action="share">Kopiuj link</button>
    <button type="button" data-action="png">Pobierz PNG</button>
    <button type="button" data-action="svg">Pobierz SVG</button>
  </div>
  <p class="udt-meta" data-udt="status" role="status"></p>
  <div class="udt-previews">
    <div class="udt-card"><strong>Bio na Instagramie</strong><p data-preview></p><small data-limit="instagram"></small></div>
    <div class="udt-card"><strong>Post w serwisie X</strong><p data-preview></p><small data-limit="x"></small></div>
    <div class="udt-card"><strong>Nazwa na Discordzie</strong><p data-preview></p><small data-limit="discord"></small></div>
  </div>
  <p class="udt-meta">Podgląd i limity są orientacyjne. Serwisy mogą inaczej liczyć znaki i wyświetlać czcionki.</p>
  <noscript><p>Włącz JavaScript, aby korzystać z generatora.</p></noscript>
</div>

<script src="/js/cool-text--upside-down.js" defer></script>

## Jak korzystać z generatora?

1. **Wpisz lub wklej tekst** w polu „Twój tekst”.
2. **Wybierz tryb**, na przykład „Do góry nogami” albo „Lustrzane odbicie”. Wynik zmienia się od razu.
3. **Skopiuj wynik** przyciskiem „Kopiuj wynik”.
4. **Wklej tekst** tam, gdzie chcesz go użyć, i sprawdź, czy wszystkie znaki wyświetlają się poprawnie.

Aby odczytać odwrócony tekst, wklej go w pole „Twój tekst” i wybierz tryb „Do góry nogami”. Przycisk „Wynik jako tekst” przenosi wynik do pola wejściowego.

## Co oznaczają poszczególne tryby i pojęcia?

| Pojęcie | Opis | Przykład |
|---|---|---|
| Do góry nogami | Obrót o 180°: znaki są odwrócone i ułożone od końca. | kot → ʇoʞ |
| Ta sama kolejność | Każdy znak jest odwrócony, ale kolejność się nie zmienia. | kot → ʞoʇ |
| Lustrzane odbicie | Tekst wygląda jak widziany w lustrze. | bok → ʞod |
| Wspak (litery) | Litery od końca, bez obracania. | kot → tok |
| Odwróć słowa | Słowa w każdym wierszu w odwrotnej kolejności. | Ala ma kota → kota ma Ala |
| Unicode | Standard kodowania znaków. Dzięki niemu wynik można skopiować jako zwykły tekst. | a → ɐ |
| Znaki diakrytyczne | Kreski, kropki i ogonki w polskich literach. | ż, ó, ę |
| PNG i SVG | Formaty grafiki. PNG to obraz z pikseli, a SVG można powiększać bez utraty ostrości. | plik do pobrania |

## Jak to działa?

Zwykły tekst nie ma funkcji obracania. Generator zastępuje litery podobnie wyglądającymi znakami Unicode, a w trybie „Do góry nogami” dodatkowo odwraca ich kolejność.

| Litera | a | e | h | m | r | t | w | y |
|---|---|---|---|---|---|---|---|---|
| Po obrocie | ɐ | ǝ | ɥ | ɯ | ɹ | ʇ | ʍ | ʎ |

## Gdzie można użyć odwróconego tekstu?

- w opisach profili i postach w mediach społecznościowych,
- w żartobliwych wiadomościach i zagadkach,
- w projektach graficznych, z pomocą pliku PNG lub SVG.

## Najczęstsze pytania

### Czy generator obsługuje polskie znaki?

Tak. Litery takie jak ą, ę, ó czy ż są odwracane z użyciem znaków łączących. Ich wygląd zależy od czcionki, a litera ł pozostaje bez zmian.

### Dlaczego niektóre znaki wyglądają jak kwadraty?

Urządzenie lub aplikacja nie ma czcionki z danym znakiem. Spróbuj krótszego tekstu bez rzadkich znaków albo pobierz go jako obraz PNG.

### Czy mój tekst jest wysyłany na serwer?

Generator przekształca tekst w przeglądarce i nie wysyła go na serwer. Link z przycisku „Kopiuj link” zawiera Twój tekst, więc nie udostępniaj w ten sposób prywatnych danych.

### Czy odwrócony tekst nadaje się do ważnych informacji?

Nie. Czytniki ekranu i wyszukiwarki mogą błędnie odczytywać takie znaki, dlatego ważne treści zapisuj zwykłym tekstem.