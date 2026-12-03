# **Kommunikationskonzept und API-Schnittstellen**

## **1. Ziel**
In diesem Dokument werden die Kommunikationswege und Schnittstellen der Smart Coffee Station festgelegt. Ziel ist es, die Übertragung von Sensordaten, Statusmeldungen und Steuerbefehlen zwischen dem ESP32 und dem Backend eindeutig zu definieren.

## **2. Kommunikationstechnologien**
### **WLAN**
Der ESP32 verbindet sich über das lokale WLAN mit dem Servernetzwerk.
WLAN wurde gewählt, da keine große Reichweite benötigt wird und nur kleine Datenmengen wie Messwerte, Statusinformationen und Steuerbefehle übertragen werden.

### **MQTT**
Für die Kommunikation zwischen ESP32 und Backend wird MQTT verwendet.
Als MQTT-Broker wird Eclipse Mosquitto eingesetzt.
MQTT verwendet das Publish-/Subscribe-Prinzip. Dadurch können Sensorwerte und Ereignisse vom ESP32 veröffentlicht und Steuerbefehle vom Backend an die Station gesendet werden.

### **REST/HTTP**
Für externe Dienste, wie z.B. einen digitalen Kalender, wird REST über HTTP verwendet. Die Daten werden im JSON-Format übertragen.

### **Datenbank**
Node-RED kommuniziert mit InfluxDB, um Messwerte, Zeitstempel und Ereignisse zu speichern und bei Bedarf wieder abzurufen. Grafana greift auf diese Daten zu und stellt sie für die Administration dar.

Das Webfrontend wird über das Node-RED Dashboard umgesetzt. Die Benutzerinteraktionen werden direkt innerhalb der Node-RED-Flows verarbeitet. Eine separate REST-API zwischen Frontend und Backend ist für den Prototyp nicht vorgesehen. 
## **3. Datenformate und Nachrichten**
Die Kommunikation über MQTT erfolgt im JSON-Format. Zeitangaben werden als ISO-8601-Zeitstempel übertragen.

### **Sensordaten**
Der ESP32 übermittelt regelmäßig die aktuellen Messwerte der Sensoren.

**Topic:**
smartcoffee/coffee-station-01/sensors

**Beispiel:**
{ 
    "device_id": "coffee-station-01",
    "timestamp": "2026-12-25T20:30:00Z",
    "cup_present": true,
    "bean_weight_g": 1250
}

| **Attribut** | **Bedeutung** |
| :---: | :---: |
| device_id | eindeutige Geräte-ID |
| timestamp | Zeitpunkt der Messung |
| cup_present | Becher vorhanden (true/false) |
| bean_weight_g | Vorratsgewicht in Gramm |

### **Statusmeldungen**
Der ESP32 übermittelt seinen aktuellen Betriebszustand sowie den Verbindungsstatus.

**Topic**
smartcoffee/coffee-station-01/status

**Beispiel**
{
    "device_id": "coffee-station-01",
    "timestamp": "2026-12-25T20:30:00Z",
    "status": "idle",
    "wifi_connected": true,
    "mqtt_connected": true
}

Für das Attribut status sind folgende Werte vorgesehen:
* idle: Station ist bereit.
* dispensing: Eine Ausgabe läuft.
* error: Es ist ein Fehler aufgetreten.

### **Steuerbefehle**
Ein Ausgabebefehl wird vom Backend erst dann an den ESP32 gesendet, wenn die Bestellung zentral geprüft und freigegeben wurde.

**Topic:**
smartcoffee/coffee-station-01/commands/dispense

**Beispiel**
{
    "device_id": "coffee-station-01",
    "command_id": "cmd-001",
    "order_id": "order-001",
    "command": "dispense",
    "portion_g": 20,
    "expires_at": "2026-12-25T10:31:00Z"
}

* device_id: Empfänger des Befehls
* command_id: Eindeutige ID des Befehls
* order_id: zugehörige Bestellung
* command: auszuführende Aktion
* portion_g: auszugebende Menge in Gramm
* expires_at: Zeitpunkt, bis zu dem der Befehl gültig ist

Ein Steuerbefehl ist 60 Sekunden gültig. Ist der Zeitpunkt expires_at überschritten, darf der ESP32 den Befehl nicht mehr ausführen.

### **Bestätigung von Steuerbefehlen**
Nach dem Empfang eines Steuerbefehls sendet der ESP32 eine Bestätigung an das Backend zurück.

**Topic:**
smartcoffee/coffee-station-01/commands/ack

**Beispiel:**
{
    "device_id": "coffee-station-01",
    "command_id": "cmd-001",
    "order_id": "order-001",
    "accepted": true,
    "message": "Dispensing started"
}

Attribut accepted gibt an, ob der Befehl angenommen wurde. Eine erfolgreiche Annahme bedeutet nicht, dass die Ausgabe vollständig abgeschlossen ist. Dafür wird zusätzlich ein entsprechendes Ereignis gesendet.

Wird ein Befehl abgelehnt, wird accepted auf false gesetzt. Über reason_code wird der Ablehnungsgrund angegeben.

### **Ereignisse**
Während des Betriebs können verschiedene Ereignisse auftreten. Diese werden vom ESP32 an das Backend übermittelt.

**Topic:**
smartcoffee/coffee-station-01/events

Folgende Ereignisse sind vorgesehen:
* dispense_started: Ausgabe wurde gestartet
* dispense_completed: Ausgabe wurde erfolgreich abgeschlossen
* dispense_failed: Ausgabe konnte nicht abgeschlossen werden
* low_stock: Vorrat hat einen festgelegten Mindeststand unterschritten
* sensor_error: Bei einem Sensor ist ein Fehler aufgetreten

## **4. Geräteidentifikation**
Jede Coffee Station erhält eine eindeutige Geräte-ID wie:

coffee-station-01
coffee-station-02
coffee-station-03

Die Geräte-ID wird sowohl im MQTT-Topic als auch in den JSON-Nachrichten verwendet. Dadurch können Nachrichten eindeutig der jeweiligen Station zugeordnet werden.

Auch die MQTT-Client-ID orientiert sich an der Geräte-ID. Für das Backend wird die Client-ID node-red-backend verwendet.

Durch diese einheitliche Benennung können zusätzliche Coffee Stations in das bestehende System integriert werden. Die MQTT-Topic-Struktur und das Kommunikationskonzept müssen dafür nicht grundsätzlich geändert werden. So wird die Erweiterbarkeit des Systems unterstützt und die Kommunikation kann auch bei mehreren gleichzeitig betriebenen Stationen eindeutig zugeordnet werden.

## **5. MQTT Topics**
Die MQTT-Topics folgen einheitlich der Struktur:

smartcoffee/<device_id>/<bereich>

Für die erste Station ergeben sich folgende Topics:

| **Topic** | **Richtung** | **Inhalt** | **QoS** |
| :---: | :---: | :---: | :---: |
| smartcoffee/coffee-station-01/sensors | ESP32 --> Node-RED | Sensordaten | 0 |
| smartcoffee/coffee-station-01/status | ESP32 --> Node-RED | Statusmeldungen | 0 |
| smartcoffee/coffee-station-01/commands/dispense | Node-RED --> ESP32 | Ausgabebefehl | 1 |
| smartcoffee/coffee-station-01/commands/ack | ESP32 --> Node-RED | Bestätigung eines Befehls | 1 |
| smartcoffee/coffee-station-01/events | ESP32 --> Node-RED | Ereignisse und Fehlermeldungen | 1 |

Für mehrere Stationen kann Node-RED beispielsweise das Topic smartcoffee/+/sensors abonnieren. Das Pluszeichen steht dabei für eine beliebige Geräte-ID.

### **QoS-Einstellungen**
Es werden zwei QoS-Stufen verwendet:
* QoS 0: Für Sensordaten und regelmäßige Statusmeldungen. Eine einzelne Nachricht muss nicht erneut übertragen werden.
* QoS 1: Für Steuerbefehle, Bestätigungen und wichtige Ereignisse. Hier wird eine mindestens einmalige Zustellung angestrebt.

Bei QoS 1 kann eine Nachricht mehrfach ankommen. Deshalb wird jeder Steuerbefehl mit einer eindeutigen command_id versehen. Der ESP darf einen bereits verarbeiteten Befehl nicht erneut ausführen.

## **6. Verbindungsüberwachung**
Damit das Backend erkennen kann, ob eine Station noch erreichbar ist, sendet der ESP32 regelmäßig eine Statusmeldung als Heartbeat.
Das Intervall beträgt hierbei 10 Sekunden und nach 30 Sekunden ohne Statusmeldung wird die Station im Backend als offline betrachtet.

Zusätzlich wird MQTT Last Will and Testament (LWT) verwendet. Dabei hinterlegt der ESP32 beim Verbindungsaufbau eine Nachricht beim Broker. Wird eine unerwartete Verbindungsunterbrechung erkannt, veröffentlicht der Broker diese Nachricht.

**Beispiel für Offline-Status:**
{
    "device_id": "coffee-station-01",
    "status": "offline"
}

Beim erneuten Verbindungsaufbau sendet der ESP32 seinen aktuellen Status, sodass der Offline-Status aktualisiert wird.

## **7. Fehlerbehandlung und Sicherheit**
Vor jeder Ausgabe führt der ESP32 eine lokale Prüfung durch. Dabei wird kontrolliert, ob ein Becher vorhanden ist und ausreichend Vorrat zur Verfügung steht. Erst wenn die Voraussetzungen erfüllt sind, darf der Servomotor angesteuert werden.

Folgende Fehlercodes sind möglich:
| **Fehlercode** | **Bedeutung** |
| :---: | :---: |
| NO_CUP | Kein Becher vorhanden |
| LOW_STOCK | Vorrat reicht nicht aus |
| SENSOR_ERROR | Sensor liefert fehlerhafte oder keine Daten |
| COMMAND_EXPIRED | Steuerbefehl ist abgelaufen |
| DUPLICATE_COMMAND | Befehl wurde bereits verarbeitet |
| DEVICE_BUSY | Station ist momentan beschäftigt |

Bei einem Fehler wird der Steuerbefehl abgelehnt und der entsprechende Fehlercode in der Bestätigung übermittelt.

* Bei Verlust der WLAN- oder MQTT-Verbindung versucht der ESP, die Verbindung wiederherzustellen.
* Ohne Freigabe durch das Backend darf keine Ausgabe erfolgen.
* Bei einem Sensorfehler oder bei zu geringem Vorrat wird die Ausgabe verhindert.
* Abgelaufene Steuerbefehle werden verworfen.
* Ein bereits verarbeiteter Steuerbefehl darf nicht erneut ausgeführt werden.

## **8. Externe API: Kalender**
Für die Einbindung eines digitalen Meetingkalenders ist eine REST-Schnittstelle vorgesehen. Darüber können bevorstehende Termine abgerufen werden, um den voraussichtlichen Bedarf an Kaffee besser einschätzen zu können.

Als mögliche Schnittstelle wird die Google Calendar API betrachtet.
Die Kalenderdaten werden serverseitig abgerufen und verarbeitet. Die Anbindung erfolgt über HTTP und die Daten werden im JSON-Format übertragen.