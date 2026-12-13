# Matkemin – koncept

**Mål (en sak):** att kunna koppla matens tre stora näringsämnen till vad de är gjorda av och vad de gör i kroppen.

**Målgrupp:** kemi åk 7–9 (13–15 år). Fungerar även som repetition i åk 8.

**Kärnmekanik (touch först):** en bild av maten eller av en funktion i kroppen, en fråga, tre kort. Ett tryck svarar. Rätt svar ger en förklaring som läses upp och en stjärna om barnet svarade rätt direkt. Efter två fel pulserar rätt kort.

**5-minuterssession:** 15 uppgifter i tre nivåer (5 + 5 + 5). Nivå 1: vilket näringsämne maten består av. Nivå 2: vad näringsämnet gör i kroppen. Nivå 3: energivärden, glykogen, essentiella aminosyror, mättat/omättat fett och kostfiber.

**Belöning barnet kan berätta om:** antal stjärnor av 15 och tre saker det lärt sig – att fiber också är en kolhydrat, att fett ger mer än dubbelt så mycket energi per gram, och att nio aminosyror måste komma från maten.

**Vad eleven lär:** att stärkelse, socker och fiber alla är kolhydrater; att protein bygger och reparerar och klipps i aminosyror i magen; att fett lagrar energi, isolerar och bär de fettlösliga vitaminerna; energivärdena 37 respektive 17 kJ/g.

**Lgr22 (1 punkt, ordagrant):** KE.7-9.1.6 – "Kolhydrater, proteiner och fetter samt deras funktioner i människokroppen."

**Källor:** Livsmedelsverkets näringsuppgifter (energivärden, fiber, fettlösliga vitaminer) och Skolverkets kursplan i kemi. Anges i appens vuxenruta.

**Varför iPad:** allt ryms på en skärm, tre stora kort i en rad, bilderna är SVG-bilder gjorda med Shipholms draw och sparade i appen (skarpa i alla storlekar, inget hämtas utifrån), rösten är färdiga mp3-filer med omni.

## Testplan (mätbara krav)
1. Spelbar med bara fingrar: hela en nivå klarad med `Input.dispatchTouchEvent`, inga hover- eller dragmoment.
2. Allt ryms: `scrollHeight - innerHeight == 0` och `scrollWidth - innerWidth == 0` vid 1024×768, 768×1024, 390×844, 1440×900.
3. Träffytor ≥ 44 px (korten ≥ 72 px), text i spelplanen ≥ 18 px.
4. Varje fråga har exakt ett korrekt svar, tre olika alternativ och en förklaring; `verify.cjs` kontrollerar fakta-påståendena.
5. Ingen talsyntes i koden (`grep -c speechSynthesis` = 0), varje replik har en mp3 (verify.cjs).
6. Ingen inloggning, ingen reklam, inga länkar ut, inga uppgifter som sparas.
7. Kottens hörn (80×80 px uppe till vänster) tomt på start-, spel- och slutskärm.
8. Kortbild: 1200×900, ett riktigt spelmoment, ingen pålagd text.

## Validering (annan agent)
Se `KONCEPT.md`-avsnittet i körningsrapporten: go på (a) barnet spelar frivilligt fem minuter – 15 korta uppgifter med omedelbar förklaring, (b) verkligt kunskapskrav – KE.7-9.1.6 ordagrant, (c) teknisk risk låg – samma beprövade skal som Kolkretsloppet, bara data och ritningar utbytta.
