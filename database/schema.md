# Datenbankschema – Smart Coffee Station

## 1. Allgemeine Konfiguration

- Datenbank: InfluxDB
- Organisation: smartcoffee
- Bucket: coffee_data
- Zeitformat: UTC / ISO 8601

Die Datenbankstruktur besteht aus fünf vorgeschlagenen Measurements. Die Geräte-ID wird als Tag gespeichert, um mehrere Coffee Stations unterscheiden zu können.

## 2. Measurement: sensors

Speicherung der Sensordaten.

| Name | Typ | Datentyp |
|---|---|---|
| device_id | Tag | String |
| cup_present | Field | Boolean |
| bean_weight_g | Field | Float |
| timestamp | Timestamp | Time |

## 3. Measurement: station_status

Speicherung des Betriebszustands und der Verbindungsinformationen.

| Name | Typ | Datentyp |
|---|---|---|
| device_id | Tag | String |
| status | Field | String |
| wifi_connected | Field | Boolean |
| mqtt_connected | Field | Boolean |
| timestamp | Timestamp | Time |

Mögliche Statuswerte:

- idle
- dispensing
- error
- offline

Bei einer Offline-Meldung können die Verbindungsinformationen fehlen.

## 4. Measurement: commands

Speicherung der vom Backend gesendeten Steuerbefehle.

| Name | Typ | Datentyp |
|---|---|---|
| device_id | Tag | String |
| command_id | Field | String |
| order_id | Field | String |
| command | Field | String |
| portion_g | Field | Float |
| expires_at | Field | String |

Als Zeitstempel wird der Zeitpunkt verwendet, zu dem das Backend den Befehl sendet.

## 5. Measurement: command_ack

Speicherung der Bestätigungen und Ablehnungen von Steuerbefehlen.

| Name | Typ | Datentyp |
|---|---|---|
| device_id | Tag | String |
| command_id | Field | String |
| order_id | Field | String |
| accepted | Field | Boolean |
| message | Field | String |
| reason_code | Field | String |

Das Feld reason_code wird bei einer Ablehnung gespeichert.

Eine erfolgreiche Bestätigung bedeutet nicht automatisch, dass die Ausgabe abgeschlossen wurde.

## 6. Measurement: events

Speicherung von Ereignissen und Fehlermeldungen.

| Name | Typ | Datentyp |
|---|---|---|
| device_id | Tag | String |
| event_type | Field | String |

Vorgesehene Ereignisse:

- dispense_started
- dispense_completed
- dispense_failed
- low_stock
- sensor_error

Weitere Felder zur Zuordnung von Ereignissen zu Bestellungen werden mit dem Backend abgestimmt.

## 7. Fehlercodes

| Fehlercode | Beschreibung |
|---|---|
| NO_CUP | Kein Becher vorhanden |
| LOW_STOCK | Nicht genügend Vorrat |
| SENSOR_ERROR | Sensorfehler |
| COMMAND_EXPIRED | Steuerbefehl abgelaufen |
| DUPLICATE_COMMAND | Befehl bereits verarbeitet |
| DEVICE_BUSY | Station ist beschäftigt |

## 8. Speicherung und Datenqualität

- Die Geräte-ID ermöglicht die Zuordnung zur jeweiligen Station.
- Vorhandene Zeitstempel aus MQTT-Nachrichten werden als InfluxDB-Zeitstempel übernommen.
- Bei fehlenden Zeitstempeln wird der Empfangszeitpunkt im Backend verwendet.
- Die Daten werden vor der Speicherung durch Node-RED validiert.
- Datentypen müssen einheitlich verwendet werden.
- Doppelte Nachrichten bei MQTT QoS 1 müssen bei der Verarbeitung berücksichtigt werden.

## 9. Integration

Node-RED verarbeitet die MQTT-Nachrichten und speichert die Daten in InfluxDB. Grafana verwendet die gespeicherten Daten zur Visualisierung.

Das Schema ist ein Entwurf auf Grundlage des Kommunikationskonzepts. Die Measurement-Namen, Datentypen und zusätzlichen Ereignisfelder werden mit dem Backend abgestimmt.
## Aktueller Implementierungsstand

Die Measurements sensors und station_status sind
implementiert und mit simulierten Daten getestet.

commands, command_ack und events sind bisher
geplant und noch nicht implementiert.

Die Zeitstempelverarbeitung und Datenvalidierung
wurden für Sensordaten getestet.
