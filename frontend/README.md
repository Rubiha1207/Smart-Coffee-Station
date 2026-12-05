# Bedienkonzept Smart Coffee Station

## 1. Grundidee & Aufbau
Die Webseite ist für die einfache Bedienung in zwei übersichtliche Seiten aufgeteilt:

1. **Bestellseite (`index.html`)** für Nutzer, die einen Kaffee bestellen möchten.
2. **Systemseite (`admin.html`)** für technische Daten, Vorräte und die Auswertung.


## 2. Ablauf auf der Bestellseite (`index.html`)
Der Nutzer wird von oben nach unten durch drei einfache Bereiche geführt:

* **Systemstatus:** Zeigt ganz oben farbig an, ob die Maschine einsatzbereit ist (Bereit, Belegt oder Störung / Bitte nachfüllen). Ist die Maschine nicht bereit, wird der Bestell-Button gesperrt.
* **Kaffee bestellen:** Auswahl des gewünschten Getränks (z. B. Kaffee Standard oder Kaffee Stark) und Absenden über einen großen Bestell-Button.
* **Bestellwarteschlange:** Zeigt direkt darunter alle aktuellen Bestellungen der Reihe nach an (inkl. Status wie In Zubereitung oder Wartend).

## 3. Aufbau der Systemseite (`admin.html`)
Über einen Button in der oberen Leiste gelangt man zur Systemübersicht:

* **Vorratsstände:** Anzeige des aktuellen Bohnen- und Wasserstands in Prozent (mit farblicher Warnung, wenn etwas aufgefüllt werden muss).
* **Kaffeepreis & Analyse:** Anzeige des aktuellen Kaffeepreises sowie ein direkter Link zum **Grafana-Dashboard** für historische Verbrauchsdaten.