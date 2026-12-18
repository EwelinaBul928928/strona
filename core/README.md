# SKNI — Core // granatowa, foto-driven wizualizacja strony koła

Druga wizualizacja strony **Studenckiego Koła Naukowego Informatyków UKEN w Krakowie** — kierunek **„Core”**: ciemny, granatowy motyw IT z prawdziwymi zdjęciami robotyki, elektroniki, e-sportu, kodu i retro gier.

Tylko **3 strony**: strona główna (z sekcjami: hero z mozaiką zdjęć, statystyki, **Czym się zajmujemy?**, **Projekty**, Changelog, Dołącz) oraz 2 podstrony: **Projekty** i **Kontakt**.

> Wizualizacja koncepcyjna. Logo to neutralny placeholder **LOGO** (nagłówek i stopka). Fakty pochodzą z „Portfolio Studenckiego Koła Naukowego Informatyków w latach 2024/2025 – 2025/2026”; brakujące treści wypełnia **Lorem Ipsum**.

## Jak otworzyć

Otwórz **`index.html`** (podwójny klik). Menu prowadzi do `projekty.html` i `kontakt.html`, a przycisk „Dołącz” przenosi do formularza na stronie Kontakt.

## Strony

| Plik | Co zawiera |
|------|-------------|
| `index.html` | Hero z mozaiką zdjęć (robot, e-sport, kod), 4 statystyki, **6 obszarów działania z fotografiami i konkretami**, **4 wybrane projekty** (duża karta Systemu Zapisów + 3 karty), changelog z 6 wydarzeniami, kroki dołączenia i cytat o otwartości |
| `projekty.html` | 5 projektów z filtrami (Web, Game dev, AI, Badania, Konkursy, Wdrożenie), terminal `ls ./projekty`, CTA na nowy projekt |
| `kontakt.html` | Kanały kontaktu, formularz z walidacją (demo), akordeon FAQ, terminal `kontakt.txt` |

## Co działa

- menu mobilne (otwieranie/zamykanie, `Escape`, zamykanie po kliknięciu linku),
- filtry projektów z licznikiem wyników,
- akordeon FAQ (pierwsze pytanie otwarte na start),
- walidacja formularza z komunikatami błędów i ekranem sukcesu — formularz nic nie wysyła (demo),
- delikatne odsłanianie sekcji (wyłączone przy `prefers-reduced-motion`).

## Wygląd — co się zmieniło

- **Granatowe tło** (`#061224`) z siatką, niebiesko-cyjanowymi poświatami i granatowymi kartami.
- **Zdjęcia na pierwszym planie**: mozaika w hero, 6 obszarów z fotografiami, 4 projekty z dużymi wizualizacjami.
- **Czytelna hierarchia**: „Czym się zajmujemy?” i „Projekty, które naprawdę działają” to teraz największe sekcje strony głównej.
- Podstrony (Projekty, Kontakt) w tym samym ciemnym motywie.

## Skąd pomysły

Szukaliśmy wzorców na stronach kół naukowych i organizacji studenckich IT — w Polsce i za granicą:

- **VIS — ETH Zürich** (`vis.ethz.ch`) — mocny przekaz wartości („Supercharge your Computer Science studies”), liczby członków, czytelne „co dostajesz”, sekcja wydarzeń i wyraźne CTA członkostwa.
- **University of Warwick Computing Society** (`uwcs.co.uk`) — przyjazne „Hello, World!”, prosty podział na obszary (Academic Events, Gaming Nights, Tech Services, Socials), otwartość na wszystkich i aktualności.
- **SKNI KOD — Politechnika Rzeszowska** (`kod.prz.edu.pl`) — sekcje, projekty, konkretne CTA.
- **KN BIT — AGH** (`knbit.edu.pl`) — podział na sekcje tematyczne (ALGO, AI, INFRA, WEB, START).
- **SKNI UMCS** (`skni.umcs.pl`) — prosta nawigacja i jasny onboarding.

Wnioski: mniej podstron (3 zamiast 6), zdjęcia zamiast abstrakcyjnych ilustracji tam, gdzie budują wyobrażenie o działalności koła, sekcje „co robimy” i „projekty” od razu widoczne po wejściu, ciemny motyw podkreślający IT/tech.

## Zdjęcia

Zdjęcia pochodzą z **Unsplash** i są używane na zasadach licencji Unsplash (darmowe użycie komercyjne i niekomercyjne, bez wymogu atrybucji). Źródła (identyfikatory zdjęć Unsplash):

- robot / robotyka i edukacja: `photo-1485827404703-89b55fcc595e`
- e-sport: `photo-1542751371-adc38448a05e`
- kod: `photo-1461749280684-dccba630e2f6`
- cyberbezpieczeństwo: `photo-1550751827-4bd374c3f58b`
- AI: `photo-1620712943543-bcc4688e7485`
- web: `photo-1498050108023-c5249f4df085`
- retro gaming / game dev: `photo-1550745165-9bc0b252726f`

Pliki leżą w `assets/img/`. Można je łatwo podmienić na własne zdjęcia z wydarzeń koła (wystarczy zachować nazwy plików lub zaktualizować ścieżki w HTML).

## Dane i placeholdery

**Z portfolio (prawdziwe):** rekrutacja 2025 — 2× więcej członków; LoL 2025 — blisko 100 zawodników i 1000+ widzów; Valorant 2026 — ok. 60 zawodników, ValCast, sponsor Bolero; AGH Cyber Kampus CTF — zwycięstwa Mikołaja Fiszera i Marcina Kosakowskiego; SFI Seek 2026 — 1. miejsce Artura Jędrzejewskiego, 5. Oskara Szumińskiego; robot-ramię i jeżdżący robot na Dniu Otwartym; projekty i terminy; 12 wydarzeń; profile: `facebook.com/skniuken`, `instagram.com/uken.skni`, `tiktok.com/@skni.uken`, `www.skni.com.pl`.

**Do podmiany przed publikacją:**

| Element | Szczegóły |
|---------|-----------|
| **Logo** | `<span class="logo-placeholder">` z napisem `LOGO` w nagłówku i stopce każdej strony |
| **Favicon** | `favicon.svg` — tymczasowy |
| **E-mail** | `kontakt@skni.com.pl` — adres demonstracyjny |
| **Formularz** | waliduje pola i pokazuje sukces, ale nic nie wysyła — wymaga backendu |
| **Lorem Ipsum** | misja, wartości, część opisów, FAQ i kroków dołączenia |
| **Zdjęcia** | stockowe Unsplash — najlepiej podmienić na prawdziwe zdjęcia z wydarzeń SKNI |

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
│   ├── fonts/          # lokalne pliki .woff2 (Google Fonts, OFL)
│   └── img/            # 7 zdjęć .jpg (Unsplash)
└── README.md
```

## Techniczne

- Czysty HTML5, CSS (grid, flex, custom properties) i waniliowy JavaScript — zero bibliotek, zero budowania.
- Fonty: Space Grotesk, Manrope, JetBrains Mono — lokalne pliki `.woff2` (OFL) w `assets/fonts/`.
- Responsywność sprawdzona od 390 do 1440+ px; menu mobilne poniżej 900 px.
- Dostępność: jedno `h1` na stronę, etykiety pól, `aria-expanded` / `aria-controls`, `aria-current`, widoczny focus, teksty alternatywne zdjęć, `prefers-reduced-motion`.
