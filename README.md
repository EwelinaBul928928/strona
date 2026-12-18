# SKNI — wizualizacja strony internetowej koła

Jedna kompletna wizualizacja strony **Studenckiego Koła Naukowego Informatyków UKEN w Krakowie** — kierunek **„Kampus”**: jasny, redakcyjny, w duchu nowoczesnego magazynu uczelnianego (papier, kobalt, koral, masło).

W paczce znajduje się **6 gotowych stron HTML**: strona główna i 5 podstron (O nas, Projekty, Wydarzenia, Dołącz, Kontakt). Wszystko działa lokalnie, bez serwera i bez internetu.

> Wizualizacja koncepcyjna. Logo nie było jeszcze dostępne — w jego miejscu stoi neutralny znacznik **LOGO** (nagłówek i stopka). Fakty pochodzą z „Portfolio Studenckiego Koła Naukowego Informatyków w latach 2024/2025 – 2025/2026”; miejsca bez źródła wypełnia **Lorem Ipsum**.

> **Dostępne są dwie wizualizacje:** „Kampus” (ten katalog główny) oraz nowsza, techniczna **„Core”** w folderze [`core/`](core/index.html) — 3 strony, granatowy motyw IT ze zdjęciami robotyki, e-sportu, kodu i retro gier. Opis i inspiracje: [`core/README.md`](core/README.md).

## Jak otworzyć

Otwórz **`index.html`** (podwójny klik). Nawigacja prowadzi do pozostałych podstron, a wszystkie linki działają z poziomu folderu na dysku.

## Strony

| Plik | Co zawiera |
|------|-------------|
| `index.html` | Hero z kolażem liczb (2× więcej członków, 1000+ widzów, 2 zwycięstwa CTF), listę 6 obszarów, wybrane projekty, wydarzenia, CTA rekrutacyjne |
| `o-nas.html` | Misję, prawdziwy cytat o otwartości koła, wartości, 6 obszarów, statystyki i plany na przyszłość |
| `projekty.html` | 5 projektów z portfolio z filtrami: Zapisów Grupowych, Legendy Małopolskie, AI w Manipulacji Obrazem, INKS — Cyberiada, Nowa strona SKNI |
| `wydarzenia.html` | 12 wydarzeń z lat 2024/2025–2025/2026 z filtrami (rok, konkursy i e-sport, nauka i edukacja, życie koła) oraz plany |
| `dolacz.html` | 4 kroki dołączenia, korzyści, akordeon FAQ i linki do social mediów |
| `kontakt.html` | Dane kontaktowe, social media, stylizowaną mapę UKEN i formularz z walidacją (demo) |

## Co działa

- menu mobilne (otwieranie/zamykanie, `Escape`, zamykanie po kliknięciu linku),
- filtry projektów i wydarzeń z licznikiem wyników,
- akordeon FAQ (pierwsze pytanie otwarte na start),
- formularz kontaktowy: komunikaty błędów po polsku, atrybuty `aria-invalid`, ekran sukcesu — **nic nie wysyła** (frontend demo),
- delikatne odsłanianie sekcji przy przewijaniu (wyłączone przy `prefers-reduced-motion`).

## Struktura

```text
stronaskni/
├── index.html          # strona główna
├── o-nas.html
├── projekty.html
├── wydarzenia.html
├── dolacz.html
├── kontakt.html
├── favicon.svg
├── css/style.css       # cały styl kierunku „Kampus”
├── js/app.js           # menu, filtry, FAQ, formularz, animacje
├── assets/
│   ├── fonts.css       # lokalne @font-face (Google Fonts, OFL)
│   └── fonts/          # pliki .woff2 (latin + latin-ext)
└── README.md
```

## Kierunek „Kampus” — dlaczego tak

- **Papier i redakcyjna siatka** — ciepłe tło, wielka szeryfowa typografia (Fraunces) i akcenty koloru budują wrażenie dojrzałej strony uczelnianej, a jednocześnie nie wyglądają jak szablon dziekanatu.
- **Liczby zamiast ogólników** — kolaż w hero od razu pokazuje efekty: 2× więcej członków po rekrutacji 2025, 1000+ widzów transmisji LoL, dwa zwycięstwa CTF.
- **Projekty jako dowód** — karty z opisem, statusem, terminem i listą elementów; filtry pozwalają zawęzić listę.
- **Prosty onboarding** — kroki dołączenia, korzyści, FAQ i bezpośrednie CTA do prawdziwych profili SKNI.

### Wnioski z przeglądu stron innych kół

Sprawdzone źródła: **SKNI KOD** (Politechnika Rzeszowska), **SKNI UMCS** (Lublin), **KN BIT** (AGH), **Studenckie Koła Naukowe AGH**, **KNI** (Politechnika Morska w Szczecinie).

1. **Jasna architektura informacji** — stałe 6 pozycji menu i osobne podstrony zamiast jednej długiej strony.
2. **Konkret zamiast ogólników** — twarde liczby i wyniki w hero oraz statystykach.
3. **Projekty jako dowód** — opisy, statusy, terminy, listy elementów i filtry.
4. **Onboarding bez barier** — kroki dołączenia, korzyści, FAQ, linki do social mediów.

## Dane: fakty i placeholdery

**Z portfolio (prawdziwe):** rekrutacja 2025 — 2× więcej członków; LoL 2025 — blisko 100 zawodników i 1000+ widzów; Valorant 2026 — ok. 60 zawodników, ValCast, sponsor Bolero; AGH Cyber Kampus CTF — zwycięstwa Mikołaja Fiszera i Marcina Kosakowskiego; SFI Seek 2026 — 1. miejsce Artura Jędrzejewskiego, 5. Oskara Szumińskiego; projekty, terminy, 12 wydarzeń, plany, profile: `facebook.com/skniuken`, `instagram.com/uken.skni`, `tiktok.com/@skni.uken`, `www.skni.com.pl`.

**Do podmiany przed publikacją:**

| Element | Szczegóły |
|---------|-----------|
| **Logo** | znacznik `<span class="logo-placeholder">LOGO</span>` w nagłówku i stopce każdej strony; podmień na `<img>`/SVG i dostosuj `.logo-placeholder` w `css/style.css` |
| **Favicon** | `favicon.svg` — obecnie tymczasowy |
| **E-mail** | `kontakt@skni.com.pl` to adres demonstracyjny (stopka + Kontakt) |
| **Formularz** | waliduje pola i pokazuje sukces, ale nie wysyła wiadomości — podłącz backend przed publikacją |
| **Lorem Ipsum** | misja, wartości, część opisów, odpowiedzi FAQ, część planów — teksty bez pokrycia w portfolio |
| **Mapa** | stylizowana mapa schematyczna (SVG) na stronie Kontakt, nie prawdziwa mapa |
| **Sale / terminy spotkań** | brak w portfolio — strony odsyłają do ogłoszeń na social mediach |

## Techniczne

- Czysty HTML5, CSS (custom properties, grid, flex) i waniliowy JavaScript — bez bibliotek i bez budowania.
- Fonty: Space Grotesk, Manrope, JetBrains Mono, Fraunces, DM Sans, Outfit, Press Start 2P — lokalne pliki `.woff2` (Google Fonts, OFL) w `assets/fonts/`.
- Grafiki: autorskie SVG i CSS (ilustracje projektów, wzory, ikony, mapa) — brak zewnętrznych zdjęć.
- Responsywność sprawdzona od 390 do 1440+ px; menu mobilne poniżej 1040 px.
- Dostępność: jedno `h1` na stronę, etykiety pól, `aria-expanded` / `aria-controls`, `aria-current`, widoczny focus, teksty alternatywne, `prefers-reduced-motion`.
- Język dokumentów: polski (`lang="pl"`).
- Rozmiar paczki: ok. 1 MB (głównie fonty).
