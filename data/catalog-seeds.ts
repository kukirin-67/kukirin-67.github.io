// Verified 56-capsule pure studio catalog (14 strictly disjoint full-body studio looks per occasion)
import type { BodyShapeId, ModelProfile, MoodId, OccasionId } from "@/data/capsules";

export interface CapsuleSeed {
  id: string;
  name: string;
  occasion: OccasionId;
  modelProfile: ModelProfile;
  image: string;
  bestBodyShapes: BodyShapeId[];
  moods: MoodId[];
  price4Days: number;
  retailReference: number;
  colorLabel: string;
  mainItem: string;
  arBagType: "blush" | "noir";
  tagline: string;
}

export const CAPSULE_SEEDS: CapsuleSeed[] = [
  {
    "id": "rose-velvet-prom",
    "name": "Rose Satin Atelier",
    "occasion": "studniowka",
    "modelProfile": "regular",
    "image": "/images/capsules/rose-velvet-prom.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "gruszka",
      "petite"
    ],
    "moods": [
      "wieczorowy-blask",
      "nowoczesna-elegancja"
    ],
    "price4Days": 179,
    "retailReference": 1290,
    "colorLabel": "Pudrowy róż",
    "mainItem": "Satynowa suknia maxi w kolorze pudrowego różu z gorsetową górą i rozcięciem",
    "arBagType": "blush",
    "tagline": "Gorsetowy stan i lejąca satyna — sygnaturowa kreacja studniówkowa DRESSBOX"
  },
  {
    "id": "blush-tulle-dream",
    "name": "Blush Tulle Ballet",
    "occasion": "studniowka",
    "modelProfile": "regular",
    "image": "/images/capsules/blush-tulle-dream.jpg",
    "bestBodyShapes": [
      "gruszka",
      "prostokat",
      "klepsydra"
    ],
    "moods": [
      "wieczorowy-blask",
      "nowoczesna-elegancja"
    ],
    "price4Days": 185,
    "retailReference": 1340,
    "colorLabel": "Jasny róż tiulowy",
    "mainItem": "Warstwowa jasnoróżowa suknia tiulowa maxi z subtelnym paskiem w talii",
    "arBagType": "blush",
    "tagline": "Lekka tiulowa suknia o miękkim ruchu — klasyka studniówkowego wieczoru"
  },
  {
    "id": "st-prom-xl-burgundy",
    "name": "Bordeaux Velvet Wrap",
    "occasion": "studniowka",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-prom-xl-burgundy.jpg",
    "bestBodyShapes": [
      "gruszka",
      "klepsydra",
      "jablko"
    ],
    "moods": [
      "wieczorowy-blask",
      "nowoczesna-elegancja"
    ],
    "price4Days": 169,
    "retailReference": 1090,
    "colorLabel": "Głębokie bordo",
    "mainItem": "Długa welurowa suknia kopertowa w kolorze bordo z długim rękawem",
    "arBagType": "noir",
    "tagline": "Aksamitny kopertowy dekolt i miękkie marszczenie w talii dla sylwetki L–XL"
  },
  {
    "id": "st-prom-xl-dustyrose",
    "name": "Rose Satin Carmen",
    "occasion": "studniowka",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-prom-xl-dustyrose.jpg",
    "bestBodyShapes": [
      "gruszka",
      "klepsydra"
    ],
    "moods": [
      "wieczorowy-blask",
      "nowoczesna-elegancja"
    ],
    "price4Days": 175,
    "retailReference": 1150,
    "colorLabel": "Pudrowy róż",
    "mainItem": "Satynowa suknia studniówkowa midi-maxi z dekoltem carmen i rozkloszowanym dołem",
    "arBagType": "blush",
    "tagline": "Odkryte ramiona równoważą linię bioder i pięknie podkreślają wcięcie w talii"
  },
  {
    "id": "st-prom-xl-emerald",
    "name": "Emerald Silk Drape",
    "occasion": "studniowka",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-prom-xl-emerald.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "gruszka",
      "jablko"
    ],
    "moods": [
      "wieczorowy-blask",
      "pewna-siebie"
    ],
    "price4Days": 179,
    "retailReference": 1190,
    "colorLabel": "Szmaragdowa zieleń",
    "mainItem": "Jedwabna szmaragdowa suknia maxi z drapowaną talią i dekoltem łódką",
    "arBagType": "noir",
    "tagline": "Szlachetny szmaragd i lejący jedwab wysmuklający całą linię sylwetki"
  },
  {
    "id": "st-prom-xl-navy",
    "name": "Midnight Chiffon Prom",
    "occasion": "studniowka",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-prom-xl-navy.jpg",
    "bestBodyShapes": [
      "jablko",
      "gruszka",
      "klepsydra"
    ],
    "moods": [
      "wieczorowy-blask",
      "nowoczesna-elegancja"
    ],
    "price4Days": 165,
    "retailReference": 1040,
    "colorLabel": "Głęboki granat",
    "mainItem": "Granatowa suknia szyfonowa maxi ze zwiewnym rękawem motylkowym",
    "arBagType": "noir",
    "tagline": "Lekki szyfon i dekolt V gwarantują komfort w tańcu przez całą studniówkę"
  },
  {
    "id": "st-prom-xl-blushchiffon",
    "name": "Blush Empire Chiffon",
    "occasion": "studniowka",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-prom-xl-blushchiffon.jpg",
    "bestBodyShapes": [
      "jablko",
      "gruszka",
      "klepsydra"
    ],
    "moods": [
      "wieczorowy-blask",
      "nowoczesna-elegancja"
    ],
    "price4Days": 169,
    "retailReference": 1080,
    "colorLabel": "Jasny róż pudrowy",
    "mainItem": "Jasnoróżowa suknia szyfonowa z podwyższoną talią i rękawkiem motylkowym",
    "arBagType": "blush",
    "tagline": "Zwiewny pudrowy szyfon o kroju empire — delikatny i niezwykle kobiecy"
  },
  {
    "id": "st-prom-xl-sapphire",
    "name": "Sapphire Satin Wrap",
    "occasion": "studniowka",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-prom-xl-sapphire.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "gruszka",
      "prostokat"
    ],
    "moods": [
      "wieczorowy-blask",
      "pewna-siebie"
    ],
    "price4Days": 179,
    "retailReference": 1190,
    "colorLabel": "Szafirowy granat",
    "mainItem": "Szafirowa satynowa suknia maxi z kopertowym dekoltem i zakładką",
    "arBagType": "noir",
    "tagline": "Głęboki szafir i modelujące zakładki podkreślające talię"
  },
  {
    "id": "st-prom-xl-noirtulle",
    "name": "Noir Sweetheart Tulle",
    "occasion": "studniowka",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-prom-xl-noirtulle.jpg",
    "bestBodyShapes": [
      "gruszka",
      "klepsydra",
      "prostokat"
    ],
    "moods": [
      "wieczorowy-blask",
      "minimalizm"
    ],
    "price4Days": 175,
    "retailReference": 1140,
    "colorLabel": "Klasyczna czerń",
    "mainItem": "Czarna suknia tiulowa w linii A z gorsetowym dekoltem w serce",
    "arBagType": "noir",
    "tagline": "Ponadczasowa czarna suknia balowa o perfekcyjnych proporcjach A-line"
  },
  {
    "id": "st-prom-xl-champagne",
    "name": "Champagne Rose Shimmer",
    "occasion": "studniowka",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-prom-xl-champagne.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "gruszka",
      "jablko"
    ],
    "moods": [
      "wieczorowy-blask",
      "nowoczesna-elegancja"
    ],
    "price4Days": 185,
    "retailReference": 1240,
    "colorLabel": "Szampański róż",
    "mainItem": "Plisowana suknia tiulowa z subtelnym połyskiem w odcieniu różowego szampana",
    "arBagType": "blush",
    "tagline": "Świetlisty plisowany tiul, który pięknie pracuje w ruchu na parkiecie"
  },
  {
    "id": "st-prom-pet-powderpink",
    "name": "Petite Powder Chiffon",
    "occasion": "studniowka",
    "modelProfile": "petite",
    "image": "/images/catalog/st-prom-pet-powderpink.jpg",
    "bestBodyShapes": [
      "petite",
      "klepsydra",
      "prostokat"
    ],
    "moods": [
      "wieczorowy-blask",
      "minimalizm"
    ],
    "price4Days": 159,
    "retailReference": 960,
    "colorLabel": "Pudrowy róż",
    "mainItem": "Zwiewna pudroworóżowa suknia szyfonowa midi-maxi na cienkich ramiączkach (krój Petite)",
    "arBagType": "blush",
    "tagline": "Długość skrojona pod niższy wzrost — bez skracania i przytłoczenia sylwetki"
  },
  {
    "id": "st-prom-pet-ivorycorset",
    "name": "Petite Pearl Corset",
    "occasion": "studniowka",
    "modelProfile": "petite",
    "image": "/images/catalog/st-prom-pet-ivorycorset.jpg",
    "bestBodyShapes": [
      "petite",
      "klepsydra",
      "gruszka"
    ],
    "moods": [
      "wieczorowy-blask",
      "nowoczesna-elegancja"
    ],
    "price4Days": 169,
    "retailReference": 1090,
    "colorLabel": "Perłowa kość słoniowa",
    "mainItem": "Perłowa satynowa suknia gorsetowa z rozkloszowaną spódnicą (krój Petite)",
    "arBagType": "blush",
    "tagline": "Wyraźna gorsetowa talia optycznie wydłuża nogi i dodaje lekkości"
  },
  {
    "id": "st-prom-pet-lilactulle",
    "name": "Petite Lilac Tulle",
    "occasion": "studniowka",
    "modelProfile": "petite",
    "image": "/images/catalog/st-prom-pet-lilactulle.jpg",
    "bestBodyShapes": [
      "petite",
      "prostokat",
      "klepsydra"
    ],
    "moods": [
      "wieczorowy-blask",
      "nowoczesna-elegancja"
    ],
    "price4Days": 165,
    "retailReference": 1020,
    "colorLabel": "Pastelowy lila",
    "mainItem": "Liliowa tiulowa suknia bez ramiączek z dopasowanym stanem (krój Petite)",
    "arBagType": "blush",
    "tagline": "Romantyczny tiul w proporcjach Petite z subtelnym satynowym paskiem"
  },
  {
    "id": "st-prom-pet-noirvelvet",
    "name": "Petite Noir Velvet",
    "occasion": "studniowka",
    "modelProfile": "petite",
    "image": "/images/catalog/st-prom-pet-noirvelvet.jpg",
    "bestBodyShapes": [
      "petite",
      "gruszka",
      "klepsydra"
    ],
    "moods": [
      "minimalizm",
      "wieczorowy-blask"
    ],
    "price4Days": 165,
    "retailReference": 1050,
    "colorLabel": "Głęboka czerń",
    "mainItem": "Czarna welurowa suknia balowa z kwadratowym dekoltem (krój Petite)",
    "arBagType": "noir",
    "tagline": "Minimalistyczna czerń i kwadratowy dekolt w architektonicznym stylu"
  },
  {
    "id": "noir-editorial-gown",
    "name": "Noir One-Shoulder Gala",
    "occasion": "wesele-gala",
    "modelProfile": "regular",
    "image": "/images/capsules/noir-editorial-gown.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "prostokat",
      "gruszka"
    ],
    "moods": [
      "wieczorowy-blask",
      "minimalizm"
    ],
    "price4Days": 189,
    "retailReference": 1450,
    "colorLabel": "Głęboka czerń",
    "mainItem": "Jedwabna czarna suknia wieczorowa na jedno ramię o linii kolumnowej",
    "arBagType": "noir",
    "tagline": "Posągowa czarna satyna na galę, premierę i wieczorny bankiet"
  },
  {
    "id": "silver-mist-midi",
    "name": "Silver Mist Wrap Midi",
    "occasion": "wesele-gala",
    "modelProfile": "regular",
    "image": "/images/capsules/silver-mist-midi.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "gruszka",
      "jablko"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "minimalizm"
    ],
    "price4Days": 165,
    "retailReference": 1080,
    "colorLabel": "Srebrzysta mgła",
    "mainItem": "Srebrzysta jedwabna sukienka kopertowa midi z wiązaniem w talii",
    "arBagType": "blush",
    "tagline": "Chłodny jedwab i kopertowy krój stworzony na wesela i przyjęcia koktajlowe"
  },
  {
    "id": "st-gala-xl-champagne",
    "name": "Champagne Silk Gala",
    "occasion": "wesele-gala",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-gala-xl-champagne.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "gruszka",
      "jablko"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "wieczorowy-blask"
    ],
    "price4Days": 185,
    "retailReference": 1290,
    "colorLabel": "Szampańskie złoto",
    "mainItem": "Szampańska jedwabna suknia maxi z drapowanym dekoltem V",
    "arBagType": "blush",
    "tagline": "Luksusowy lejący jedwab z ukośnym drapowaniem rzeźbiącym talię"
  },
  {
    "id": "st-gala-xl-noirvelvet",
    "name": "Noir Asymmetric Gala",
    "occasion": "wesele-gala",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-gala-xl-noirvelvet.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "gruszka",
      "prostokat"
    ],
    "moods": [
      "wieczorowy-blask",
      "pewna-siebie"
    ],
    "price4Days": 189,
    "retailReference": 1350,
    "colorLabel": "Czarny aksamit",
    "mainItem": "Czarna aksamitna suknia kolumnowa z asymetrycznym dekoltem na ramiona",
    "arBagType": "noir",
    "tagline": "Wieczorowy aksamit o rzeźbiarskiej linii dekoltu w klimacie black-tie"
  },
  {
    "id": "st-gala-xl-sagecape",
    "name": "Sage Chiffon Cape",
    "occasion": "wesele-gala",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-gala-xl-sagecape.jpg",
    "bestBodyShapes": [
      "jablko",
      "gruszka",
      "klepsydra"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "minimalizm"
    ],
    "price4Days": 165,
    "retailReference": 990,
    "colorLabel": "Szałwiowa zieleń",
    "mainItem": "Szałwiowa sukienka szyfonowa midi-maxi ze zwiewnymi rękawami pelerynowymi",
    "arBagType": "blush",
    "tagline": "Idealna na wesele — lekka pelerynka subtelnie otula ramiona"
  },
  {
    "id": "st-gala-xl-plumwrap",
    "name": "Plum Satin Wrap Gala",
    "occasion": "wesele-gala",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-gala-xl-plumwrap.jpg",
    "bestBodyShapes": [
      "gruszka",
      "klepsydra",
      "jablko"
    ],
    "moods": [
      "wieczorowy-blask",
      "nowoczesna-elegancja"
    ],
    "price4Days": 175,
    "retailReference": 1150,
    "colorLabel": "Głęboka śliwka",
    "mainItem": "Śliwkowa satynowa suknia kopertowa maxi z wiązaniem w talii",
    "arBagType": "noir",
    "tagline": "Szlachetny odcień śliwki i regulowane wiązanie kopertowe"
  },
  {
    "id": "st-gala-pet-champagneslip",
    "name": "Petite Champagne Slip",
    "occasion": "wesele-gala",
    "modelProfile": "petite",
    "image": "/images/catalog/st-gala-pet-champagneslip.jpg",
    "bestBodyShapes": [
      "petite",
      "prostokat",
      "klepsydra"
    ],
    "moods": [
      "minimalizm",
      "wieczorowy-blask"
    ],
    "price4Days": 159,
    "retailReference": 980,
    "colorLabel": "Perłowy szampan",
    "mainItem": "Satynowa sukienka bieliźniana midi z lejącym dekoltem (krój Petite)",
    "arBagType": "blush",
    "tagline": "Czysty minimalizm jedwabnej satyny dopasowany długością pod niższy wzrost"
  },
  {
    "id": "st-gala-pet-blushdrape",
    "name": "Petite Blush Asymmetric",
    "occasion": "wesele-gala",
    "modelProfile": "petite",
    "image": "/images/catalog/st-gala-pet-blushdrape.jpg",
    "bestBodyShapes": [
      "petite",
      "klepsydra",
      "gruszka"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "minimalizm"
    ],
    "price4Days": 155,
    "retailReference": 940,
    "colorLabel": "Brudny róż",
    "mainItem": "Asymetryczna drapowana sukienka koktajlowa z krepy (krój Petite)",
    "arBagType": "blush",
    "tagline": "Ukośny dół i marszczenie w talii optycznie wydłużają sylwetkę Petite"
  },
  {
    "id": "st-gala-pet-emeraldhalter",
    "name": "Petite Emerald Plissé",
    "occasion": "wesele-gala",
    "modelProfile": "petite",
    "image": "/images/catalog/st-gala-pet-emeraldhalter.jpg",
    "bestBodyShapes": [
      "petite",
      "prostokat",
      "klepsydra"
    ],
    "moods": [
      "wieczorowy-blask",
      "nowoczesna-elegancja"
    ],
    "price4Days": 165,
    "retailReference": 1040,
    "colorLabel": "Szmaragdowy",
    "mainItem": "Plisowana szmaragdowa sukienka z wiązanym dekoltem halter (krój Petite)",
    "arBagType": "noir",
    "tagline": "Pionowe plisy wydłużają linię ciała i spektakularnie układają się w ruchu"
  },
  {
    "id": "st-gala-pet-silverlace",
    "name": "Petite Mist Lace Midi",
    "occasion": "wesele-gala",
    "modelProfile": "petite",
    "image": "/images/catalog/st-gala-pet-silverlace.jpg",
    "bestBodyShapes": [
      "petite",
      "gruszka",
      "klepsydra"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "minimalizm"
    ],
    "price4Days": 169,
    "retailReference": 1090,
    "colorLabel": "Srebrzysty błękit",
    "mainItem": "Srebrzystobłękitna sukienka weselna z delikatną koronką i rękawem 3/4 (krój Petite)",
    "arBagType": "blush",
    "tagline": "Subtelna koronka w chłodnym odcieniu mgły — elegancja na dzienne przyjęcie"
  },
  {
    "id": "st-gala-reg-ivorysilk",
    "name": "Ivory Bias Silk Gown",
    "occasion": "wesele-gala",
    "modelProfile": "regular",
    "image": "/images/catalog/st-gala-reg-ivorysilk.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "prostokat"
    ],
    "moods": [
      "minimalizm",
      "wieczorowy-blask"
    ],
    "price4Days": 189,
    "retailReference": 1390,
    "colorLabel": "Śmietankowa perła",
    "mainItem": "Długa jedwabna suknia cięta ze skosu z dekoltem wodą",
    "arBagType": "blush",
    "tagline": "Krój ze skosu idealnie opływa sylwetkę w duchu europejskiego minimalizmu"
  },
  {
    "id": "st-gala-reg-skyblue",
    "name": "Azure Plissé Capelet",
    "occasion": "wesele-gala",
    "modelProfile": "regular",
    "image": "/images/catalog/st-gala-reg-skyblue.jpg",
    "bestBodyShapes": [
      "gruszka",
      "prostokat",
      "jablko"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "minimalizm"
    ],
    "price4Days": 175,
    "retailReference": 1150,
    "colorLabel": "Pudrowy błękit",
    "mainItem": "Plisowana błękitna suknia szyfonowa maxi z pelerynką na ramionach",
    "arBagType": "blush",
    "tagline": "Lekka pelerynka i drobne plisy — nowoczesna klasyka weselna"
  },
  {
    "id": "st-gala-reg-olivesatin",
    "name": "Olive Atelier Satin",
    "occasion": "wesele-gala",
    "modelProfile": "regular",
    "image": "/images/catalog/st-gala-reg-olivesatin.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "gruszka",
      "jablko"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "pewna-siebie"
    ],
    "price4Days": 179,
    "retailReference": 1220,
    "colorLabel": "Głęboka oliwka",
    "mainItem": "Oliwkowa satynowa suknia kopertowa z długim rękawem i rozcięciem",
    "arBagType": "noir",
    "tagline": "Nieoczywisty oliwkowy jedwab na wieczorny bankiet lub jesienną galę"
  },
  {
    "id": "st-gala-reg-mauvecolumn",
    "name": "Mauve Architectural Midi",
    "occasion": "wesele-gala",
    "modelProfile": "regular",
    "image": "/images/catalog/st-gala-reg-mauvecolumn.jpg",
    "bestBodyShapes": [
      "prostokat",
      "klepsydra",
      "petite"
    ],
    "moods": [
      "minimalizm",
      "nowoczesna-elegancja"
    ],
    "price4Days": 165,
    "retailReference": 1060,
    "colorLabel": "Zgaszony róż mauve",
    "mainItem": "Architektoniczna sukienka kolumnowa z krepy z kwadratowym dekoltem",
    "arBagType": "blush",
    "tagline": "Czysta forma bez zbędnych ozdób — kwintesencja nowoczesnego szyku"
  },
  {
    "id": "ivory-tailored-set",
    "name": "Pearl Tailored Suit",
    "occasion": "biznes",
    "modelProfile": "regular",
    "image": "/images/capsules/ivory-tailored-set.jpg",
    "bestBodyShapes": [
      "prostokat",
      "klepsydra",
      "petite"
    ],
    "moods": [
      "minimalizm",
      "pewna-siebie"
    ],
    "price4Days": 169,
    "retailReference": 1240,
    "colorLabel": "Jasny popiel",
    "mainItem": "Krótki popielaty żakiet z wełny i szerokie spodnie garniturowe z zakładkami",
    "arBagType": "noir",
    "tagline": "Architektoniczny garnitur z krótką marynarką — nowoczesna elegancja biznesowa"
  },
  {
    "id": "power-graphite-suit",
    "name": "Graphite Power Suit",
    "occasion": "biznes",
    "modelProfile": "regular",
    "image": "/images/capsules/power-graphite-suit.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "prostokat",
      "jablko"
    ],
    "moods": [
      "pewna-siebie",
      "minimalizm"
    ],
    "price4Days": 169,
    "retailReference": 1280,
    "colorLabel": "Ciemny grafit",
    "mainItem": "Grafitowy garnitur z wełny czesankowej i jedwabny top w kolorze kości słoniowej",
    "arBagType": "noir",
    "tagline": "Nienaganny krój na spotkania zarządu, prezentacje i rozmowy rekrutacyjne"
  },
  {
    "id": "st-biz-xl-charcoal",
    "name": "Executive Charcoal Suit",
    "occasion": "biznes",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-biz-xl-charcoal.jpg",
    "bestBodyShapes": [
      "gruszka",
      "klepsydra",
      "jablko"
    ],
    "moods": [
      "pewna-siebie",
      "nowoczesna-elegancja"
    ],
    "price4Days": 169,
    "retailReference": 1190,
    "colorLabel": "Grafitowa wełna",
    "mainItem": "Dwurzędowy grafitowy garnitur z wełny i jedwabny top ecru",
    "arBagType": "noir",
    "tagline": "Mistrzowsko skrojony garnitur dla rozmiaru L–XL — autorytet i wygoda"
  },
  {
    "id": "st-biz-xl-navy",
    "name": "Boardroom Navy Tailoring",
    "occasion": "biznes",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-biz-xl-navy.jpg",
    "bestBodyShapes": [
      "jablko",
      "prostokat",
      "klepsydra"
    ],
    "moods": [
      "pewna-siebie",
      "minimalizm"
    ],
    "price4Days": 165,
    "retailReference": 1140,
    "colorLabel": "Ciemny granat",
    "mainItem": "Granatowy jednorzędowy garnitur z prostymi spodniami w kant",
    "arBagType": "noir",
    "tagline": "Czysta linia granatowej wełny na negocjacje i spotkania zarządu"
  },
  {
    "id": "st-biz-xl-taupe",
    "name": "Taupe Belted Plissé Set",
    "occasion": "biznes",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-biz-xl-taupe.jpg",
    "bestBodyShapes": [
      "gruszka",
      "klepsydra",
      "jablko"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "minimalizm"
    ],
    "price4Days": 159,
    "retailReference": 1080,
    "colorLabel": "Ciepły taupe",
    "mainItem": "Taliowana marynarka z paskiem i plisowana spódnica midi w tonacji taupe",
    "arBagType": "noir",
    "tagline": "Monochromatyczny zestaw wysmuklający sylwetkę i podkreślający talię"
  },
  {
    "id": "st-biz-xl-noirsheath",
    "name": "Noir Executive Duo",
    "occasion": "biznes",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-biz-xl-noirsheath.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "gruszka",
      "jablko"
    ],
    "moods": [
      "pewna-siebie",
      "minimalizm"
    ],
    "price4Days": 155,
    "retailReference": 990,
    "colorLabel": "Matowa czerń",
    "mainItem": "Czarna biznesowa sukienka ołówkowa z dopasowanym krótkim żakietem",
    "arBagType": "noir",
    "tagline": "Klasyczny duet konferencyjny o perfekcyjnym, wygodnym kroju"
  },
  {
    "id": "st-biz-pet-ashcropped",
    "name": "Petite Ash Cropped Suit",
    "occasion": "biznes",
    "modelProfile": "petite",
    "image": "/images/catalog/st-biz-pet-ashcropped.jpg",
    "bestBodyShapes": [
      "petite",
      "prostokat",
      "klepsydra"
    ],
    "moods": [
      "minimalizm",
      "pewna-siebie"
    ],
    "price4Days": 159,
    "retailReference": 1090,
    "colorLabel": "Popielaty szary",
    "mainItem": "Krótka popielata marynarka i spodnie 7/8 z wysokim stanem (krój Petite)",
    "arBagType": "noir",
    "tagline": "Skrócona linia żakietu i wysoki stan idealnie wydłużają proporcje Petite"
  },
  {
    "id": "st-biz-pet-noirsuit",
    "name": "Petite Noir Power Suit",
    "occasion": "biznes",
    "modelProfile": "petite",
    "image": "/images/catalog/st-biz-pet-noirsuit.jpg",
    "bestBodyShapes": [
      "petite",
      "klepsydra",
      "prostokat"
    ],
    "moods": [
      "pewna-siebie",
      "minimalizm"
    ],
    "price4Days": 165,
    "retailReference": 1150,
    "colorLabel": "Głęboka czerń",
    "mainItem": "Czarny dopasowany garnitur z białą koszulą (krój Petite)",
    "arBagType": "noir",
    "tagline": "Nienaganna długość rękawów i nogawek bez konieczności poprawek krawieckich"
  },
  {
    "id": "st-biz-pet-navyskirt",
    "name": "Petite Navy Belted Set",
    "occasion": "biznes",
    "modelProfile": "petite",
    "image": "/images/catalog/st-biz-pet-navyskirt.jpg",
    "bestBodyShapes": [
      "petite",
      "klepsydra",
      "gruszka"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "pewna-siebie"
    ],
    "price4Days": 155,
    "retailReference": 1020,
    "colorLabel": "Granatowy",
    "mainItem": "Granatowy żakiet wiązany w talii ze spódnicą ołówkową (krój Petite)",
    "arBagType": "noir",
    "tagline": "Kobiecy komplet biznesowy z wyrazistym podkreśleniem talii"
  },
  {
    "id": "st-biz-pet-sandvest",
    "name": "Petite Sand Tailored Vest",
    "occasion": "biznes",
    "modelProfile": "petite",
    "image": "/images/catalog/st-biz-pet-sandvest.jpg",
    "bestBodyShapes": [
      "petite",
      "prostokat",
      "klepsydra"
    ],
    "moods": [
      "minimalizm",
      "nowoczesna-elegancja"
    ],
    "price4Days": 149,
    "retailReference": 940,
    "colorLabel": "Piaskowy beż",
    "mainItem": "Taliowana kamizelka garniturowa i spodnie z zakładkami w kolorze piaskowym (krój Petite)",
    "arBagType": "blush",
    "tagline": "Nowoczesna alternatywa dla marynarki na letnie spotkania i prezentacje"
  },
  {
    "id": "st-biz-reg-chalksuit",
    "name": "Chalk Belted Suit",
    "occasion": "biznes",
    "modelProfile": "regular",
    "image": "/images/catalog/st-biz-reg-chalksuit.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "prostokat"
    ],
    "moods": [
      "pewna-siebie",
      "nowoczesna-elegancja"
    ],
    "price4Days": 175,
    "retailReference": 1240,
    "colorLabel": "Kredowa biel",
    "mainItem": "Dwurzędowy kremowobiały garnitur przepasany wąskim czarnym paskiem",
    "arBagType": "noir",
    "tagline": "Świetlisty garnitur na wystąpienia sceniczne i kluczowe prezentacje"
  },
  {
    "id": "st-biz-reg-camelsuit",
    "name": "Camel Wool Executive",
    "occasion": "biznes",
    "modelProfile": "regular",
    "image": "/images/catalog/st-biz-reg-camelsuit.jpg",
    "bestBodyShapes": [
      "prostokat",
      "klepsydra",
      "gruszka"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "minimalizm"
    ],
    "price4Days": 169,
    "retailReference": 1190,
    "colorLabel": "Karmelowy camel",
    "mainItem": "Karmelowy garnitur z wełny i dopasowany czarny golf",
    "arBagType": "noir",
    "tagline": "Ciepła klasyka w stylu włoskiego krawiectwa na jesienne spotkania"
  },
  {
    "id": "st-biz-reg-pinstripe",
    "name": "Pinstripe Graphite Suit",
    "occasion": "biznes",
    "modelProfile": "regular",
    "image": "/images/catalog/st-biz-reg-pinstripe.jpg",
    "bestBodyShapes": [
      "prostokat",
      "klepsydra",
      "jablko"
    ],
    "moods": [
      "pewna-siebie",
      "minimalizm"
    ],
    "price4Days": 169,
    "retailReference": 1210,
    "colorLabel": "Grafit w prążek",
    "mainItem": "Grafitowy garnitur w subtelny prążek z jedwabną białą koszulą",
    "arBagType": "noir",
    "tagline": "Pionowy prążek wysmukla sylwetkę i komunikuje pełen profesjonalizm"
  },
  {
    "id": "st-biz-reg-slateblazer",
    "name": "Slate Blazer Dress",
    "occasion": "biznes",
    "modelProfile": "regular",
    "image": "/images/catalog/st-biz-reg-slateblazer.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "gruszka",
      "prostokat"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "pewna-siebie"
    ],
    "price4Days": 159,
    "retailReference": 1050,
    "colorLabel": "Stalowy błękit",
    "mainItem": "Dwurzędowa sukienka żakietowa midi z paskiem w odcieniu stalowego błękitu",
    "arBagType": "blush",
    "tagline": "Jeden element — gotowa, dopracowana stylizacja biznesowa w 30 sekund"
  },
  {
    "id": "rose-quartz-blazer",
    "name": "Rose Quartz Blazer Dress",
    "occasion": "obrona-delegacja",
    "modelProfile": "regular",
    "image": "/images/capsules/rose-quartz-blazer.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "prostokat",
      "petite"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "pewna-siebie"
    ],
    "price4Days": 159,
    "retailReference": 1090,
    "colorLabel": "Pudrowy róż kwarcowy",
    "mainItem": "Dwurzędowa sukienka marynarkowa w kolorze różowego kwarcu z czarnym paskiem",
    "arBagType": "noir",
    "tagline": "Charakterystyczny róż DRESSBOX w zdyscyplinowanej, nowoczesnej formie"
  },
  {
    "id": "smart-noir-boucle",
    "name": "Noir Bouclé Atelier",
    "occasion": "obrona-delegacja",
    "modelProfile": "regular",
    "image": "/images/capsules/smart-noir-boucle.jpg",
    "bestBodyShapes": [
      "gruszka",
      "klepsydra",
      "jablko"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "minimalizm"
    ],
    "price4Days": 155,
    "retailReference": 1040,
    "colorLabel": "Czerń i szaro-różowy tweed",
    "mainItem": "Tweedowy żakiet bouclé i dopasowana czarna sukienka midi",
    "arBagType": "noir",
    "tagline": "Wyważony zestaw na obronę dyplomu, konferencję lub służbowy wyjazd"
  },
  {
    "id": "st-obr-xl-creamtweed",
    "name": "Ivory Tweed & Noir Knit",
    "occasion": "obrona-delegacja",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-obr-xl-creamtweed.jpg",
    "bestBodyShapes": [
      "gruszka",
      "klepsydra",
      "jablko"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "minimalizm"
    ],
    "price4Days": 149,
    "retailReference": 940,
    "colorLabel": "Krem i czerń",
    "mainItem": "Kremowy żakiet tweedowy bez kołnierza i czarna dzianinowa sukienka midi",
    "arBagType": "noir",
    "tagline": "Paryski szyk i pełna swoboda ruchu na obronę lub oficjalny lunch"
  },
  {
    "id": "st-obr-xl-rosevest",
    "name": "Blush Longline Vest Set",
    "occasion": "obrona-delegacja",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-obr-xl-rosevest.jpg",
    "bestBodyShapes": [
      "jablko",
      "gruszka",
      "prostokat"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "minimalizm"
    ],
    "price4Days": 145,
    "retailReference": 890,
    "colorLabel": "Zgaszony róż i grafit",
    "mainItem": "Długa pudroworóżowa kamizelka garniturowa, biała koszula i grafitowe cygaretki",
    "arBagType": "blush",
    "tagline": "Pionowa linia długiej kamizelki optycznie wysmukla środek sylwetki"
  },
  {
    "id": "st-obr-xl-camelcoat",
    "name": "Camel Belted Coat-Dress",
    "occasion": "obrona-delegacja",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-obr-xl-camelcoat.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "gruszka",
      "jablko"
    ],
    "moods": [
      "minimalizm",
      "pewna-siebie"
    ],
    "price4Days": 155,
    "retailReference": 1020,
    "colorLabel": "Ciepły camel",
    "mainItem": "Wełniany wiązany płaszcz-sukienka midi z paskiem w talii",
    "arBagType": "noir",
    "tagline": "Niezawodna kapsuła na wyjazd służbowy i chłodniejszy dzień obrony"
  },
  {
    "id": "st-obr-xl-dovewrap",
    "name": "Dove Silk & Wide-Leg",
    "occasion": "obrona-delegacja",
    "modelProfile": "curvy-xl",
    "image": "/images/catalog/st-obr-xl-dovewrap.jpg",
    "bestBodyShapes": [
      "gruszka",
      "klepsydra",
      "jablko"
    ],
    "moods": [
      "minimalizm",
      "nowoczesna-elegancja"
    ],
    "price4Days": 139,
    "retailReference": 840,
    "colorLabel": "Gołębi szary i czerń",
    "mainItem": "Jedwabna kopertowa bluzka w kolorze gołębim i czarne spodnie wide-leg",
    "arBagType": "noir",
    "tagline": "Komfort w podróży służbowej bez kompromisów w kwestii klasy"
  },
  {
    "id": "st-obr-pet-blushtweed",
    "name": "Petite Blush Tweed Set",
    "occasion": "obrona-delegacja",
    "modelProfile": "petite",
    "image": "/images/catalog/st-obr-pet-blushtweed.jpg",
    "bestBodyShapes": [
      "petite",
      "gruszka",
      "klepsydra"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "minimalizm"
    ],
    "price4Days": 149,
    "retailReference": 920,
    "colorLabel": "Jasny róż i czerń",
    "mainItem": "Krótki jasnoróżowy żakiet tweedowy i czarne cygaretki 7/8 (krój Petite)",
    "arBagType": "noir",
    "tagline": "Lekki akcent różu i nienaganne proporcje idealne na obronę dyplomu"
  },
  {
    "id": "st-obr-pet-ivoryknit",
    "name": "Petite Ivory Knit Wrap",
    "occasion": "obrona-delegacja",
    "modelProfile": "petite",
    "image": "/images/catalog/st-obr-pet-ivoryknit.jpg",
    "bestBodyShapes": [
      "petite",
      "klepsydra",
      "prostokat"
    ],
    "moods": [
      "minimalizm",
      "nowoczesna-elegancja"
    ],
    "price4Days": 139,
    "retailReference": 860,
    "colorLabel": "Śmietankowa biel",
    "mainItem": "Dzianinowa sukienka kopertowa midi z wąskim paskiem (krój Petite)",
    "arBagType": "blush",
    "tagline": "Miękka dzianina nie gniecie się w walizce — idealna na delegację"
  },
  {
    "id": "st-obr-pet-navyboucle",
    "name": "Petite Navy Bouclé Shift",
    "occasion": "obrona-delegacja",
    "modelProfile": "petite",
    "image": "/images/catalog/st-obr-pet-navyboucle.jpg",
    "bestBodyShapes": [
      "petite",
      "prostokat",
      "gruszka"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "minimalizm"
    ],
    "price4Days": 145,
    "retailReference": 910,
    "colorLabel": "Granatowe bouclé",
    "mainItem": "Granatowa sukienka trapezowa z tkaniny bouclé ze srebrnymi guzikami (krój Petite)",
    "arBagType": "noir",
    "tagline": "Klasyczna akademicka forma, która zawsze wygląda świeżo i schludnie"
  },
  {
    "id": "st-obr-pet-pearlsilk",
    "name": "Petite Pearl & Charcoal",
    "occasion": "obrona-delegacja",
    "modelProfile": "petite",
    "image": "/images/catalog/st-obr-pet-pearlsilk.jpg",
    "bestBodyShapes": [
      "petite",
      "gruszka",
      "klepsydra"
    ],
    "moods": [
      "minimalizm",
      "nowoczesna-elegancja"
    ],
    "price4Days": 145,
    "retailReference": 890,
    "colorLabel": "Perłowy szary i grafit",
    "mainItem": "Perłowa jedwabna koszula i grafitowa wełniana spódnica midi A-line (krój Petite)",
    "arBagType": "noir",
    "tagline": "Spokojny duet w odcieniach szarości w duchu nowoczesnego minimalizmu"
  },
  {
    "id": "st-obr-reg-trench",
    "name": "Oatmeal Atelier Trench",
    "occasion": "obrona-delegacja",
    "modelProfile": "regular",
    "image": "/images/catalog/st-obr-reg-trench.jpg",
    "bestBodyShapes": [
      "klepsydra",
      "prostokat",
      "gruszka"
    ],
    "moods": [
      "minimalizm",
      "nowoczesna-elegancja"
    ],
    "price4Days": 155,
    "retailReference": 1040,
    "colorLabel": "Owsiany beż",
    "mainItem": "Dwurzędowy trencz midi wiązany w talii noszony jako sukienka",
    "arBagType": "noir",
    "tagline": "Ikona europejskiego stylu na wyjazdy służbowe i ważne spotkania"
  },
  {
    "id": "st-obr-reg-plisseskirt",
    "name": "Stone Plissé & White Silk",
    "occasion": "obrona-delegacja",
    "modelProfile": "regular",
    "image": "/images/catalog/st-obr-reg-plisseskirt.jpg",
    "bestBodyShapes": [
      "gruszka",
      "klepsydra",
      "prostokat"
    ],
    "moods": [
      "minimalizm",
      "nowoczesna-elegancja"
    ],
    "price4Days": 145,
    "retailReference": 920,
    "colorLabel": "Biel i kamienny szary",
    "mainItem": "Biała jedwabna koszula i plisowana wełniana spódnica midi",
    "arBagType": "noir",
    "tagline": "Czysta, wyważona elegancja idealna na obronę pracy magisterskiej"
  },
  {
    "id": "st-obr-reg-knitblazer",
    "name": "Cream Blazer & Slate Knit",
    "occasion": "obrona-delegacja",
    "modelProfile": "regular",
    "image": "/images/catalog/st-obr-reg-knitblazer.jpg",
    "bestBodyShapes": [
      "prostokat",
      "jablko",
      "klepsydra"
    ],
    "moods": [
      "minimalizm",
      "pewna-siebie"
    ],
    "price4Days": 149,
    "retailReference": 960,
    "colorLabel": "Krem i grafit",
    "mainItem": "Kremowa marynarka narzucona na grafitową dzianinową sukienkę midi",
    "arBagType": "noir",
    "tagline": "Niewymuszona elegancja i pełna wygoda przez cały dzień konferencji"
  },
  {
    "id": "st-obr-reg-rosejacket",
    "name": "Rose Cropped & Navy",
    "occasion": "obrona-delegacja",
    "modelProfile": "regular",
    "image": "/images/catalog/st-obr-reg-rosejacket.jpg",
    "bestBodyShapes": [
      "gruszka",
      "klepsydra",
      "petite"
    ],
    "moods": [
      "nowoczesna-elegancja",
      "minimalizm"
    ],
    "price4Days": 149,
    "retailReference": 950,
    "colorLabel": "Pudrowy róż i granat",
    "mainItem": "Krótki pudroworóżowy żakiet, kremowa bluzka i granatowe cygaretki",
    "arBagType": "blush",
    "tagline": "Subtelny róż rozświetla twarz, a granatowe spodnie trzymają formalny ton"
  }
];
