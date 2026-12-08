# Datenbank – Smart Coffee Station

## 1. Ziel

Die Datenbank dient zur Speicherung und Verwaltung von Sensordaten, Statusmeldungen, Steuerbefehlen und Ereignissen der Smart Coffee Station.

Als Datenbank wird InfluxDB verwendet, da sie besonders für zeitabhängige Daten geeignet ist.

## 2. Verwendete Technologien

- InfluxDB – Speicherung der Daten
- Node-RED – Verarbeitung und Übertragung der Daten
- MQTT – Kommunikation mit dem ESP32
- Grafana – Visualisierung der gespeicherten Daten
- Docker – Bereitstellung der Dienste
- Python – Simulation und Test der Datenbank

## 3. Datenbankkonfiguration

- Organisation: smartcoffee
- Bucket: coffee_data
- Port: 8086
- Authentifizierung: API Token

## 4. Vorgeschlagene Datenbankstruktur

Die Daten werden in fünf Measurements unterteilt:

| Measurement | Beschreibung |
|---|---|
| sensors | Speicherung der Sensordaten |
| station_status | Speicherung des Betriebs- und Verbindungsstatus |
| commands | Speicherung der Steuerbefehle |
| command_ack | Speicherung der Bestätigungen und Ablehnungen |
| events | Speicherung von Ereignissen und Fehlermeldungen |

## 5. Geräteidentifikation und Zeitstempel

Jede Coffee Station besitzt eine eindeutige Geräte-ID, beispielsweise coffee-station-01.

Die Geräte-ID ermöglicht die Zuordnung der gespeicherten Daten zur jeweiligen Station. Zeitstempel ermöglichen eine zeitliche Auswertung der Messwerte und Ereignisse.

## 6. Datensicherheit

Der Zugriff auf die Datenbank erfolgt über API Tokens mit entsprechenden Berechtigungen.

Passwörter und API Tokens werden nicht auf GitHub veröffentlicht.

## 7. Test und Integration

Die Datenbank wird zunächst mit simulierten Daten getestet. Anschließend erfolgt die Integration mit Node-RED und dem ESP32.

Die gespeicherten Daten sollen über Grafana visualisiert werden.

Die genaue Datenbankstruktur wird mit dem Backend-Team abgestimmt.
## Implementierungsstand – 08.12.2026

### Implementiert und getestet

- Speicherung von Sensor- und Statusdaten in InfluxDB
- MQTT-Kommunikation über Mosquitto
- Verarbeitung und Validierung der Daten in Node-RED
- Ablehnung negativer Gewichtswerte
- Speicherung des MQTT-Zeitstempels
- Python-Simulation mit Float-Datentyp
- Visualisierung der Daten in Grafana
- Anzeige des Offline-Status
- Export des Node-RED-Flows und Grafana-Dashboards

### Noch offen

- Integration mit dem echten ESP32
- Speicherung von Befehlen, Bestätigungen und Ereignissen
- Automatische Offline-Erkennung
- Behandlung doppelter MQTT-Nachrichten

Die bisherigen Tests wurden mit simulierten Daten durchgeführt.

### Einrichtung für Teammitglieder

Den Node-RED-Flow importieren und das Paket
node-red-contrib-influxdb installieren.
Den eigenen InfluxDB-Token konfigurieren.
Das Grafana-Dashboard importieren und die lokale
InfluxDB-Datenquelle zuordnen.
