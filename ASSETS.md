# ASSETS.md — Rejestr zasobów i licencji projektu DRESSBOX

Każdy obraz, font oraz grafika AR wykorzystane w prototypie **DRESSBOX** mają udokumentowane źródło i licencję pozwalającą na publikację. Łącznie katalog zawiera **120 unikalnych, rozłącznych fotografii stylizacji** (po 30 na każdą z 4 okazji) oraz **3 wycięte dodatki AR (PNG)**.

---

## 1. Fotografie studyjne i dodatki AR wygenerowane dla projektu (11 plików)

| Zasób | Lokalizacja | Źródło | Licencja |
| --- | --- | --- | --- |
| 8 studyjnych fotografii kapsułowych (`rose-velvet-prom.jpg`, `noir-editorial-gown.jpg`, `power-graphite-suit.jpg`, `rose-quartz-blazer.jpg`, `silver-mist-midi.jpg`, `ivory-tailored-set.jpg`, `blush-tulle-dream.jpg`, `smart-noir-boucle.jpg`) | `public/images/capsules/` | Wygenerowane w narzędziu AI (`image-generator` / Antigravity) | Zasób własny projektu (brak praw osób trzecich) |
| 3 przezroczyste dodatki AR PNG (`bag-blush.png`, `bag-noir.png`, `glasses-noir.png`) | `public/images/accessories/` | Wygenerowane przez AI + lokalne wycięcie kanału alfa (`sharp`) | Zasób własny projektu (brak praw osób trzecich) |
| Autorski monogram i logotyp `DRESSBOX` + favicon | `components/BrandLogo.tsx`, `app/icon.svg` | Własny projekt wektorowy SVG stworzony dla projektu | Zasób własny projektu (CC0 / MIT) |
| Fonty editorialowe `Cormorant Garamond` (display serif) oraz `Plus Jakarta Sans` (UI sans) | `app/layout.tsx`, `app/globals.css` (`next/font/google`) | Google Fonts (self-hosted w buildzie Next.js) | SIL Open Font License 1.1 (OFL-1.1) |

---

## 2. Fotografie katalogowe na licencji Pexels License (112 plików w `public/images/catalog/`)

Wszystkie poniższe fotografie zostały pozyskane z serwisu **Pexels** na bezpłatnej **Pexels License** (`https://www.pexels.com/license/` — zezwala na darmowe użycie komercyjne i niekomercyjne oraz kadrowanie/modyfikację bez konieczności uzyskiwania zgody), zweryfikowane wizualnie i zoptymalizowane lokalnie do formatu JPEG (`640×860`).

| ID Pexels | Plik lokalny | Nazwa kapsuły | Okazja | Reprezentacja | Źródło (Pexels) | Licencja |
| --- | --- | --- | --- | --- | --- | --- |
| 4689903 | `public/images/catalog/px-4689903.jpg` | Bordeaux Velvet Prom | studniowka | curvy-xl | https://www.pexels.com/photo/4689903/ | Pexels License |
| 31702656 | `public/images/catalog/px-31702656.jpg` | Lilac Cloud Tulle | studniowka | curvy-xl | https://www.pexels.com/photo/elegant-plus-size-woman-in-flowing-pink-dress-outdoors-31702656/ | Pexels License |
| 30760128 | `public/images/catalog/px-30760128.jpg` | Crimson Mermaid Prom | studniowka | curvy-xl | https://www.pexels.com/photo/elegant-woman-in-red-gown-studio-portrait-30760128/ | Pexels License |
| 29833591 | `public/images/catalog/px-29833591.jpg` | Ruby Velvet Strapless | studniowka | curvy-xl | https://www.pexels.com/photo/elegant-woman-in-red-velvet-evening-dress-29833591/ | Pexels License |
| 15789981 | `public/images/catalog/px-15789981.jpg` | Midnight V-Neck Prom | studniowka | curvy-xl | https://www.pexels.com/photo/plus-size-woman-in-black-dress-15789981/ | Pexels License |
| 15502167 | `public/images/catalog/px-15502167.jpg` | Emerald Off-Shoulder Prom | studniowka | curvy-xl | https://www.pexels.com/photo/plus-size-model-in-elegant-dress-15502167/ | Pexels License |
| 15234513 | `public/images/catalog/px-15234513.jpg` | Starlight Sequin Prom | studniowka | curvy-xl | https://www.pexels.com/photo/smiling-woman-in-black-shiny-dress-15234513/ | Pexels License |
| 29762901 | `public/images/catalog/px-29762901.jpg` | Champagne Halter Silk | studniowka | curvy-xl | https://www.pexels.com/photo/elegant-woman-in-satin-evening-gown-29762901/ | Pexels License |
| 40414987 | `public/images/catalog/px-40414987.jpg` | Buttercream Satin Prom | studniowka | curvy-xl | https://www.pexels.com/photo/elegant-portrait-of-woman-in-yellow-dress-40414987/ | Pexels License |
| 26918815 | `public/images/catalog/px-26918815.jpg` | Ivory Princess Tulle | studniowka | petite | https://www.pexels.com/photo/close-up-portrait-of-a-woman-in-a-prom-dress-26918815/ | Pexels License |
| 41539128 | `public/images/catalog/px-41539128.jpg` | Bordeaux Tulle Ball | studniowka | petite | https://www.pexels.com/photo/elegant-woman-in-a-burgundy-evening-gown-41539128/ | Pexels License |
| 30725893 | `public/images/catalog/px-30725893.jpg` | Rose Ruffle Satin | studniowka | petite | https://www.pexels.com/photo/elegant-woman-in-pink-formal-gown-on-studio-background-30725893/ | Pexels License |
| 17177788 | `public/images/catalog/px-17177788.jpg` | Pearl Dream Organza | studniowka | petite | https://www.pexels.com/photo/young-woman-wearing-a-white-tulle-dress-17177788/ | Pexels License |
| 28800524 | `public/images/catalog/px-28800524.jpg` | Blush Organza Couture | studniowka | petite | https://www.pexels.com/photo/elegant-woman-in-tulle-dress-with-artistic-makeup-28800524/ | Pexels License |
| 15388972 | `public/images/catalog/px-15388972.jpg` | Noir Lace Contrast | studniowka | petite | https://www.pexels.com/photo/young-woman-in-an-elegant-dress-15388972/ | Pexels License |
| 35588211 | `public/images/catalog/px-35588211.jpg` | Ivory Slip Whisper | studniowka | petite | https://www.pexels.com/photo/elegant-portrait-of-woman-in-white-dress-35588211/ | Pexels License |
| 19836065 | `public/images/catalog/px-19836065.jpg` | Sunset Corset Cream | studniowka | petite | https://www.pexels.com/photo/portrait-of-woman-in-white-dress-19836065/ | Pexels License |
| 32065393 | `public/images/catalog/px-32065393.jpg` | Emerald Royal Ballgown | studniowka | regular | https://www.pexels.com/photo/elegant-woman-in-luxurious-green-gown-at-night-32065393/ | Pexels License |
| 15215490 | `public/images/catalog/px-15215490.jpg` | Fuchsia Runway Gown | studniowka | regular | https://www.pexels.com/photo/model-in-a-pink-evening-dress-15215490/ | Pexels License |
| 40802616 | `public/images/catalog/px-40802616.jpg` | Magenta Mermaid Satin | studniowka | regular | https://www.pexels.com/photo/elegant-woman-in-vibrant-pink-evening-gown-40802616/ | Pexels License |
| 30146880 | `public/images/catalog/px-30146880.jpg` | Ruby Slip Maxi | studniowka | regular | https://www.pexels.com/photo/elegant-woman-in-burgundy-gown-outdoor-portrait-30146880/ | Pexels License |
| 40529894 | `public/images/catalog/px-40529894.jpg` | Sapphire & Gold Couture | studniowka | regular | https://www.pexels.com/photo/elegant-woman-in-blue-and-gold-evening-gown-40529894/ | Pexels License |
| 38142668 | `public/images/catalog/px-38142668.jpg` | Champagne Off-Shoulder | studniowka | regular | https://www.pexels.com/photo/elegant-woman-in-long-satin-gown-indoors-38142668/ | Pexels License |
| 30661349 | `public/images/catalog/px-30661349.jpg` | Midnight Sequin Spark | studniowka | regular | https://www.pexels.com/photo/elegant-woman-in-sequined-dress-with-glamorous-look-30661349/ | Pexels License |
| 14216331 | `public/images/catalog/px-14216331.jpg` | Blush Silk Two-Piece | studniowka | regular | https://www.pexels.com/photo/plus-size-model-posing-in-silk-long-skirt-14216331/ | Pexels License |
| 36326937 | `public/images/catalog/px-36326937.jpg` | Ice Blue Draped Silk | studniowka | regular | https://www.pexels.com/photo/elegant-portrait-of-woman-in-satin-draped-gown-36326937/ | Pexels License |
| 12498322 | `public/images/catalog/px-12498322.jpg` | Noir Galaxy Velvet | studniowka | regular | https://www.pexels.com/photo/photo-of-a-woman-wearing-cocktail-dress-12498322/ | Pexels License |
| 6135428 | `public/images/catalog/px-6135428.jpg` | Noir Lace & Pearl Gala | wesele-gala | curvy-xl | https://www.pexels.com/photo/portrait-of-a-plus-size-model-wearing-a-black-dress-6135428/ | Pexels License |
| 31765941 | `public/images/catalog/px-31765941.jpg` | Studio Noir Strapless | wesele-gala | curvy-xl | https://www.pexels.com/photo/joyful-woman-posing-in-elegant-black-dress-31765941/ | Pexels License |
| 38191151 | `public/images/catalog/px-38191151.jpg` | Champagne Runway Gala | wesele-gala | curvy-xl | https://www.pexels.com/photo/elegant-plus-size-fashion-model-on-runway-38191151/ | Pexels License |
| 33854739 | `public/images/catalog/px-33854739.jpg` | Ivory Liquid Gala | wesele-gala | curvy-xl | https://www.pexels.com/photo/elegant-woman-in-glamorous-evening-gown-33854739/ | Pexels License |
| 15504963 | `public/images/catalog/px-15504963.jpg` | Maroon Pleated Wedding | wesele-gala | curvy-xl | https://www.pexels.com/photo/plus-size-model-wearing-a-red-dress-15504963/ | Pexels License |
| 7239991 | `public/images/catalog/px-7239991.jpg` | Burgundy Wrap Cocktail | wesele-gala | curvy-xl | https://www.pexels.com/photo/woman-in-red-dress-sitting-on-sofa-7239991/ | Pexels License |
| 7240070 | `public/images/catalog/px-7240070.jpg` | Cobalt Cocktail Chic | wesele-gala | curvy-xl | https://www.pexels.com/photo/woman-in-blue-dress-wearing-sunglasses-7240070/ | Pexels License |
| 15684162 | `public/images/catalog/px-15684162.jpg` | Slate Satin Cocktail | wesele-gala | curvy-xl | https://www.pexels.com/photo/portrait-of-a-woman-wearing-a-black-dress-15684162/ | Pexels License |
| 28397255 | `public/images/catalog/px-28397255.jpg` | Emerald Sheer Gala | wesele-gala | curvy-xl | https://www.pexels.com/photo/black-woman-in-emerald-dress-28397255/ | Pexels License |
| 13715544 | `public/images/catalog/px-13715544.jpg` | Noir Ruffle Midi | wesele-gala | petite | https://www.pexels.com/photo/woman-wearing-a-black-dress-13715544/ | Pexels License |
| 22601809 | `public/images/catalog/px-22601809.jpg` | Periwinkle Ruched Mini | wesele-gala | petite | https://www.pexels.com/photo/studio-shot-of-a-young-woman-in-a-mini-dress-22601809/ | Pexels License |
| 19580674 | `public/images/catalog/px-19580674.jpg` | Emerald Silk Garden | wesele-gala | petite | https://www.pexels.com/photo/model-posing-in-emerald-dress-19580674/ | Pexels License |
| 31667966 | `public/images/catalog/px-31667966.jpg` | Noir & Blush Velvet Gala | wesele-gala | petite | https://www.pexels.com/photo/elegant-woman-in-black-dress-with-pink-accents-31667966/ | Pexels License |
| 13776727 | `public/images/catalog/px-13776727.jpg` | Aqua Satin Sleeve Midi | wesele-gala | petite | https://www.pexels.com/photo/a-woman-in-satin-long-sleeves-dress-standing-near-white-background-while-posing-at-the-camera-13776727/ | Pexels License |
| 35347811 | `public/images/catalog/px-35347811.jpg` | Forest Velvet Ceremony | wesele-gala | petite | https://www.pexels.com/photo/35347811/ | Pexels License |
| 34984623 | `public/images/catalog/px-34984623.jpg` | Citrine Floral Halter | wesele-gala | petite | https://www.pexels.com/photo/elegant-fashion-portrait-of-woman-in-yellow-gown-34984623/ | Pexels License |
| 40823236 | `public/images/catalog/px-40823236.jpg` | Midnight Mock-Neck Midi | wesele-gala | petite | https://www.pexels.com/photo/elegant-woman-in-navy-dress-with-sunglasses-40823236/ | Pexels License |
| 13665466 | `public/images/catalog/px-13665466.jpg` | Champagne Jacquard Mini | wesele-gala | petite | https://www.pexels.com/photo/a-woman-wearing-a-blazer-and-skirt-13665466/ | Pexels License |
| 32191783 | `public/images/catalog/px-32191783.jpg` | Piano Noir High-Slit | wesele-gala | regular | https://www.pexels.com/photo/elegant-woman-in-black-dress-by-red-piano-32191783/ | Pexels License |
| 19590846 | `public/images/catalog/px-19590846.jpg` | Velvet Sculpt Gala | wesele-gala | regular | https://www.pexels.com/photo/young-woman-in-elegant-dress-posing-in-studio-19590846/ | Pexels License |
| 19771921 | `public/images/catalog/px-19771921.jpg` | Liquid Silver Silk Gown | wesele-gala | regular | https://www.pexels.com/photo/model-in-a-long-silk-evening-dress-19771921/ | Pexels License |
| 21904524 | `public/images/catalog/px-21904524.jpg` | Noir Bias-Cut Slip | wesele-gala | regular | https://www.pexels.com/photo/studio-shot-of-model-in-satin-dress-21904524/ | Pexels License |
| 13399114 | `public/images/catalog/px-13399114.jpg` | Metallic Silver Spark | wesele-gala | regular | https://www.pexels.com/photo/a-woman-wearing-silver-dress-13399114/ | Pexels License |
| 15797138 | `public/images/catalog/px-15797138.jpg` | Noir Sequin Cocktail | wesele-gala | regular | https://www.pexels.com/photo/woman-in-cocktail-evening-dress-15797138/ | Pexels License |
| 12466619 | `public/images/catalog/px-12466619.jpg` | Ivory Garden Silk | wesele-gala | regular | https://www.pexels.com/photo/woman-in-a-silk-dress-12466619/ | Pexels License |
| 40225548 | `public/images/catalog/px-40225548.jpg` | Velvet Noir Long-Sleeve | wesele-gala | regular | https://www.pexels.com/photo/elegant-portrait-of-woman-in-black-dress-on-red-velvet-40225548/ | Pexels License |
| 15684168 | `public/images/catalog/px-15684168.jpg` | Charcoal Evening Midi | wesele-gala | regular | https://www.pexels.com/photo/portrait-of-a-woman-smiling-15684168/ | Pexels License |
| 34267935 | `public/images/catalog/px-34267935.jpg` | Champagne Silk Tuxedo | wesele-gala | regular | https://www.pexels.com/photo/elegant-portrait-of-woman-in-silk-attire-34267935/ | Pexels License |
| 1084639 | `public/images/catalog/px-1084639.jpg` | Slate Sculpt Knit Midi | wesele-gala | regular | https://www.pexels.com/photo/woman-wearing-black-sweater-dress-1084639/ | Pexels License |
| 5804203 | `public/images/catalog/px-5804203.jpg` | Studio Noir Executive | biznes | curvy-xl | https://www.pexels.com/photo/middle-aged-woman-in-black-blazer-5804203/ | Pexels License |
| 8433521 | `public/images/catalog/px-8433521.jpg` | Slate Relaxed Power Suit | biznes | curvy-xl | https://www.pexels.com/photo/women-in-blazer-posing-on-brown-couch-8433521/ | Pexels License |
| 8433607 | `public/images/catalog/px-8433607.jpg` | Sage Minimalist Suit | biznes | curvy-xl | https://www.pexels.com/photo/a-plus-size-woman-in-beige-blazer-sitting-on-a-sofa-8433607/ | Pexels License |
| 11628009 | `public/images/catalog/px-11628009.jpg` | Atelier Blazer Dress | biznes | curvy-xl | https://www.pexels.com/photo/a-woman-in-black-blazer-sitting-on-the-chair-11628009/ | Pexels License |
| 11628018 | `public/images/catalog/px-11628018.jpg` | Power Noir Blazer Dress | biznes | curvy-xl | https://www.pexels.com/photo/woman-wearing-a-black-blazer-and-stockings-11628018/ | Pexels License |
| 19663777 | `public/images/catalog/px-19663777.jpg` | Noir Studio Tailoring | biznes | curvy-xl | https://www.pexels.com/photo/woman-in-black-blazer-posing-on-white-background-19663777/ | Pexels License |
| 38581711 | `public/images/catalog/px-38581711.jpg` | Executive Full Black Suit | biznes | curvy-xl | https://www.pexels.com/photo/stylish-businesswoman-in-classic-black-suit-38581711/ | Pexels License |
| 7240260 | `public/images/catalog/px-7240260.jpg` | Monochrome Boardroom | biznes | curvy-xl | https://www.pexels.com/photo/woman-wearing-white-fur-blazer-while-posing-7240260/ | Pexels License |
| 34909504 | `public/images/catalog/px-34909504.jpg` | Graphite Double-Breasted | biznes | curvy-xl | https://www.pexels.com/photo/confident-businesswoman-in-stylish-suit-34909504/ | Pexels License |
| 26425575 | `public/images/catalog/px-26425575.jpg` | Ivory Double-Breasted | biznes | petite | https://www.pexels.com/photo/portrait-of-a-woman-in-a-white-suit-26425575/ | Pexels License |
| 29995646 | `public/images/catalog/px-29995646.jpg` | Navy Boardroom Classic | biznes | petite | https://www.pexels.com/photo/professional-portrait-of-a-businesswoman-29995646/ | Pexels License |
| 29995729 | `public/images/catalog/px-29995729.jpg` | Crisp White & Pencil | biznes | petite | https://www.pexels.com/photo/professional-woman-in-business-attire-portrait-29995729/ | Pexels License |
| 31085357 | `public/images/catalog/px-31085357.jpg` | Heritage Plaid Tailored | biznes | petite | https://www.pexels.com/photo/elegant-portrait-of-woman-in-plaid-blazer-31085357/ | Pexels License |
| 17943555 | `public/images/catalog/px-17943555.jpg` | Noir Minimalist Blazer | biznes | petite | https://www.pexels.com/photo/portrait-of-a-smiling-businesswoman-17943555/ | Pexels License |
| 23531830 | `public/images/catalog/px-23531830.jpg` | Camel Studio Blazer | biznes | petite | https://www.pexels.com/photo/portrait-of-woman-wearing-beige-blazer-23531830/ | Pexels License |
| 33717108 | `public/images/catalog/px-33717108.jpg` | Charcoal Editorial Blazer | biznes | petite | https://www.pexels.com/photo/stylish-portrait-of-young-woman-in-blazer-33717108/ | Pexels License |
| 36363695 | `public/images/catalog/px-36363695.jpg` | Boardroom Noir & Mint | biznes | petite | https://www.pexels.com/photo/professional-businesswoman-portrait-in-studio-36363695/ | Pexels License |
| 19740326 | `public/images/catalog/px-19740326.jpg` | City Graphite Jacket | biznes | petite | https://www.pexels.com/photo/portrait-of-woman-in-gray-suit-19740326/ | Pexels License |
| 4355400 | `public/images/catalog/px-4355400.jpg` | Architectural Black Suit | biznes | regular | https://www.pexels.com/photo/woman-in-black-suit-4355400/ | Pexels License |
| 9377941 | `public/images/catalog/px-9377941.jpg` | Sand Executive Suit | biznes | regular | https://www.pexels.com/photo/woman-in-beige-blazer-and-white-top-9377941/ | Pexels License |
| 30468652 | `public/images/catalog/px-30468652.jpg` | Ivory & Pinstripe Blazer | biznes | regular | https://www.pexels.com/photo/professional-portrait-of-woman-in-white-blazer-30468652/ | Pexels License |
| 34148364 | `public/images/catalog/px-34148364.jpg` | All-White Studio Suit | biznes | regular | https://www.pexels.com/photo/professional-businesswoman-in-white-suit-with-vintage-lighting-34148364/ | Pexels License |
| 38139798 | `public/images/catalog/px-38139798.jpg` | Cream Turtleneck Executive | biznes | regular | https://www.pexels.com/photo/elegant-businesswoman-in-white-suit-portrait-38139798/ | Pexels License |
| 19387557 | `public/images/catalog/px-19387557.jpg` | Three-Piece Gray Atelier | biznes | regular | https://www.pexels.com/photo/woman-wearing-grey-suit-19387557/ | Pexels License |
| 40184470 | `public/images/catalog/px-40184470.jpg` | Editorial Gray & Ribbon | biznes | regular | https://www.pexels.com/photo/professional-woman-in-gray-suit-looking-up-40184470/ | Pexels License |
| 37276971 | `public/images/catalog/px-37276971.jpg` | Monochrome Charcoal Suit | biznes | regular | https://www.pexels.com/photo/professional-woman-in-black-suit-indoors-37276971/ | Pexels License |
| 34909563 | `public/images/catalog/px-34909563.jpg` | Urban Graphite Tailored | biznes | regular | https://www.pexels.com/photo/stylish-woman-in-modern-business-attire-outdoors-34909563/ | Pexels License |
| 7202897 | `public/images/catalog/px-7202897.jpg` | Rose & Graphite Executive | biznes | regular | https://www.pexels.com/photo/women-confidently-wearing-business-suit-7202897/ | Pexels License |
| 34939514 | `public/images/catalog/px-34939514.jpg` | Pear-Shape Pencil Capsule | obrona-delegacja | curvy-xl | https://www.pexels.com/photo/confident-plus-size-woman-in-modern-outfit-outdoors-34939514/ | Pexels License |
| 20988859 | `public/images/catalog/px-20988859.jpg` | Berry Coat & Skirt Set | obrona-delegacja | curvy-xl | https://www.pexels.com/photo/woman-in-pink-coat-skirt-and-high-heels-20988859/ | Pexels License |
| 11628031 | `public/images/catalog/px-11628031.jpg` | Noir Belted Smart Dress | obrona-delegacja | curvy-xl | https://www.pexels.com/photo/woman-in-black-blazer-and-black-stockings-11628031/ | Pexels License |
| 10299480 | `public/images/catalog/px-10299480.jpg` | Ivory Trench & Camel Knit | obrona-delegacja | curvy-xl | https://www.pexels.com/photo/woman-in-brown-turtleneck-dress-and-white-trench-coat-10299480/ | Pexels License |
| 30343462 | `public/images/catalog/px-30343462.jpg` | Beige Trench Capsule | obrona-delegacja | curvy-xl | https://www.pexels.com/photo/elegant-woman-in-beige-trench-coat-posing-30343462/ | Pexels License |
| 40440707 | `public/images/catalog/px-40440707.jpg` | Espresso Wool Coat Set | obrona-delegacja | curvy-xl | https://www.pexels.com/photo/woman-in-vintage-coat-on-urban-street-40440707/ | Pexels License |
| 34667512 | `public/images/catalog/px-34667512.jpg` | Parisian Trench & Noir | obrona-delegacja | curvy-xl | https://www.pexels.com/photo/stylish-woman-in-trench-coat-walking-on-urban-street-34667512/ | Pexels License |
| 6203797 | `public/images/catalog/px-6203797.jpg` | Ivory & Camel Minimal | obrona-delegacja | petite | https://www.pexels.com/photo/fashion-person-people-woman-6203797/ | Pexels License |
| 4120181 | `public/images/catalog/px-4120181.jpg` | Crisp Blouse & Plaid | obrona-delegacja | petite | https://www.pexels.com/photo/a-woman-wearing-white-blouse-and-plaid-skirt-4120181/ | Pexels License |
| 4456710 | `public/images/catalog/px-4456710.jpg` | Minimalist Studio Trench | obrona-delegacja | petite | https://www.pexels.com/photo/woman-wearing-a-trench-coat-4456710/ | Pexels License |
| 4690501 | `public/images/catalog/px-4690501.jpg` | Pleated White Midi Set | obrona-delegacja | petite | https://www.pexels.com/photo/model-in-a-pleated-white-midi-skirt-and-a-blouse-with-a-navy-blue-print-4690501/ | Pexels License |
| 5778676 | `public/images/catalog/px-5778676.jpg` | Gray Tweed & Slim Pants | obrona-delegacja | petite | https://www.pexels.com/photo/professional-woman-in-gray-blazer-top-and-black-pants-5778676/ | Pexels License |
| 6497960 | `public/images/catalog/px-6497960.jpg` | Emerald Knit & Pleats | obrona-delegacja | petite | https://www.pexels.com/photo/woman-wearing-green-turtleneck-6497960/ | Pexels License |
| 13832949 | `public/images/catalog/px-13832949.jpg` | Parisian Trench & Beret | obrona-delegacja | petite | https://www.pexels.com/photo/attractive-young-woman-in-a-red-beret-and-a-trench-coat-13832949/ | Pexels License |
| 19315972 | `public/images/catalog/px-19315972.jpg` | Monochrome Knit & Midi | obrona-delegacja | petite | https://www.pexels.com/photo/young-woman-in-a-white-turtleneck-and-black-skirt-leaning-against-the-wall-19315972/ | Pexels License |
| 31085360 | `public/images/catalog/px-31085360.jpg` | Editorial Plaid Jacket | obrona-delegacja | petite | https://www.pexels.com/photo/stylish-woman-in-plaid-blazer-for-fashion-portrait-31085360/ | Pexels License |
| 1134246 | `public/images/catalog/px-1134246.jpg` | Classic Sand Trench | obrona-delegacja | regular | https://www.pexels.com/photo/woman-wearing-beige-trench-coat-1134246/ | Pexels License |
| 1181560 | `public/images/catalog/px-1181560.jpg` | Smart Office Gray Set | obrona-delegacja | regular | https://www.pexels.com/photo/woman-wearing-gray-blazer-and-black-pants-sitting-on-gray-surface-1181560/ | Pexels License |
| 7760024 | `public/images/catalog/px-7760024.jpg` | Minimalist Stone Trench | obrona-delegacja | regular | https://www.pexels.com/photo/7760024 | Pexels License |
| 9968540 | `public/images/catalog/px-9968540.jpg` | Fluid Trench & Warm Midi | obrona-delegacja | regular | https://www.pexels.com/photo/stylish-woman-wearing-a-beige-trench-coat-9968540/ | Pexels License |
| 10119342 | `public/images/catalog/px-10119342.jpg` | Monochrome Trench Dress | obrona-delegacja | regular | https://www.pexels.com/photo/woman-wearing-dress-and-coat-10119342/ | Pexels License |
| 12002802 | `public/images/catalog/px-12002802.jpg` | Camel Coat & Black Knit | obrona-delegacja | regular | https://www.pexels.com/photo/person-in-brown-trench-coat-wearing-black-turtleneck-top-12002802/ | Pexels License |
| 12454040 | `public/images/catalog/px-12454040.jpg` | Ivory Shirt & Terracotta | obrona-delegacja | regular | https://www.pexels.com/photo/woman-in-skirt-and-blouse-12454040/ | Pexels License |
| 13149230 | `public/images/catalog/px-13149230.jpg` | Houndstooth Smart Blazer | obrona-delegacja | regular | https://www.pexels.com/photo/a-grayscale-photo-of-woman-in-plaid-blazer-13149230/ | Pexels License |
| 18879772 | `public/images/catalog/px-18879772.jpg` | Forest Knit & Black Skirt | obrona-delegacja | regular | https://www.pexels.com/photo/brunette-woman-posing-in-green-turtleneck-sweater-and-black-skirt-18879772/ | Pexels License |
| 19322187 | `public/images/catalog/px-19322187.jpg` | Evening-to-Day Coat Set | obrona-delegacja | regular | https://www.pexels.com/photo/model-in-dress-and-blazer-19322187/ | Pexels License |
| 32355474 | `public/images/catalog/px-32355474.jpg` | Aqua Relaxed Travel Suit | obrona-delegacja | regular | https://www.pexels.com/photo/young-woman-in-blue-suit-posing-outdoors-32355474/ | Pexels License |
| 33401552 | `public/images/catalog/px-33401552.jpg` | Oversized Slate Jacket | obrona-delegacja | regular | https://www.pexels.com/photo/stylish-woman-in-oversized-plaid-coat-portrait-33401552/ | Pexels License |

---

## 3. Ostrzeżenie dotyczące zdjęć ze slajdów roboczych PDF

> **UWAGA — NIE UŻYTO W PROTOTYPIE:**  
> Zewnętrzne zdjęcia obecne wcześniej w roboczych prezentacjach PDF (m.in. `shein.com`, `metallbude.com`, `realmenrealstyle.com`, `gantner.com`, `stockcake.com`, `netboxcenter.com`) **nie zostały użyte** w prototypie z powodu braku zweryfikowanej otwartej licencji.
