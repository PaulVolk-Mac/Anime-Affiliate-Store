# Auftrag: Startseite nur mit echten Produkten

## Ziel

Die Startseite zeigt nur Produkte, die es schon gibt, und verlinkt sie zum Kauf. Erfundene Kundenstimmen und der Platzhalter-Katalog kommen weg. Ein Fremder sieht drei Käufe und keinen falschen Social Proof.

## Quelle / Dateien

- `src/App.js`: fest eingetragene Produkte (Naruto-Figur, One-Piece-Shirt, Attack-on-Titan-Poster) und `Testimonials`.
- `src/frontend/components/Testimonials.js`: erfundene Namen John Doe, Jane Smith, Alex Johnson und Sternebewertungen.
- `src/pages/HomePage.js`, `src/frontend/components/HeroSection.js`, `src/frontend/components/ProductGrid.js`, `src/frontend/components/ProductCard.js`.
- `src/App.test.js`: sucht noch nach „learn react“ und passt nicht zur Seite.
- Nicht nutzen: `src/frontend/components/AffiliateProduct.js` (holt Daten von `localhost:5000`) und `amazon-pa-api50`. Keine API-Keys anlegen.

Verkaufs-URLs, die schon öffentlich sind:

- Grundlage, 8 Wochen, 3 Trainingstage, 29 Euro: https://volkster45.gumroad.com/l/jrwsew
- WordCaps 2, einmalig 16,49 US-Dollar: https://volkster45.gumroad.com/l/ofhrrc
- Coach Kit für Trainer, einmalig 14,99 Euro: https://volkster45.gumroad.com/l/daqeao

Preise nur so, wie sie auf den bestehenden Seiten stehen. Keine weiteren Produkte erfinden.

## Zwei Wege

1. Empfohlen: diese Startseite als ehrliche Brücke zu den drei bestehenden Gumroad-Produkten. Jede Karte hat Namen, den einen Satz, was man bekommt, den Preis und einen Kauf-Button.
2. Alternative, nicht bauen: ein Dienst, bei dem Fitnessstudios ein Reel schicken und ein fertig untertiteltes MP4 zurückbekommen. Das wäre ein neues Service-Produkt mit Ablauf, Frist und Preis, den es noch nicht gibt.

## Grenzen

- Keine erfundenen Bewertungen, Sterne, Kundennamen oder Zitate.
- Keine Gesundheitsaussagen.
- Keine Amazon-Keys, keine Secrets, kein `localhost`-Abruf auf der Startseite.
- `SALES_ENABLED` gibt es hier nicht. Nichts Derartiges einführen, das Käufe abschaltet.
- Nicht deployen. Nicht auf `main` pushen. Diesen PR nicht selbst mergen.
- `node_modules` nicht committen.

## Schritte

1. `Testimonials` von der Startseite nehmen und die Komponente nicht mehr rendern.
2. Den Platzhalter-Katalog durch die drei Links oben ersetzen. Jeder Button ist ein normaler Link auf die genannte URL.
3. `App.test.js` auf die drei Produktnamen und die drei URLs umstellen. Der alte Text „learn react“ darf nicht mehr die Bedingung sein.
4. `CI=true npm test -- --watchAll=false` und `npm run build` ausführen. Beides muss mit Exit-Code 0 enden.

## Erfolgskriterium

Die gebaute Startseite enthält die drei Gumroad-URLs, die Preise 29 Euro, 16,49 US-Dollar und 14,99 Euro, und keinen der Namen John Doe, Jane Smith oder Alex Johnson. Es gibt keine Stern-Icons und keine Kundenstimmen.

## Stand nach AUFTRAG FIX

Gumroad führt `https://volkster45.gumroad.com/l/jrwsew` als nicht veröffentlicht. Die Startseite zeigt Grundlage deshalb nicht als Kauf und enthält diesen Pfad nicht. Sichtbar bleiben WordCaps 2 (`ofhrrc`, 16,49 US-Dollar) und das Coach Kit (`daqeao`, 14,99 Euro). Keine neuen Produkte, keine neuen Preise.

## Testbefehl

```bash
CI=true npm test -- --watchAll=false
npm run build
```
