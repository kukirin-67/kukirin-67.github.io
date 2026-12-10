# ASSETS.md — Rejestr zasobów i licencji projektu DRESSBOX

Każdy obraz, font, ikona oraz grafika 3D/AR wykorzystane w prototypie **DRESSBOX** mają potwierdzoną licencję pozwalającą na publikację i są zapisane w poniższym rejestrze.

---

## 1. Zasoby aktywnie używane w prototypie MVP

| Zasób | Lokalizacja / sposób użycia | Źródło | Licencja | Status |
| --- | --- | --- | --- | --- |
| Typografia systemowa (`-apple-system`, `Segoe UI`, `Roboto`, `Helvetica Neue`, `Arial`) | `app/globals.css`, `app/layout.tsx` | Fonty systemowe urządzenia użytkownika (brak zewnętrznych zależności sieciowych) | Standardowe fonty systemowe OS | Aktywne w prototypie |
| Ilustracje modowe kapsuł (suknie maxi/midi, garnitury damskie, sukienki-marynarki, dodatki) | `components/CapsuleIllustration.tsx` | Własne grafiki wektorowe SVG stworzone dla Zespołu 56 | Własność Zespołu 56 (CC0 / MIT dla celów projektu kursowego) | Aktywne w prototypie |
| Ikony typów sylwetek | `components/SizeMatcher.tsx` | Własne grafiki wektorowe SVG stworzone dla Zespołu 56 | Własność Zespołu 56 (CC0 / MIT dla celów projektu kursowego) | Aktywne w prototypie |
| Interaktywna sylwetka 3D oraz nakładki dodatków AR (torebki, okulary, kolczyki) | `components/VirtualTryOn.tsx` | Własne grafiki wektorowe SVG stworzone dla Zespołu 56 | Własność Zespołu 56 (CC0 / MIT dla celów projektu kursowego) | Aktywne w prototypie |
| Pliki startowe w `public/` (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) | `public/` | Szablon `create-next-app` (Next.js) | MIT (Next.js starter) | Nieużywane w interfejsie DRESSBOX (można usunąć w porządkach) |

---

## 2. Opcjonalne rozszerzenia zasobów (na kolejne iteracje)

| Planowany zasób | Przeznaczenie | Zalecane źródło i licencja | Status |
| --- | --- | --- | --- |
| Zdjęcia stylizacji kapsułowych (jeśli zespół zdecyduje się zastąpić ilustracje SVG fotografiami) | Karty 3 dopasowanych kapsuł i katalog | Unsplash License / Pexels License (z podaniem autora) lub własna sesja zespołu | Opcjonalnie — obecne ilustracje SVG są w pełni gotowe i bezpieczne licencyjnie |

---

## 3. Ostrzeżenie dotyczące zdjęć ze slajdów roboczych PDF

> **UWAGA — NIE PUBLIKOWAĆ W PROTOTYPIE BEZ WERYFIKACJI PRAW:**  
> W załączonych prezentacjach roboczych PDF znalazły się zewnętrzne zdjęcia pochodzące m.in. z serwisów `shein.com`, `metallbude.com`, `realmenrealstyle.com`, `gantner.com`, `stockcake.com` oraz `netboxcenter.com`.
>
> Zasoby te **nie zostały użyte** w prototypie i nie mają zweryfikowanej otwartej licencji pozwalającej na redystrybucję. Prototyp korzysta wyłącznie z własnych grafik SVG.
