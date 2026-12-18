# SKNI — Core // techniczna wizualizacja strony koła

Druga wizualizacja strony **Studenckiego Koła Naukowego Informatyków UKEN w Krakowie** — kierunek **„Core”**: chłodny, jasny motyw „developer platform” (grafit, elektryczny błękit, cyan, okna kodu, terminal, siatka).

Tym razem tylko **3 strony**: strona główna (z sekcjami O nas / Moduły / Projekty / Changelog / Dołącz) oraz 2 podstrony: **Projekty** i **Kontakt**. Wszystko działa lokalnie, bez serwera i bez internetu.

> Wizualizacja koncepcyjna. Logo to neutralny placeholder **LOGO** (nagłówek i stopka). Fakty pochodzą z „Portfolio Studenckiego Koła Naukowego Informatyków w latach 2024/2025 – 2025/2026”; brakujące treści wypełnia **Lorem Ipsum**.

## Jak otworzyć

Otwórz **`index.html`** (podwójny klik). Menu prowadzi do `projekty.html` i `kontakt.html`, a przycisk „Dołącz” przenosi do formularza na stronie Kontakt.

## strony

| Plik | Co zawiera |
|------|-------------|
| `index.html` | Hero z oknem kodu `skni.config.ts`, pasek technologii, 4 statystyki, 6 modułów, 3 projekty, changelog z 6 wydarzeniami, sekcję dołączenia z krokami |
| `projekty.html` | 5 projektów z filtrami (Web, Game dev, AI, Badania, Konkursy, Wdrożenie), terminal `ls ./projekty`, CTA na nowy projekt |
| `kontakt.html` | Kanały kontaktu, formularz z walidacją (demo), akordeon FAQ, terminal `kontakt.txt` |

## Co działa

- menu mobilne (otwieranie/zamykanie, `Escape`, zamykanie po kliknięciu linku),
- filtry projektów z licznikiem wyników,
- akordeon FAQ (pierwsze pytanie otwarte na start),
- walidacja formularza z komunikatami błędów i ekranem sukcesu — formularz nic nie wysyła (demo),
- delikatne odsłanianie sekcji (wyłączone przy `prefers-reduced-motion`).

## Kierunek „Core” — skąd pomysły

Szukaliśmy wzorców na stronach kół naukowych i organizacji studenckich IT — w Polsce i za granicą:

- **VIS — ETH Zürich** (`vis.ethz.ch`) — mocny przekaz wartości („Supercharge your Computer Science studies”), liczby członków, czytelne „co dostajesz”, sekcja nadchodzących wydarzeń i wyraźne CTA członkostwa.
- **University of Warwick Computing Society** (`uwcs.co.uk`) — przyjazne „Hello, World!”, prosty podział na obszary (Academic Events, Gaming Nights, Tech Services, Socials), otwartość na wszystkich i aktualności/newsletter.
- **SKNI KOD — Politechnika Rzeszowska** (`kod.prz.edu.pl`) — sekcje, projekty, konkretne CTA.
- **KN BIT — AGH** (`knbit.edu.pl`) — podział na sekcje tematyczne (ALGO, AI, INFRA, WEB, START).
- **SKNI UMCS** (`skni.umcs.pl`) — prosta nawigacja i jasny onboarding.

Co z tego wzięliśmy:

1. **„Ucz się szybciej. Buduj prawdziwe rzeczy.”** — obietnica wartości w hero zamiast ogólnego „witamy na stronie koła”.
2. **Okno kodu jako bohater** — techniczny charakter od pierwszego ekranu: obiekt `skni`, prawdziwe obszary i projekty zamiast dekoracyjnego terminala.
3. **Moduły zamiast sekcji** — 6 obszarów jak części systemu, każdy z krótkim opisem i tagami.
4. **Changelog zamiast kalendarza** — wydarzenia i wyniki w formie dziennika wdrożeń.
5. **Mniej podstron** — 3 strony, cała reszta jako sekcje na stronie głównej; mniej klikania, szybsza lektura.

## Dane i placeholdery

**Z portfolio (prawdziwe):** rekrutacja 2025 — 2× więcej członków; LoL 2025 — blisko 100 zawodników i 1000+ widzów; Valorant 2026 — ok. 60 zawodników, ValCast, sponsor Bolero; AGH Cyber Kampus CTF — zwycięstwa Mikołaja Fiszera i Marcina Kosakowskiego; SFI Seek 2026 — 1. miejsce Artura Jędrzejewskiego, 5. Oskara Szumińskiego; projekty i terminy; 12 wydarzeń; profile: `facebook.com/skniuken`, `instagram.com/uken.skni`, `tiktok.com/@skni.uken`, `www.skni.com.pl`.

**Do podmiany przed publikacją:**

| Element | Szczegóły |
|---------|-----------|
| **Logo** | `<span class="logo-placeholder">` z napisem `LOGO` w nagłówku i stopce każdej strony |
| **Favicon** | `favicon.svg` — tymczasowy |
| **E-mail** | `kontakt@skni.com.pl` — adres demonstracyjny |
| **Formularz** | waliduje pola i pokazuje sukces, ale nic nie wysyła — wymaga backendu |
| **Lorem Ipsum** | misja, wartości, część opisów, FAQ i kroków dołączenia |
| **Dane spoza portfolio** | brak sali/terminów spotkań — odsyłamy do social mediów |

## Struktura

```text
core/
├── index.html
├── projekty.html
├── kontakt.html
├── favicon.svg
├── css/style.css
├── js/app.js
├── assets/
│   ├── fonts.css
│   └── fonts/          # lokalne pliki .woff2 (Google Fonts, OFL)
└── README.md
```

## Techniczne

- Czysty HTML5, CSS (grid, flex, custom properties) i waniliowy JavaScript — zero bibliotek, zero budowania.
- Fonty: Space Grotesk, Manrope, JetBrains Mono — lokalne pliki `.woff2` (OFL) w `assets/fonts/`.
- Grafiki: autorskie SVG i CSS (okna kodu, mock aplikacji, pikselowa twarz AI, folkowy słońcowy znak, terminale).
- Responsywność sprawdzona od 390 do 1440+ px; menu mobilne poniżej 900 px.
- Dostępność: jedno `h1` na stronę, etykiety pól, `aria-expanded` / `aria-controls`, `aria-current`, widoczny focus, `prefers-reduced-motion`.
