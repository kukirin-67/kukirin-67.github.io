# ASSETS.md — Rejestr zasobów i licencji projektu DressBox

Każdy obraz, font, ikona oraz model 3D/AR wykorzystany w prototypie **DressBox** musi mieć potwierdzoną licencję pozwalającą na publikację i znajdować się w poniższym rejestrze.

---

## 1. Zasoby obecnie obecne w repozytorium

| Zasób | Lokalizacja / sposób użycia | Źródło | Licencja | Status |
| --- | --- | --- | --- | --- |
| Font `Geist` (sans) | `app/layout.tsx` (`next/font/google`) | Vercel / Google Fonts (`https://vercel.com/font`) | SIL Open Font License 1.1 (OFL-1.1) | Aktywny w szablonie startowym |
| Font `Geist Mono` | `app/layout.tsx` (`next/font/google`) | Vercel / Google Fonts (`https://vercel.com/font`) | SIL Open Font License 1.1 (OFL-1.1) | Aktywny w szablonie startowym |
| Ikony startowe szablonu (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) | `public/` | Szablon `create-next-app` (Next.js) | MIT (Next.js starter) | Do usunięcia/zastąpienia przy budowie prototypu |

---

## 2. Zasoby planowane dla prototypu MVP (do uzupełnienia przy implementacji)

| Planowany zasób | Przeznaczenie | Zalecane źródło i licencja | Status |
| --- | --- | --- | --- |
| Zdjęcia stylizacji kapsułowych (suknie wieczorowe, garnitury damskie) | Karty 3 dopasowanych kapsuł i katalog domyślny | Unsplash License / Pexels License (darmowe do użycia z podaniem autora) lub własne ilustracje SVG | `[DO UZUPEŁNIENIA]` |
| Grafiki dodatków do trybu AR „Zobacz u siebie” (torebka, okulary, biżuteria) | Interaktywna nakładka na obraz z kamery / zdjęcia lokalnego | Własne grafiki SVG / PNG z przezroczystością (autor: Zespół 56) lub zasoby CC0 | `[DO UZUPEŁNIENIA]` |
| Sylwetka / model 3D do podglądu zestawu | Zakładka „Widok 3D / Sylwetka” | Własna interaktywna sylwetka SVG/Canvas lub otwarty model 3D na licencji CC0 / CC-BY (np. Sketchfab CC0) | `[DO UZUPEŁNIENIA]` |
| Ikony interfejsu UI | Nawigacja, panel „Dlaczego to widzę?”, filtry, kamera AR | np. `lucide-react` (ISC License) lub własne SVG | `[DO UZUPEŁNIENIA]` |

---

## 3. Ostrzeżenie dotyczące zdjęć ze slajdów roboczych PDF

> **UWAGA — NIE PUBLIKOWAĆ W PROTOTYPIE BEZ WERYFIKACJI PRAW:**  
> W załączonych prezentacjach roboczych PDF znalazły się zewnętrzne zdjęcia pochodzące m.in. z serwisów `shein.com`, `metallbude.com`, `realmenrealstyle.com`, `gantner.com`, `stockcake.com` oraz `netboxcenter.com`.
>
> Zasoby te **nie mają zweryfikowanej otwartej licencji** pozwalającej na dalszą redystrybucję w publicznym prototypie internetowym. Przed dodaniem jakiegokolwiek zdjęcia do katalogu `public/` należy pozyskać materiał ze sprawdzonego źródła (np. Unsplash, Pexels, Wikimedia Commons CC0/CC-BY) albo stworzyć własne grafiki SVG i wpisać je do sekcji 1 powyżej.
