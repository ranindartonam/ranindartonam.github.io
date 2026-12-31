# Plan: hub and single pages from polandia.xlsx

## Scope
| Item | Count |
|---|---|
| Hub pages (`content/hub-<key>/_index.md`) | 10, including 2 new: `/random/`, `/converter/` |
| Single pages (`content/tools/<category>/`) | 376 |
| Home `/` | kept as it already is in the project |

385 spreadsheet URLs + 2 new hubs = 387 = 10 hubs + 376 singles + home.

## Categories
| Folder | Hub URL | Singles |
|---|---|---|
| emoji | /emoji/list/ | 88 |
| game | /game/ | 63 |
| pdf | /pdf/ | 53 |
| symbols | /symbols/ | 51 |
| image | /image/ | 34 |
| test | /test/ | 27 |
| converter | /converter/ (new) | 18 |
| text | /cool-text/ | 17 |
| time | /time/ | 15 |
| random | /random/ (new) | 10 |

## Rules used
- Single frontmatter: `title`, `h1`, `slug`, `url`, `draft: true`. No body.
- `url` is needed: without it Hugo would publish `/tools/<folder>/...` instead of the spreadsheet URL.
- `hub` and `category` come from each folder's `_index.md` (cascade).
- File names are the URL path with `--` for `/` (same as your `scripts/build.py`), e.g. `/pdf/merge/` -> `pdf--merge.md`.
- Later you add `assets/css/<file name>.css` and `assets/js/<file name>.js`; the template picks them up without frontmatter changes.
- Thumbnails: `data/icons.json` maps each URL to one icon in `assets/icons/`. No two pages share an icon file.
  Lucide icons (same set as yours), labelled variants (PDF, MP3, SHA256...), and character icons for emoji and symbol pages.
  Character icons are drawn with the visitor's system fonts, so they can look a bit different per device.

## Install
1. Back up the project.
2. Unzip into the project root (the `ranindartonam` folder) and allow overwrite.
3. Delete the old `public/` folder so earlier pages do not remain.
4. Run `hugo server -D` to preview drafts.
5. Do **not** run `python scripts/build.py`: it deletes `content/` and `data/`.

Files overwritten: `data/hubs.json`, `data/related.json`, `data/done.json`,
`layouts/partials/card.html`, `layouts/_default/baseof.html`, `assets/css/main.css`.

## Before publishing
1. Add the `.css` and `.js` for a page, then set `draft: false` on it and on its hub.
2. `/timer/countdown/new-year/` now says 2028 (the spreadsheet says 2027). Make the countdown script target 1 January 2028.
3. Some titles say "Bez przesyłania" (no upload). Keep that only if the tool really works in the browser.
4. `/pilipress/float-fb/` keeps a source-site brand in the URL. Consider renaming it.
5. Titles come from the spreadsheet wording. A native Polish speaker should review them.

## Spreadsheet values changed
| URL | Field | Was | Now |
|---|---|---|---|
| `/cool-text/` | title | Generator czcionek - 𝕡𝕚𝕝𝕚𝓪𝓹𝓹 | Generator czcionek |
| `/cool-text/cursive/` | title | Generator kursywy - 𝓹𝓲𝓵𝓲𝓪𝓹𝓹 | Generator kursywy |
| `/cool-text/invisible-ink/` | title | ҉҉Niewidzialny tusz ҉҉ | Niewidzialny tusz – generator tekstu |
| `/cool-text/invisible-ink/` | H1 | ҉҉Niewidzialny tusz ҉҉ | Niewidzialny tusz |
| `/cool-text/small-caps/` | title | Generator małych liter - ᴘɪʟɪᴀᴘᴘ | Generator małych liter |
| `/cool-text/strikethrough-text/` | title | Generator przekreślonego tekstu ( ̶P̶r̶z̶e̶k̶… | Generator przekreślonego tekstu |
| `/cool-text/strikethrough-text/` | H1 | Generator przekreślonego tekstu ( ̶P̶r̶z̶e̶k̶… | Generator przekreślonego tekstu |
| `/cool-text/upside-down/` | title | Generator tekstu do góry nogami - ⱯꓭƆꓷƎ | Generator tekstu do góry nogami |
| `/cool-text/zalgo-text/` | title | Konwerter tekstów "Zalgo" | Konwerter tekstu Zalgo |
| `/cool-text/zalgo-text/` | H1 | Konwerter tekstów "Zalgo" ( Z̴̫̘̭͉̀̂̆͋̃̊̒́͆͌̐… | Konwerter tekstu Zalgo |
| `/instagram/fonts/` | title | czcionki na 𝓲𝓷𝓼𝓽𝓪𝓰𝓻𝓪𝓶ie | Czcionki na Instagramie |
| `/cool-text/bold-italic/` | title | Pogrubienie / kursywa - 𝙥𝙞𝙡𝙞𝙖𝙥𝙥 | Pogrubienie / kursywa |
| `/cool-text/bubble/` | title | Generator tekstu bąbelkowego - 🅟🅘🅛🅘🅐🅟🅟 | Generator tekstu bąbelkowego |
| `/cool-text/old-english/` | title | Stary angielski generator tekstów - 𝖕𝖎𝖑𝖎𝖆𝖕𝖕 | Stary angielski generator tekstów |
| `/cool-text/serif/` | title | Tekst serif / sans-serif - 𝚙𝚒𝚕𝚒𝚊𝚙𝚙 | Tekst serif / sans-serif |
| `/cool-text/square/` | title | Generator tekstu kwadratowego - 🅿🅸🅻🅸🅰🅿🅿 | Generator tekstu kwadratowego |
| `/cool-text/superscript/` | title | Indeks górny/mały tekst - ᴾᴵᴸᴵᴬᴾᴾ | Indeks górny/mały tekst |
| `/email-html/` | title | Email HTML / Fajny link e-mail | Email HTML – fajny link e-mail |
| `/email-html/` | H1 | Email HTML Fajny link e-mail | Email HTML – fajny link e-mail |
| `/random/coin/` | H1 | Znak akapitu | Rzut monetą |
| `/random/dice/` | H1 | Znaki interpunkcyjne | Rzut kostką |
| `/random/bingo/card/` | H1 | Dołącz do bingo | Karta do bingo |
| `/time/poland/` | title | Polska Czas | Czas w Polsce |
| `/time/poland/` | H1 | Polska Czas | Czas w Polsce |
| `/speed-test/ping/` | title | test ping | Test ping |
| `/speed-test/ping/` | H1 | test ping | Test ping |
| `/protractor/` | H1 | Pogrubienie / kursywa | Kątomierz |
| `/scoreboard/` | H1 | Liczby po angielsku | Tablica wyników |
| `/generator/` | title | Generator | Generatory online |
| `/generator/` | H1 | Generator | Generatory online |
| `/generator/qr-code/wifi/` | H1 | Generator Kodów QR | Generator kodów QR – Wi-Fi |
| `/generator/qr-code/youtube-app/` | H1 | Generator Kodów QR | Generator kodów QR – YouTube App |
| `/facebook/text-link/` | title | link tekstowy na Facebooku | Link tekstowy na Facebooku |
| `/facebook/text-link/` | H1 | link tekstowy na Facebooku | Link tekstowy na Facebooku |
| `/game/2048/` | H1 | 2048.0 | 2048 |
| `/converter/whitespace/` | title | konwerter białych znaków i podziału wiersza -… | Konwerter białych znaków i podziału wiersza – Facebook / Instagram |
| `/converter/whitespace/` | H1 | konwerter białych znaków i podziału wiersza | Konwerter białych znaków i podziału wiersza |
| `/emoji/cheat-sheet/` | title | Emoji Cheat Sheet 2 : Smiley, symbole i emoti… | Ściągawka emoji: buźki, symbole i emotikony |
| `/emoji/cheat-sheet/` | H1 | Emoji Cheat Sheet 2 | Ściągawka emoji |
| `/emoji/download/` | H1 | Uśmiechy i ludzie | Pobierz obrazy emoji |
| `/emoji/list/lgbt/` | title | Przycinacz Audio - Bez przesyłania | Flagi i emoji LGBT 🏳️‍🌈 |
| `/emoji/list/lgbt/` | H1 | Przycinacz Audio | Flagi i emoji LGBT |
| `/symbols/` | title | Symbol | Symbole tekstowe |
| `/symbols/` | H1 | Symbol | Symbole tekstowe |
| `/symbols/pi/` | title | Symbole PI - 𝝿 | Symbole PI |
| `/timer/countdown/new-year/` | title and H1 | Odliczanie do Nowego Roku 2027 | Odliczanie do Nowego Roku 2028 |
