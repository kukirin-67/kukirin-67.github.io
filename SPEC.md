# Specyfikacja projektu: DressBox

> **Zespół 56 „Szafa na Okazję”** · Sekcja: `[DO UZUPEŁNIENIA]` · Wiersz w rejestrze: `56`  
> **Kurs:** Wirtualizacja i personalizacja produktów (WZ UW, Digital Marketing II stopień)  
> **Prowadzący:** prof. Piotr J. Senkus  
> **Status dokumentu:** Wersja 1.0 (stan między bramkami G0–G2, gotowa jako punkt wyjścia do badań i budowy prototypu MVP)

---

## 1. Podsumowanie wykonawcze

**DressBox** to cyfrowa wypożyczalnia gotowych zestawów kapsułowych (ubranie + dodatki) na specjalne okazje i wyjścia biznesowe, wspierana przez **AI** (dobór stylizacji i rozmiaru) oraz **wirtualną przymierzalnię 3D/AR („Zobacz u siebie”)**.

Po kliknięciu użytkowniczka **rozmawia z AI** lub **wybiera swój nastrój** oraz okazję. W kilka sekund otrzymuje **3 dopasowane kapsuły** wraz z rekomendacją rozmiaru na podstawie noszonych marek, wyjaśnieniem **„Dlaczego to widzę?”**, możliwością **wyłączenia personalizacji** oraz podglądem zestawu w 3D i przymiarką dodatków w kamerze telefonu (AR).

### Podział odpowiedzialności w zespole i rola AI

| Rola | Osoba | Odpowiedzialność |
| --- | --- | --- |
| Lider | Zofia Stępka | Czas, koordynacja decyzji, kontakt z prowadzącym |
| Tech Lead | Alicja Jaworska | Narzędzia AI (PCSS, Cline), budowa prototypu, publikacja |
| Badacz | Hanna Gwiszcz | Dowody ze źródeł, wywiady z potencjalnymi klientkami (`R1`, `R2`…) |
| Projektant | Małgorzata Kowalczyk | Doświadczenie klientki (UX), ekrany, wygląd konfiguratora |
| Analityk | Przemysław Otulski | Dane rynkowe, business case, mini-test A/B na 10 osobach |
| Prezenter | Klaudia Karpińska | Historia i przygotowanie finałowej prezentacji (4 min) |

- **Co robi AI:** research ze źródłami, szkice tekstów, scenariusze wywiadów, warianty koncepcji, kod prototypu, kontrola spójności.
- **Czego AI NIE robi:** decyzji na bramkach, kontaktu z klientkami, oceny ludzi, przetwarzania danych osobowych respondentek.
- **Zatwierdzanie:** zmiany w prototypie zatwierdza Alicja; decyzje na bramkach podejmuje cały zespół.

---

## 2. Problem (G1) i Job To Be Done

Zgodnie z zasadami kursu wyraźnie oddzielamy obserwacje zespołu, dowody ze źródeł, hipotezy (`[HIPOTEZA]`) oraz proponowane rozwiązania.

### 2.1. Obserwacje zespołu (G0)
- Obszar poszukiwań: dostępność ubrań i dodatków na specjalne okazje (spotkania biznesowe, gale, wesela, obrony prac, wyjazdy służbowe) bez konieczności kupowania drogich rzeczy na jeden raz.
- W codziennych sytuacjach towarzyskich i zawodowych wiele osób szuka kompletnego stroju „na już”, tracąc czas na dopasowywanie dodatków do sukni lub garnituru.

### 2.2. Dowody ze źródeł
- `[DO UZUPEŁNIENIA — Hanna Gwiszcz]` Linki do badań rynkowych (np. rynek fashion rental, zachowania zakupowe młodych konsumentek w Polsce/UE) oraz zanonimizowane wnioski z wywiadów (`R1`, `R2`, …).

### 2.3. Definicja problemu (G1) `[HIPOTEZA]`
> Młoda osoba przygotowująca się do ważnego wydarzenia (np. wesela, obrony pracy, gali, ważnego spotkania biznesowego) chce wyglądać stylowo i adekwatnie do dress code’u, ale nie chce wydawać kilkuset złotych na ubranie, które założy raz, ani marnować czasu na chodzenie po galeriach czy zamawianie wielu fasonów online i odsyłanie nietrafionych rozmiarów.

**Kluczowe bóle klientki `[HIPOTEZA]`:**
1. **Wysoki koszt jednorazowy:** `500–1500 zł` `[HIPOTEZA]` za kompletny strój założony raz.
2. **Presja wizerunku:** niechęć do powtarzania tej samej kreacji na zdjęciach i wydarzeniach `[HIPOTEZA]`.
3. **Strata czasu i nietrafione rozmiary:** wielogodzinne zakupy w galeriach lub zamawianie kilku rozmiarów online i obsługa zwrotów, a potem zagracanie domowej szafy `[HIPOTEZA]`.

### 2.4. Job To Be Done `[HIPOTEZA]`
> „Kiedy zbliża się ważne wydarzenie wymagające odpowiedniego stroju, chcę szybko wypożyczyć idealnie dopasowany zestaw ubrań i dodatków, żeby wyglądać świetnie bez przepłacania i zagracania szafy”.

---

## 3. Grupa docelowa — wyłącznie kobiety

W fazie MVP projekt skupia się **wyłącznie na kobietach** — inteligentnej wypożyczalni gotowych kapsuł na najważniejsze wyjścia towarzyskie i zawodowe.

| Segment priorytetowy | Typowe okazje | Główna wartość DressBox |
| --- | --- | --- |
| **Studniówki i bale** | Studniówka, półmetek, bal maturalny lub studencki | Wyjątkowa kreacja + dopasowane dodatki do sylwetki bez wydawania kilkuset złotych na jeden wieczór |
| **Kobiety w biznesie** | Spotkania biznesowe, negocjacje, prezentacje, konferencje | Spójny dress code biznesowy dobrany przez AI w kilka sekund |
| **Gościnie wydarzeń** | Wesela, gale, rodzinne bankiety | Nowa kreacja wieczorowa + dodatki bez zagracania szafy |
| **Studentki i młode profesjonalistki** | Obrony prac, rozmowy o pracę, krótkie delegacje | Stylowy wygląd dopasowany do sylwetki i budżetu |

---

## 4. Koncepcja produktu (G2) i ścieżka użytkowniczki

### 4.1. Przepływ w 4 krokach

```mermaid
flowchart LR
    A["1. Start: Czat z AI lub Wybór nastroju"] --> B["2. Dopasowanie rozmiaru (wzrost + noszone marki)"]
    B --> C["3. 3 gotowe kapsuły + panel 'Dlaczego to widzę?'"]
    C --> D["4. Przymiarka 3D/AR ('Zobacz u siebie')"]
    D --> E["5. Symulacja rezerwacji i zwrot paczkomatem bez prania"]
```

### 4.2. Opis kluczowych ekranów MVP

1. **Ekran startowy (Hero + wejście dwutorowe):**
   - Czarny górny pasek nawigacyjny z białym napisem drukowanymi literami **`DRESSBOX`** po lewej stronie oraz globalnym przełącznikiem **„Personalizacja: WŁ. / WYŁ.”**.
   - Natychmiastowy wybór jednej z dwóch szybkich ścieżek:
     - **„Porozmawiaj z AI”** — krótki, interaktywny czat stylistki AI w przeglądarce pytający, na jaką okazję się szykujesz i jakiego ubrania potrzebujesz (np. „Szykuję się na studniówkę, mam sylwetkę klepsydry, budżet do 170 zł” lub gotowe szybkie podpowiedzi).
     - **„Wybierz szafę na okazję”** — różowo-szare kafelki okazji (np. *Studniówka*, *Spotkanie biznesowe*, *Wesele i gala*, *Obrona i wyjazd*) oraz wybór nastroju/klimatu, pory roku i przedziału budżetu.
2. **Krok dopasowania sylwetki i rozmiaru:**
   - Wybór typu sylwetki / preferowanego kroju (np. *Klepsydra*, *Gruszka*, *Prostokąt*, *Jabłko*, *Drobna / Petite*), wzrostu (suwak cm) oraz 1–2 marek noszonych na co dzień (np. Zara, Mango, Reserved, Massimo Dutti, H&M) wraz z typowym rozmiarem (`XS`–`XL`).
   - System przelicza dopasowanie kroju i rozmiarówki, wskazując sugerowany rozmiar zestawu oraz fason najlepiej pracujący z sylwetką.
3. **Ekran wyników — 3 gotowe kapsuły (w kilka sekund):**
   - 3 zróżnicowane propozycje kompletnych zestawów (element główny: suknia lub garnitur damski + dopasowane dodatki: torebka, okulary/biżuteria).
   - Każda karta zawiera: nazwę kapsuły, cenę za 4 dni `[HIPOTEZA]`, proponowany rozmiar, listę elementów, przycisk **„Przymierz w 3D/AR”**, przycisk **„Dlaczego to widzę?”** oraz przycisk symulacji rezerwacji.
   - Gdy personalizacja jest wyłączona — wyświetla się standardowy, niepersonalizowany katalog z czytelnym banerem informującym o wyłączonej personalizacji.
4. **Wirtualna przymierzalnia 3D/AR („Zobacz u siebie”):**
   - Zakładka **Widok 3D / Sylwetka**: podgląd wybranego zestawu na interaktywnej sylwetce (zmiana proporcji/wzrostu, obrót / zmiana ujęcia, wymiana wariantów dodatków).
   - Zakładka **AR „Zobacz u siebie”**: uruchomienie kamery telefonu w przeglądarce (`WebRTC / getUserMedia`) i przymiarka dodatków (torebka, okulary, biżuteria) jako interaktywnej nakładki z możliwością przesuwania i skalowania.
   - **Tryb awaryjny (fallback):** jeśli urządzenie nie ma kamery lub użytkowniczka odmówi dostępu, można wgrać zdjęcie z urządzenia (przetwarzane wyłącznie lokalnie w przeglądarce) lub przetestować nakładkę na wbudowanym zdjęciu demonstracyjnym.
5. **Podsumowanie symulacji wypożyczenia (bez prawdziwych płatności):**
   - Wybór terminu 4-dniowego, opcjonalne mikro-ubezpieczenie (`15 zł` `[HIPOTEZA]`), opcja informacyjna „Wypożycz i Kup”, wybór paczkomatu (makieta).
   - Wyraźny komunikat: *„To jest prototyp edukacyjny — nie zbieramy danych osobowych i nie realizujemy prawdziwych płatności”*.

---

## 5. Personalizacja i transparentność AI (G3)

### 5.1. Jak działa silnik rekomendacji w prototypie MVP
Aby prototyp działał szybko, stabilnie i bezpiecznie na statycznym hostingu GitHub Pages (bez przechowywania kluczy API w kodzie klienta), w MVP stosujemy **interaktywną symulację AI w przeglądarce**:
- **Parser intencji czatu AI (`lib/chat-stylist.ts`):** rozpoznaje w wiadomości użytkowniczki słowa kluczowe dot. okazji (wesele, gala, obrona, biznes, delegacja), pory roku, nastroju i budżetu, a następnie zadaje maksymalnie 1–2 pytania doprecyzowujące lub natychmiast generuje 3 rekomendacje.
- **Deterministyczny silnik punktowy (`lib/personalization.ts`):** ocenia kapsuły z lokalnego katalogu (`data/capsules.ts`) według jawnych wag:
  - zgodność z okazją i dress code’em (`35%`),
  - dopasowanie kroju do wybranej sylwetki (`25%`),
  - zgodność z wybranym nastrojem / stylem (`20%`),
  - dopasowanie do budżetu (`15%`),
  - zgodność z porą roku (`5%`).
- **Mapowanie rozmiaru (`lib/sizing.ts`):** przelicza podaną markę i rozmiar referencyjny + wzrost na rekomendowany rozmiar kapsuły wraz z krótkim wyjaśnieniem (np. „Zara M + 168 cm → sugerujemy rozmiar M / długość regular”).

### 5.2. Wymagane mechanizmy kontroli i wyjaśnialności (zgodnie z sylabusem i `CLAUDE.md`)
1. **Panel „Dlaczego to widzę?”:**
   - Dostępny przy każdej rekomendowanej kapsule jako rozwijany panel lub modal.
   - Pokazuje dokładnie, jakie dane sesyjne wpłynęły na wybór (np. *Okazja: Gala +40 pkt*, *Nastrój: Nowoczesna elegancja +25 pkt*, *Budżet ≤ 160 zł +20 pkt*, *Rozmiar z marki Mango S*).
   - Jasno komunikuje, że dane są przechowywane wyłącznie tymczasowo w pamięci przeglądarki.
2. **Przycisk wyłączenia personalizacji:**
   - Widoczny przełącznik w nawigacji oraz w panelu „Dlaczego to widzę?”.
   - Po wyłączeniu: aplikacja ukrywa spersonalizowane dopasowania i ranking AI, wyświetla neutralną, stałą kolejność katalogu i pozwala przeglądać zestawy bez profilowania.
   - W każdej chwili można ponownie włączyć personalizację jednym kliknięciem.

---

## 6. System wizualny i wymagania UX (`white / gray / blush pink / black`)

Docelowy prototyp **DRESSBOX** przyjmuje lekką, butikową, kobiecą estetykę opartą na czterech kolorach: **białym, szarym, jasnoróżowym (pudrowym) oraz czarnym**. Górny pasek aplikacji jest **czarny** z wyraźnym, **białym napisem drukowanymi literami `DRESSBOX`** po lewej stronie, a okienka wyboru szaf na okazje utrzymane są w miękkiej, **różowo-szarej** kolorystyce z ciemnym, kontrastowym tekstem.

### 6.1. Paleta kolorystyczna (tokeny CSS / Tailwind)

| Rola tokenu | Nazwa robocza | Wartość HEX | Zastosowanie |
| --- | --- | --- | --- |
| Pasek nagłówka i główne CTA | Jet Black | `#111114` | Czarny górny pasek z białym logo `DRESSBOX`, przyciski akcji, mocne akcenty |
| Główne tło strony | Pure White | `#FFFFFF` | Tło główne, przestrzeń prezentacji kapsuł i stylizacji |
| Tło sekcji i kart szarych | Soft Mist Gray | `#F3F3F5` / `#E5E5EA` | Tło sekcji, obramowania kart, neutralne elementy różowo-szarych okienek |
| Okienka okazji i akcent kobiecy | Blush Light Pink | `#FADCE6` / `#F7E8EE` | Różowo-szare kafelki wyboru szaf na okazje, badge’e AI, delikatne gradienty |
| Akcent aktywny / hover | Dusty Rose | `#D98CA5` | Aktywne obramowania wybranych kafelków, wskaźniki dopasowania |
| Tekst główny | Ink Black | `#141417` | Nagłówki i treść na jasnym i różowo-szarym tle (kontrast ≥ 4.5:1) |
| Tekst drugorzędny | Slate Gray | `#55555E` | Opisy, etykiety metadanych, mikrocopy |
| Tekst na czarnym tle | Crisp White | `#FFFFFF` | Białe drukowane logo `DRESSBOX` i etykiety w czarnym nagłówku |

### 6.2. Zasady UX i dostępności
- **Mobile-first (`375 px`):** wszystkie widoki, czat z AI, karty kapsuł, panel „Dlaczego to widzę?” oraz przymierzalnia 3D/AR muszą działać wygodnie na ekranie o szerokości `375 px` bez poziomego przewijania.
- **Język polski:** cały interfejs, komunikaty błędów, podpowiedzi AI i atrybut `<html lang="pl">` są po polsku.
- **Szybkość i prostota:** maksymalnie 3–4 kliknięcia od wejścia na stronę do zobaczenia dopasowanych kapsuł.
- **Terminologia:** w całym interfejsie używamy określenia **„AI”** (zgodnie z zasadą kursu).

---

## 7. Model biznesowy, koszty i wizja 5-letnia

> **Uwaga:** wszystkie liczby w tej sekcji mają status `[HIPOTEZA]` do czasu weryfikacji przez Przemysława (Analityk) i Hannę (Badacz) na podstawie źródeł rynkowych i wywiadów.

### 7.1. Strumienie przychodów `[HIPOTEZA]`
- **Wypożyczenie kapsuły na 4 dni:** `89–199 zł` (od `89 zł`, zależnie od klasy marki) `[HIPOTEZA]`.
- **Opcja „Wypożycz i Kup”:** prowizja B2B od marek partnerskich przy odkupie stroju przez klientkę `[HIPOTEZA]`.
- **Mikro-ubezpieczenie:** `15 zł` opcjonalnej ochrony od plam i drobnych uszkodzeń `[HIPOTEZA]`.

### 7.2. Główne koszty `[HIPOTEZA]`
- **Pralnia ekologiczna:** profesjonalne odświeżanie i czyszczenie po każdym zwrocie.
- **Logistyka zwrotna:** dostawa i zwrot w paczkomatach w obie strony.
- **Magazyn i kolekcja:** zakup lub komis ubrań i dodatków, kontrola jakości.
- **Technologia:** utrzymanie aplikacji, silnika personalizacji AI oraz modułu 3D/AR.

### 7.3. Wizja rozwoju za 5 lat
1. **Sieć Szafomatów:** samoobsługowe automaty w biurowcach, hotelach i na dworcach — odbiór gotowej stylizacji w 15 minut `[HIPOTEZA]`.
2. **Skan 3D sylwetki:** pełne dopasowanie kroju kamerą telefonu w 5 sekund `[HIPOTEZA]`.
3. **Asystent w kalendarzu:** automatyczne proponowanie i rezerwacja stroju przed nadchodzącym wydarzeniem.
4. **Ekspansja na mężczyzn (Etap 2):** uruchomienie linii garniturów i kapsuł męskich.

### 7.4. Kluczowe niewiadome do sprawdzenia
- Rzeczywisty koszt jednostkowy logistyki paczkomatowej i prania ekologicznego przy małej skali.
- Koszt ubezpieczenia oraz odsetek uszkodzeń nieodwracalnych.
- Dokładna marża na wypożyczeniu i współczynnik konwersji „Wypożycz i Kup”.
- Realna gotowość klientek w Polsce do wypożyczania ubrań zamiast ich kupowania (bariery higieniczne i psychologiczne).

---

## 8. Architektura techniczna prototypu MVP

### 8.1. Stack technologiczny (zgodny z obecnym repozytorium)
- **Framework:** Next.js `16.5.1` (App Router) + React `19.3.1` + TypeScript `5`.
- **Style:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`).
- **Tryb budowania:** statyczny eksport (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`) generujący katalog `./out` — z obsługą `NEXT_PUBLIC_BASE_PATH` dla GitHub Pages ([next.config.ts](file:///Users/kubamilcarz/Developer/Projects/dress-box/next.config.ts)).
- **Publikacja (CI/CD):** automatyczne wdrożenie na **GitHub Pages** przez [.github/workflows/deploy.yml](file:///Users/kubamilcarz/Developer/Projects/dress-box/.github/workflows/deploy.yml) przy pushu na gałąź `main`.
- **Ważna uwaga implementacyjna:** Next.js 16 zawiera zmiany łamiące wsteczną kompatybilność — przed pisaniem kodu aplikacji należy weryfikować API w `node_modules/next/dist/docs/` (zgodnie z [AGENTS.md](file:///Users/kubamilcarz/Developer/Projects/dress-box/AGENTS.md)).

### 8.2. Planowana struktura plików prototypu

```text
dress-box/
├── app/
│   ├── layout.tsx              # lang="pl", metadane DressBox, fonty, motyw pink/gray/black
│   ├── globals.css             # tokeny kolorów i style bazowe
│   └── page.tsx                # główny widok prototypu DressBox
├── components/
│   ├── Header.tsx              # nawigacja + globalny wyłącznik personalizacji
│   ├── StylistEntry.tsx        # wybór trybu: czat z AI lub kafelki nastroju
│   ├── SizeMatcher.tsx         # wzrost + noszone marki → sugestia rozmiaru
│   ├── CapsuleGrid.tsx         # 3 spersonalizowane kapsuły lub katalog domyślny
│   ├── WhyThisModal.tsx        # panel „Dlaczego to widzę?”
│   ├── VirtualTryOn.tsx        # przymierzalnia 3D/sylwetka + AR „Zobacz u siebie”
│   └── RentalCheckoutDemo.tsx  # symulacja rezerwacji 4 dni + mikro-ubezpieczenie
├── data/
│   └── capsules.ts             # katalog kapsuł, dodatków AR i reguł rozmiarówki marek
├── lib/
│   ├── personalization.ts      # silnik dopasowania + generowanie uzasadnień „Dlaczego to widzę?”
│   ├── chat-stylist.ts         # symulacja rozmowy z AI (parser intencji i odpowiedzi)
│   └── sizing.ts               # mapowanie marek i wzrostu na rozmiar
├── SPEC.md                     # niniejsza specyfikacja
├── CLAUDE.md                   # zasady zespołu, role, dziennik decyzji
├── ASSETS.md                   # rejestr zasobów i licencji
└── dziennik-ai.md              # jawny rejestr pracy z AI
```

### 8.3. Prywatność i bezpieczeństwo (wymagania obowiązkowe)
- **Zero danych osobowych:** brak kont użytkowniczek, formularzy z prawdziwym imieniem/e-mailem/adresem; dane z wywiadów w plikach zespołu wyłącznie jako `R1`, `R2`…
- **Zero kluczy API w repozytorium i kodzie klienta:** cała logika prototypu MVP działa lokalnie w przeglądarce. Jeśli zespół używa PCSS podczas prac projektowych, klucz pozostaje wyłącznie w zmiennych środowiskowych lub ustawieniach narzędzia lokalnego.
- **Prywatność kamery AR:** obraz z kamery (`getUserMedia`) lub wgrane zdjęcie są przetwarzane wyłącznie w pamięci przeglądarki (Canvas/DOM) i nigdy nie są wysyłane na żaden serwer.
- **Zero prawdziwych płatności:** ekran rezerwacji jest wyłącznie symulacją procesu.
- **Licencje zasobów:** każdy obraz, ikona, model 3D i font trafiający do prototypu musi zostać wpisany do [ASSETS.md](file:///Users/kubamilcarz/Developer/Projects/dress-box/ASSETS.md) wraz ze źródłem i licencją.

---

## 9. Mapa bramek G0–G4 i plan weryfikacji

| Bramka | Fokus | Kluczowy dowód / artefakt |
| --- | --- | --- |
| **G0** | Obszar i zespół | Wybór obszaru wypożyczalni na okazje, podział ról, założenie `CLAUDE.md` |
| **G1** | Problem z potencjałem | Potwierdzenie bólu klientek w wywiadach (`R1`–`R...`) i źródłach rynkowych (Hanna + Przemysław) |
| **G2** | Koncepcja i prototyp | Działający prototyp ścieżki: czat AI / nastrój → 3 kapsuły → symulacja rezerwacji (`375 px`, PL) |
| **G3** | Personalizacja i wirtualizacja | Panel „Dlaczego to widzę?”, wyłącznik personalizacji, przymierzalnia 3D/AR („Zobacz u siebie”), mini-test A/B na 10 osobach (Przemysław) |
| **G4** | Hyper Pitch (finał) | 4-minutowy pitch z demo na żywo (Klaudia) + 3 min pytań jury + aktualne `ASSETS.md` i `dziennik-ai.md` |

### Planowany mini-test A/B na 10 osobach (do realizacji w G3)
- **Wariant A (bez personalizacji):** użytkowniczki przeglądają standardowy katalog kapsuł.
- **Wariant B (z AI + 3D/AR):** użytkowniczki korzystają z czatu AI / wyboru nastroju, panelu „Dlaczego to widzę?” i przymiarki 3D/AR.
- **Mierzone wskaźniki `[HIPOTEZA]`:** czas do wyboru zestawu, subiektywna pewność trafności rozmiaru/stylu (skala 1–5), deklarowana chęć wypożyczenia oraz zrozumiałość panelu „Dlaczego to widzę?”.
