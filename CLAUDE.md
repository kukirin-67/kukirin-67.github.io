# CLAUDE.md — Zespół 56 „Szafa na Okazję” (sekcja `[DO UZUPEŁNIENIA]`)

**Kurs:** Wirtualizacja i personalizacja produktów (WZ UW)  
**Pełna specyfikacja produktu i architektury:** [SPEC.md](./SPEC.md)

---

## 1. Cel i stan projektu

- **Cel zespołu:** Ułatwić dostęp do dopasowanych stylizacji na specjalne okazje i wyjścia biznesowe poprzez wypożyczalnię kapsułową wspieraną przez AI i wirtualną przymierzalnię 3D/AR.
- **Etap:** G0–G2 — obszar wybrany, przyjęto strategię **„Women-First”** i przygotowano specyfikację prototypu (`SPEC.md`); problem i założenia biznesowe wymagają weryfikacji w badaniach.
- **Obszar poszukiwań (G0):** Dostępność ubrań i dodatków na specjalne okazje (spotkania biznesowe, gale, wesela, obrony, delegacje służbowe) bez konieczności kupowania drogich rzeczy na jeden raz.
- **Problem (od G1) `[HIPOTEZA]`:** „Młoda osoba przygotowująca się do ważnego wydarzenia (np. wesela, obrony pracy, gali, spotkania biznesowego) chce wyglądać stylowo i adekwatnie do dress code’u, ale nie chce wydawać kilkuset złotych na ubranie, które założy raz, ani marnować czasu na chodzenie po galeriach”.
- **Job To Be Done `[HIPOTEZA]`:** „Kiedy zbliża się ważne wydarzenie wymagające odpowiedniego stroju, chcę szybko wypożyczyć idealnie dopasowany zestaw ubrań i dodatków, żeby wyglądać świetnie bez przepłacania i zagracania szafy”.
- **Produkt (od G2) — koncepcja:** **„DRESSBOX”** — inteligentna wypożyczalnia kapsułowych stylizacji wyłącznie dla kobiet (studniówki, spotkania biznesowe, wesela/gale, obrony). Po wejściu użytkowniczka rozmawia z AI lub wybiera różowo-szary kafelek okazji, określa sylwetkę oraz rozmiar z marek i dostaje 3 dopasowane kapsuły.
- **Personalizacja:** Typ wydarzenia (w tym studniówka i spotkanie biznesowe), typ sylwetki, nastrój/preferowany styl, pora roku, budżet, wzrost oraz rozmiary z marek noszonych przez klientkę → algorytm układa 3 gotowe kapsuły (ubranie + dodatki), dobiera rozmiar, wyjaśnia rekomendację w panelu **„Dlaczego to widzę?”** i pozwala wyłączyć personalizację.
- **Wirtualizacja:** TAK — wirtualna przymierzalnia 3D/AR pozwalająca obejrzeć zestaw na sylwetce oraz przymierzyć dodatki (torebkę, okulary, biżuterię) w kamerze telefonu (**„Zobacz u siebie”**), z lokalnym trybem awaryjnym (wgrane zdjęcie / podgląd demo).
- **Motyw wizualny:** `white / gray / blush pink / black` — czarny górny pasek z białym napisem drukowanymi literami **`DRESSBOX`** po lewej, białe/szare tło i różowo-szare kafelki wyboru szaf na okazje.
- **Niewiadome:** Logistyka prania i zwrotów, koszt ubezpieczenia od zniszczeń, dokładna marża i gotowość klientek do wypożyczania zamiast kupowania.

---

## 2. Ludzie i AI

| Rola | Osoba | Odpowiada za |
| --- | --- | --- |
| Lider | Zofia Stępka | Czas, koordynacja decyzji, kontakt z prowadzącym |
| Tech Lead | Alicja Jaworska | Narzędzia AI (PCSS, Cline), budowa prototypu, publikacja |
| Badacz | Hanna Gwiszcz | Dowody ze źródeł, wywiady z potencjalnymi klientkami |
| Projektant | Małgorzata Kowalczyk | Doświadczenie klientki (UX), ekrany, wygląd konfiguratora |
| Analityk | Przemysław Otulski | Dane rynkowe, business case, mini-test A/B na 10 osobach |
| Prezenter | Klaudia Karpińska | Historia i przygotowanie finałowej prezentacji (4 min) |

- **AI robi:** research z linkami, szkice tekstów, scenariusze rozmów, warianty koncepcji, kod prototypu, sprawdzanie spójności.
- **AI NIE robi:** decyzji na bramkach, kontaktu z klientkami, ocen ludzi, pracy na danych osobowych respondentek.
- **Zmiany w prototypie zatwierdza:** Alicja.
- **Decyzje na bramkach podejmuje:** cały zespół.

---

## 3. Zasady pracy z AI

1. Każda liczba ma źródło (link) albo etykietę `[HIPOTEZA]`. Nie wymyślaj źródeł, cytatów ani wyników badań.
2. Oddzielaj obserwacje zespołu, dowody ze źródeł, hipotezy i proponowane rozwiązania.
3. Przy zadaniu dłuższym niż kilka zdań: najpierw przedstaw plan w 5 punktach i czekaj na akceptację.
4. Po zmianach wypisz, czego NIE zrobiłeś.
5. Na końcu każdej odpowiedzi dodaj sekcję **„Co musi sprawdzić człowiek”**.
6. Piszemy po polsku, prosto. Zawsze używamy określenia **„AI”** (zgodnie z zasadą kursu — nie używamy określenia „SI” ani pełnej polskiej nazwy z przymiotnikiem „sztuczna”).
7. Po każdej bramce aktualizujemy stan projektu. Dziennik decyzji uzupełniamy bez kasowania wcześniejszych wpisów.

---

## 4. Prywatność i bezpieczeństwo

- Zero danych osobowych respondentek (imion, maili, nagrań) w promptach i plikach projektu. Rozmówczynie oznaczamy `R1`, `R2`…
- Zero kluczy API w plikach projektu i kodzie przeglądarkowym. Klucz PCSS przechowujemy wyłącznie w ustawieniach aplikacji albo w zmiennej środowiskowej.
- Prototyp nie zbiera prawdziwych danych osobowych i nie realizuje prawdziwych płatności. Obraz z kamery AR przetwarzany jest wyłącznie lokalnie w przeglądarce.
- Obrazy, modele 3D, ikony i fonty tylko z licencją pozwalającą na użycie; każdy zasób zapisujemy w pliku [ASSETS.md](./ASSETS.md) wraz ze źródłem i licencją.

---

## 5. Technika

- **Model (do prac nad treścią/kodem):** `[DO UZUPEŁNIENIA — np. Qwen3.5-397B-A17B lub model do kodu przez API PCSS]`
- **Agent do pracy na plikach:** `[DO UZUPEŁNIENIA — np. Cline w VS Code / Antigravity]`
- **Stack prototypu MVP:** Next.js `16.5` + React `19` + Tailwind CSS `4` + TypeScript (`output: "export"` do statycznego katalogu `./out`). Przed modyfikacją kodu Next.js sprawdź `node_modules/next/dist/docs/` (patrz [AGENTS.md](./AGENTS.md)).
- **Działanie AI i 3D/AR w MVP:** interaktywna symulacja w przeglądarce (czat AI / wybór nastroju, deterministyczny silnik personalizacji, podgląd 3D/sylwetki + tryb AR z kamerą lub lokalnym zdjęciem — bez kluczy API w kodzie klienta).
- **Kluczowe pliki dokumentacji:** [SPEC.md](./SPEC.md), [CLAUDE.md](./CLAUDE.md), [ASSETS.md](./ASSETS.md), [dziennik-ai.md](./dziennik-ai.md).
- **Wymagania UI:** działa na telefonie (`375 px`), teksty po polsku, motyw `pink / gray / black`, panel **„Dlaczego to widzę?”** i **przycisk wyłączenia personalizacji**.
- **Publikacja:** GitHub Pages (automatyczny workflow `.github/workflows/deploy.yml` w trybie GitHub Actions) → https://kukirin-67.github.io/

---

## 6. Linki zespołu

- **Folder na Dysku Google UW:** https://drive.google.com/drive/folders/1OmcaiS4OLwPJ_2Arr8RSo2S-2NBg2e0v?usp=drive_link
- **Slajd w galerii bramek:** `[DO UZUPEŁNIENIA]`
- **Numer zespołu i wiersz w rejestrze:** Zespół 56, wiersz 56

---

## 7. Dziennik decyzji (dopisujemy, nie kasujemy)

| Data | Bramka | Decyzja | Dlaczego | Kto |
| --- | --- | --- | --- | --- |
| 30.11.20216 *(uwaga: literówka w oryginalnym wpisie — do potwierdzenia daty)* | G0 | Wybór obszaru: dostępność ubrań i dodatków na specjalne okazje w modelu wypożyczalni. | `[HIPOTEZA]` Klienci nie chcą kupować drogich ubrań na jedno wyjście i tracą czas na dopasowanie stylizacji. | Zespół 56 „COOKIErin” *(do weryfikacji spójności z „Szafa na Okazję”)* |
| 10.12.2026 | G1–G2 | Przyjęcie strategii **„Women-First”** (linia męska w Etapie 2), motywu wizualnego `pink / gray / black`, architektury **Next.js + Tailwind CSS (GitHub Pages)** oraz symulowanego w przeglądarce AI + 3D/AR w prototypie MVP. | Skupienie na najbardziej zaangażowanym segmencie na starcie, wykorzystanie gotowego pipeline’u CI/CD repozytorium oraz gwarancja bezpieczeństwa (brak kluczy API w kodzie klienta). | Użytkownik / Zespół 56 (do akceptacji całego zespołu na kolejnym spotkaniu) |
| 10.12.2026 | G2 | Doprecyzowanie wizji wizualnej i zakresu MVP: czarny nagłówek z białym napisem drukowanymi literami `DRESSBOX` po lewej, jasna paleta biało-szaro-jasnoróżowo-czarna z różowo-szarymi kafelkami okazji, fokus wyłącznie na kobiety, dodanie **studniówek** i dopasowania do **sylwetki**. | Spójny, kobiecy i butikowy charakter łączący studniówki ze spotkaniami biznesowymi oraz lepsze dopasowanie kroju przez stylistkę AI. | Użytkownik / Zespół 56 |
| 11.12.2026 | G2–G3 | Przebudowa v2 („unslop”): zastąpienie ilustracji SVG i sztucznego obrotu 3D realistycznymi fotografiami studyjnymi i przezroczystymi dodatkami AR (PNG) oraz zmiana długiej scrollowanej strony na jedno spójne, 4-krokowe modernistyczne flow (`Okazja → Sylwetka → Kreacje → Rezerwacja`) z jasnym różem wyłącznie jako precyzyjnym akcentem. | Wyeliminowanie efektu szablonowego „slopu”, realizm prezentacji mody i natywne, proste doświadczenie aplikacji AI dla użytkowniczki. | Użytkownik / Zespół 56 |
| 11.12.2026 | G2–G3 | Usunięcie oznaczeń UW i Zespołu 56 z interfejsu aplikacji (czysty branding **DRESSBOX**) oraz przełączenie GitHub Pages z trybu `legacy` (który wyświetlał `README.md`) na tryb `workflow` (GitHub Actions) z obsługą publikacji także przy GitHub Releases. | Spójny wizerunek marki **DRESSBOX** w aplikacji oraz prawidłowe serwowanie wyeksportowanej aplikacji Next.js pod `https://kukirin-67.github.io/`. | Użytkownik / Zespół 56 |
| 11.12.2026 | G3 | Rozbudowa katalogu do **120 całkowicie rozłącznych stylizacji** (po 30 unikalnych dla każdej okazji: Studniówka, Wesele i gala, Spotkanie biznesowe, Obrona i wyjazd) oraz wdrożenie autentycznej reprezentacji sylwetek i rozmiarów (`L–XL Curvy`, `Petite`, `XS–M`) z wizualnie zweryfikowanych fotografii na licencji Pexels License + 8 kadrów studyjnych. | Różnorodność ciał i rozmiarów dopasowana do realnych wyborów użytkowniczek (np. Gruszka XL, Petite) oraz brak powtarzania kreacji między okazjami. | Użytkownik / Zespół 56 |
| 11.12.2026 | G3 | Pełna elevacja brandingu **DRESSBOX** do poziomu europejskiego domu mody *quiet luxury*: autorski monogram wektorowy `DB` (pudełko kapsułowe + wieszak + różowy punkt sygnaturowy), favicon `app/icon.svg`, typografia editorialowa (`Cormorant Garamond` + `Plus Jakarta Sans`) oraz ujednolicenie wszystkich 4 ekranów flow i modali. | Spójna, zapamiętywalna tożsamość wizualna realnej marki premium zamiast generycznego prototypu UI. | Użytkownik / Zespół 56 |
| 11.12.2026 | G3 | „Unslop” designu i mocniejsza ekspozycja marki **DRESSBOX**: przejście na ostrą architektoniczną geometrię (`0 px`), usunięcie zagnieżdżonych boksów, nadmiarowych naklejek ze zdjęć i ciężkich filtrów na rzecz czystej fotografii lookbookowej oraz wyraźnego logo w nagłówku, ekranie AI, potwierdzeniu pudełka i czarnej stopce marki. | Wyeliminowanie wizualnego szumu, maksymalne uproszczenie obsługi i jednoznaczna dominacja estetyki marki modowej DRESSBOX. | Użytkownik / Zespół 56 |
| 11.12.2026 | G3 | Zastąpienie niespójnych zdjęć Pexels w całości jednolitą kolekcją **56 fotografii studyjnych** (po 14 unikalnych stylizacji na okazję): wyłącznie europejskie modelki stojące od stóp do głów w spokojnych pozach na jednolitym jasnoszarym tle studyjnym (`#E4E4E7`), z zachowaniem pełnej reprezentacji `Petite`, `XS–M` i `L–XL Curvy` oraz dynamicznych liczników w UI. | Spójny, luksusowy lookbook w stylu Zara / COS bez rozpraszających teł ulicznych, ujęć samych ubrań i przesadzonych póz. | Użytkownik / Zespół 56 |

---

## Co musi sprawdzić człowiek

- Poprawność numeru zespołu, numeru sekcji (`[DO UZUPEŁNIENIA]`), daty w pierwszym wpisie dziennika oraz spójności nazwy („Szafa na Okazję” vs „COOKIErin”).
- Czy uprawnienia folderu na Dysku Google UW są ustawione na „Uniwersytet Warszawski”.
- Czy badania z potencjalnymi klientkami (`R1`, `R2`…) potwierdzają chęć wypożyczania ubrań na okazje oraz priorytet strategii „Women-First”.
- Czy prowadzący akceptuje statyczny eksport Next.js na GitHub Pages zamiast pojedynczego pliku `prototype/index.html` (oba działają jako statyczny hosting HTML/CSS/JS w przeglądarce).
