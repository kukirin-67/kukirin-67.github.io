# Dziennik pracy z AI — Zespół 56 „Szafa na Okazję” (DressBox)

Ten plik dokumentuje jawność współpracy zespołu z narzędziami AI na kursie *Wirtualizacja i personalizacja produktów* (WZ UW). Dopisujemy nowe wpisy chronologicznie i nie kasujemy wcześniejszych.

---

## Szablon kolejnego wpisu

```markdown
### [DATA] · Bramka [G0–G4] · [Krótki tytuł zadania]
- **Osoba prowadząca sesję:** [Imię / rola]
- **Narzędzie / model AI:** [np. Antigravity / Cline + model]
- **Cel:** [Co chcieliśmy osiągnąć]
- **Co zrobiło AI:** [Konkretny zakres wygenerowanych plików / zmian]
- **Czego AI NIE zrobiło:** [Zakres wyłączony lub odłożony]
- **Weryfikacja i decyzja człowieka:** [Co sprawdzono, poprawiono i zatwierdzono]
```

---

## Wpisy

### 10.12.2026 · Bramka G0–G2 · Synchronizacja założeń i utworzenie specyfikacji projektu DressBox
- **Osoba prowadząca sesję:** Użytkownik repozytorium (w imieniu Zespołu 56)
- **Narzędzie / model AI:** Antigravity
- **Cel:** Stworzenie spójnej specyfikacji projektu DressBox w Markdownie oraz uporządkowanie dokumentacji wymaganej przez kurs na podstawie notatek z bramek G0–G2, obu prezentacji PDF, zasad kursu i obecnego repozytorium Next.js.
- **Co zrobiło AI:**
  - Przeanalizowało strukturę repozytorium (`next.config.ts`, `package.json`, `.github/workflows/deploy.yml`, `app/layout.tsx`, `app/globals.css`) oraz dostarczone materiały tekstowe i oba PDF-y.
  - Zadało 4 pytania synchronizujące po polsku (wybór grupy docelowej, stacku technicznego, sposobu działania AI i 3D/AR w MVP oraz zestawu plików dokumentacji).
  - Przygotowało plan realizacji (`implementation_plan.md`) i po jego zatwierdzeniu utworzyło pliki: `SPEC.md`, `CLAUDE.md`, `ASSETS.md` oraz `dziennik-ai.md`.
  - Oznaczyło wszystkie niezweryfikowane kwoty i metryki etykietą `[HIPOTEZA]` oraz dodało ostrzeżenie licencyjne dotyczące zdjęć z roboczych prezentacji PDF.
- **Czego AI NIE zrobiło:**
  - Nie modyfikowało jeszcze kodu aplikacji Next.js w katalogu `app/` (faza kodowania prototypu wymaga osobnej decyzji po przeglądzie specyfikacji).
  - Nie wymyślało źródeł ani wyników wywiadów z respondentkami — pozostawiło miejsca `[DO UZUPEŁNIENIA]` dla Badacza i Analityka.
  - Nie skasowało pierwotnego wpisu w dzienniku decyzji w `CLAUDE.md`.
- **Weryfikacja i decyzja człowieka:**
  - Użytkownik wybrał w ankiecie: strategię **„Women-First”** (linia męska w Etapie 2), architekturę **Next.js + Tailwind CSS (GitHub Pages)**, **interaktywną symulację AI + 3D/AR w przeglądarce** (bez kluczy API w kodzie) oraz komplet 4 plików dokumentacji.
  - Użytkownik zatwierdził plan realizacji przed utworzeniem plików.
  - Do weryfikacji całego zespołu pozostają pola `[DO UZUPEŁNIENIA]` (numer sekcji, link do galerii bramek, docelowy URL HTTPS, korekta daty `30.11.20216` i nazwy zespołu w pierwszym wpisie dziennika).
