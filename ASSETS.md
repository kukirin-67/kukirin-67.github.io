# ASSETS.md — Rejestr zasobów i licencji projektu DRESSBOX

Każdy obraz, font oraz grafika AR wykorzystane w projekcie **DRESSBOX** mają udokumentowane źródło i licencję pozwalającą na publikację. Łącznie katalog zawiera **56 jednolitych, pełnosylwetkowych fotografii studyjnych** (po **14 unikalnych stylizacji na każdą z 4 okazji**, bez powtórek między okazjami) oraz **3 wycięte dodatki AR (PNG)**.

---

## 1. Identyfikacja wizualna, fonty i dodatki AR

| Zasób | Lokalizacja | Źródło | Licencja |
| --- | --- | --- | --- |
| Autorski monogram i logotyp `DRESSBOX` + favicon | `components/BrandLogo.tsx`, `app/icon.svg` | Własny projekt wektorowy SVG stworzony dla projektu | Zasób własny projektu (CC0 / MIT) |
| Fonty editorialowe `Cormorant Garamond` (display serif) oraz `Plus Jakarta Sans` (UI sans) | `app/layout.tsx`, `app/globals.css` (`next/font/google`) | Google Fonts (self-hosted w buildzie Next.js) | SIL Open Font License 1.1 (OFL-1.1) |
| 3 przezroczyste dodatki AR PNG (`bag-blush.png`, `bag-noir.png`, `glasses-noir.png`) | `public/images/accessories/` | Wygenerowane w narzędziu AI (`image-generator` / Antigravity) + lokalne wycięcie kanału alfa | Zasób własny projektu (brak praw osób trzecich) |

---

## 2. Fotografie lookbookowe studyjne (56 plików — 100% jednolity styl studyjny)

Wszystkie 56 fotografii przedstawia europejskie modelki stojące od stóp do głów w naturalnych, spokojnych pozach editorialowych na jednolitym, jasnoszarym tle studyjnym (`#E4E4E7`), z pełną reprezentacją typów sylwetek i rozmiarów (`Petite`, `XS–M`, `L–XL Curvy`). Wszystkie kadry zostały wygenerowane specjalnie dla **DRESSBOX** w narzędziu AI (`image-generator` / Antigravity) i zoptymalizowane lokalnie do formatu 3:4 JPEG.

| Grupa zasobów | Lokalizacja | Liczba plików | Podział na okazje i sylwetki | Źródło i licencja |
| --- | --- | --- | --- | --- |
| Pierwotne studyjne fotografie pełnokadrowe (`864×1152`) | `public/images/capsules/` | 8 | Po 2 kreacje (`regular`) dla: `studniowka`, `wesele-gala`, `biznes`, `obrona-delegacja` | Wygenerowane przez AI (`image-generator` / Antigravity) — zasób własny projektu |
| Rozszerzona kolekcja studyjna pocięta z 12 zweryfikowanych plansz studyjnych 2×2 (`648×864`) | `public/images/catalog/st-*.jpg` | 48 | Po 12 kreacji dla każdej z 4 okazji (`studniowka`: 8 `curvy-xl` + 4 `petite`; `wesele-gala`, `biznes`, `obrona-delegacja`: po 4 `curvy-xl` + 4 `petite` + 4 `regular`) | Wygenerowane przez AI (`image-generator` / Antigravity) — zasób własny projektu |

> **Uwaga archiwalna:** wcześniejszy zbiór 112 zdjęć Pexels o zróżnicowanych tłach i pozach został w całości usunięty z katalogu `public/images/catalog/` na prośbę właściciela produktu o pełną spójność studyjną (stojące sylwetki od stóp do głów na jednolitym szarym tle).
