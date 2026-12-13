/* Matkemin – data. 15 uppgifter i tre nivåer, kemi åk 7–9 (KE.7-9.1.6). */
(function () {
  var NIVAER = [
    { intro: "Nivå ett. Vilket näringsämne finns i maten? Titta och välj." },
    { intro: "Nivå två. Vad gör näringsämnet i kroppen?" },
    { intro: "Nivå tre. Nu blir det finare: energi, aminosyror och fetter." }
  ];

  var U = [
    /* Nivå 1 – vilket näringsämne */
    { niva: 1, ritning: "potatis", bild: "potatis · pasta · bröd",
      fraga: "Potatis, pasta och bröd består mest av stärkelse. Vilken näringsgrupp är det?",
      alt: ["Fetter", "Kolhydrater", "Proteiner"], r: 1,
      forklaring: "Stärkelse är en kolhydrat. Växten har byggt den av socker för att lagra energi, och vi äter den energin." },
    { niva: 1, ritning: "agg", bild: "ägg · fisk · kött",
      fraga: "Ägg, fisk och kött är rika på ett näringsämne som bygger kroppen. Vilket?",
      alt: ["Protein", "Fett", "Kostfiber"], r: 0,
      forklaring: "Ägg, fisk och kött är proteinrika. Proteinet är kroppens byggmaterial, ungefär som tegelstenar i en vägg." },
    { niva: 1, ritning: "olja", bild: "olivolja · smör · nötter",
      fraga: "Olivolja och smör är nästan bara ett enda näringsämne. Vilket?",
      alt: ["Protein", "Kolhydrat", "Fett"], r: 2,
      forklaring: "Olivolja och smör är fett. Fett är den mest energirika näringen och finns också i nötter, avokado och fet fisk." },
    { niva: 1, ritning: "banan", bild: "bananer · sockerbitar",
      fraga: "En banan smakar sött av sockerarter. Vilken näringsgrupp hör sockerarterna till?",
      alt: ["Proteiner", "Fetter", "Kolhydrater"], r: 2,
      forklaring: "Sockerarter är små kolhydrater. Stärkelse är samma byggstenar i långa kedjor, och kroppen bryter båda till glukos." },
    { niva: 1, ritning: "fiber", bild: "fullkornsbröd · bönor · broccoli · morötter",
      fraga: "Fullkorn, grönsaker och bönor innehåller mycket kostfiber. Vad är kostfiber för slags näring?",
      alt: ["Ett protein som tarmarna tar upp", "En kolhydrat som kroppen inte kan bryta ner", "Ett fett som lagras i levern"], r: 1,
      forklaring: "Kostfiber är kolhydrater som vår kropp saknar enzymer för att bryta. De passerar tarmarna och hjälper maten att röra sig." },

    /* Nivå 2 – funktion i kroppen */
    { niva: 2, ritning: "energi", bild: "en pojke cyklar · en skål pasta",
      fraga: "Vad använder kroppen kolhydraterna till först och främst?",
      alt: ["Energi till cellerna", "Att bygga muskler", "Att bilda vitaminer"], r: 0,
      forklaring: "Kolhydrater bryts till glukos, som cellerna förbränner för att få energi. Hjärnan går nästan bara på glukos." },
    { niva: 2, ritning: "muskel", bild: "en flicka med en hantel · ägg · bönor",
      fraga: "Vad gör proteinerna i kroppen?",
      alt: ["Ger den snabbaste energin", "Kyler kroppen när det är varmt", "Bygger upp och reparerar vävnad"], r: 2,
      forklaring: "Protein bygger muskler, hud, hår och blod, och alla enzymer är proteiner. Efter träning lagar kroppen musklerna med protein." },
    { niva: 2, ritning: "fettlager", bild: "en säl på isen",
      fraga: "Varför har kroppen ett lager av fett under huden?",
      alt: ["Det transporterar syre i blodet", "Det lagrar energi och håller värmen inne", "Det bryter ner maten i magen"], r: 1,
      forklaring: "Fettväven är ett energilager och isolerar mot kyla. Den skyddar också organen, som kuddar runt hjärta och njurar." },
    { niva: 2, ritning: "vitamin", bild: "morot · lax · ägg · spenat",
      fraga: "Vitaminerna A, D, E och K kallas fettlösliga. Vad betyder det?",
      alt: ["Kroppen behöver fett för att ta upp dem", "De löser sig bara i varmt vatten", "De bildas bara i solljus"], r: 0,
      forklaring: "Fettlösliga vitaminer tas upp tillsammans med fett i tarmen och lagras i kroppens fett. Därför behöver en del vitaminer lite fett i maten." },
    { niva: 2, ritning: "mage", bild: "ett kokt ägg",
      fraga: "Vad händer med proteinet från ett ägg när det kommer till magen?",
      alt: ["Det blir socker direkt", "Det lagras som helt protein i blodet", "Det delas i aminosyror"], r: 2,
      forklaring: "Enzymer i magsäcken och tarmen klipper proteinet i aminosyror. Aminosyrorna tas upp i blodet och kroppen bygger nya proteiner av dem." },

    /* Nivå 3 – energi, aminosyror, fetter */
    { niva: 3, ritning: "gram", bild: "smör · socker · kycklingfilé",
      fraga: "Ett gram av det ena ger ungefär 37 kJ, ett gram av de andra två ungefär 17 kJ. Vilket näringsämne ger mest energi per gram?",
      alt: ["Kolhydrat", "Fett", "Protein"], r: 1,
      forklaring: "Fett ger mer än dubbelt så mycket energi per gram som kolhydrater och protein. Därför mättar en liten mängd fett mycket." },
    { niva: 3, ritning: "glykogen", bild: "spaghetti · tårtbit · saft",
      fraga: "Du äter mer kolhydrater än du gör av med. Var lagrar kroppen det först?",
      alt: ["Som protein i huden", "Som vitamin i njurarna", "Som glykogen i lever och muskler"], r: 2,
      forklaring: "Kroppen kopplar ihop glukos till glykogen och lagrar det i levern och musklerna. Blir det mer över lagras resten som fett." },
    { niva: 3, ritning: "kedja", bild: "ett halsband av pärlor",
      fraga: "Vad menas med essentiella aminosyror?",
      alt: ["Sådana som kroppen inte kan bilda själv och måste få i maten", "Sådana som bara finns i socker", "Sådana som kroppen bildar av fett"], r: 0,
      forklaring: "Det finns 20 aminosyror som bygger protein. Nio av dem kan kroppen inte tillverka själv, så de måste komma från maten." },
    { niva: 3, ritning: "hjarta", bild: "smör · olivolja",
      fraga: "Vilket råd brukar ges om mättat och omättat fett?",
      alt: ["Ät bara mättat fett", "Byt en del mättat fett mot omättat", "Undvik allt fett helt"], r: 1,
      forklaring: "Mättat fett finns i smör, ost och kött; omättat i olja, nötter och fisk. Att byta en del mättat mot omättat är bra för hjärtat och blodkärlen." },
    { niva: 3, ritning: "tarm", bild: "fullkornsbröd · gröt med blåbär · bönor",
      fraga: "Varför är kostfiber bra för tarmarna?",
      alt: ["Fiber ger maten volym så att tarmarna arbetar", "Fiber ger cellerna snabb energi", "Fiber bildar protein i tarmväggen"], r: 0,
      forklaring: "Fiber suger upp vatten och ger maten volym, så tarmarna får något att arbeta med. Det gör att maten rör sig lättare genom tarmen." }
  ];

  window.MAT = {
    NIVAER: NIVAER,
    UPPGIFTER: U,
    RATT: "Rätt!",
    FEL1: "Inte riktigt. Tänk efter och försök igen.",
    FEL2: "Nu visar jag rätt svar. Läs varför.",
    NIVA_KLAR: "Nivån är klar!",
    ALLA_KLARA: "Alla nivåer är klara!",
    SLUT_RAD: "Du kan kolhydrater, proteiner och fetter."
  };
})();
