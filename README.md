# **Smart Coffee Station**

## **Projektbeschreibung**

Die Smart Coffee Station ist ein IoT-Projekt zur Entwicklung einer intelligenten Kaffeestation.
Ziel ist es, Bestellungen digital entgegenzunehmen, zentral zu verwalten und anschließend an die Hardware weiterzuleiten.
Das System verbindet eine webbasierte Bestellmöglichkeit mit einer zentralen Backend- und Kommunikationsinfrastruktur sowie einer ESP32-basierten Hardwaresteuerung. 

## **Technologien**

| **Technologie** | **Verwendung** |
| :--- | :---: |
| Docker | Bereitstellung und Verwaltung der Dienste |
| Eclipse Mosquitto | MQTT-Broker für die Kommunikation mit den IoT-Komponenten |
| InfluxDB | Speicherung von Messwerten und Ereignissen |
| Grafana | Visualisierung und Analyse der Daten |
| ESP32 | Steuerung und Kommunikation mit der Hardware |
| MQTT | Nachrichtenübertragung zwischen Backend und IoT-Komponenten |
| Node-RED | Backend-Plattform zur Verarbeitung von Bestellungen und zur Steuerung der Kommunikation mit den IoT-Komponenten |

## **Voraussetzungen**

Für die lokale Entwicklungsumgebung werden benötigt:
* Git installieren
* Docker Desktop für Windows und macOS
* Docker Engine und Docker Compose für Linux
=> Einrichtung des Dockers wird im folgenden beschrieben

## **Docker installieren**

Docker muss auf dem eigenen Rechner installiert sein, wenn die Dienste lokal ausgeführt werden sollen.

### **Windows**
1. Öffnen Sie die Docker-Downloadseite: https://docs.docker.com/desktop/setup/install/windows-install/
2. Laden Sie Docker Desktop für Windows herunter
3. Führen Sie die Installationsdatei aus und folgen Sie den Installationsschritten.
4. Verwenden Sie nach Möglichkeit das WSL-2 Backend, falls es auf ihrem System verfügbar ist.
5. Starten Sie Docker Desktop nach der Installation
6. Warten Sie bis Docker vollständig gestartet ist.

Falls WSL 2 noch nicht eingerichtet ist, finden Sie eine Anleitung in der offiziellen WSL-Dokumentation (https://learn.microsoft.com/de-de/windows/wsl/install).

### **macOS**
1. Öffnen Sie die Docker-Downloadseite: https://docs.docker.com/desktop/setup/install/mac-install/
2. Laden Sie die passende Version für ihren Mac herunter (Apple Silicon oder Intel).
3. Öffnen Sie die heruntergeladenen DMG-Datei.
4. Ziehen Sie Docker in den Programme-Ordner.
5. Starten Sie Docker Desktop und bestätigen Sie die Nutzungsbedingungen.

### **Linux**
1. Öffnen Sie die Docker-Installationsdokumentation: https://docs.docker.com/engine/install/
2. Wählen Sie ihre Linux-Distribution aus.
3. Folgen Sie der Installationsanleitung für Docker Engine.
4. Installieren Sie zusätzlich das Docker Compose Plugin, falls es nicht bereits enthalten ist. Eine Anleitung finden Sie in der Docker-Compose-Dokumentation (https://docs.docker.com/compose/install/linux/).

## **Installation überprüfen**
Öffnen Sie ihren Terminal und führen Sie folgende Befehle aus:

 docker --version
 docker compose version

Anschließend kann die Installation mit einem Testcontainer überprüft werden:

docker run hello-world

=> Wenn Erfolgsmeldung erscheint, ist Docker einsatzbereit.

## **Projekt einrichten**

### **1. Repository**
Klonen Sie das GitHub-Repository auf dem Rechner:

git clone https://github.com/Rubiha1207/Smart-Coffee-Station.git 

Oder falls das Repository bereits geklont wurde:

git pull 

Wechseln Sie anschließend in das Projektverzeichnis.

### **2. Umgebungsvariablen konfigurieren**
Die benötigten Umgebungsvariablen werden in einer .env-Datei hinterlegt.
Erstellen Sie dazu eine Kopie der bereitgestelleten Beispieldatei .env.example. Die Zugangsdaten in .env.example sind Beispielwerte und müssen vor dem Start der Docker-Umgebung durch eigene Zugangsdaten ersetzt werden. Jedes Teammitglied verwendet eine eigene lokale .env-Datei.

**Windows (Powershell)**
Copy-Item .env.example .env

**macOS / Linux**
cp .env.example .env

Die .env-Datei enthält lokale Zugangsdaten und wird nicht in das Git-Repository hochgeladen. Die Datei .env.example dient als Vorlage und wird mit dem Repository geteilt.

### **3. Docker Umgebung starten**
Stellen Sie sicher, das Docker Desktop geöffnet ist (Windows/macOS) bzw. Docker Engine läuft (Linux).
Starten Sie anschließend im Hauptverzeichnis des Projekts die benötigten Dienste:

docker compose up -d

Docker lädt beim ersten Start automatisch die benötigten Images herunter und erstellt die Container.
Überprüfen Sie anschließend, ob alle Container laufen:

docker compose ps

Wenn die Dienste erfolgreich gestartet sind, sollten Mosquitto, InfluxDB, Grafana und Node-RED als laufende Container angezeigt werden.

### **4. Dienste aufrufen**
Nach dem erfolgreichen Start sind die lokalen Dienste unter folgenden Adressen erreichbar:

| **Dienst** | **Adresse** | **Port** |
| :--- | :---: | :---: |
| InfluxDB | http://localhost:8086 | 8086 |
| Grafana | http://localhost:3000 | 3000 |
| Mosquitto (MQTT) | localhost | 1883 |
| Node-RED | http://localhost:1880 | 1880 |

## **Nützliche Docker-Befehle**

| **Befehl** | **Beschreibung** |
| :--- | :---: |
| docker compose up -d | Dienste starten |
| docker compose ps | Status der Container anzeigen |
| docker compose stop | Dienste stoppen |
| docker compose start | Gestoppte Dienste starten |
| docker compose down | Container und Netzwerk entfernen, aber nicht automatisch die benannten Volumes mit den gespeicherten Daten |
| docker compose down -v | entfernt zusätzlich die Volumes und damit möglicherweise gespeicherte Daten |
| docker compose logs -f | Protokolle anzeigen |
| docker compose restart | alle Dienste neu starten |

## **Zusammenarbeit im Team**
Jedes Teammitglied kann die Docker-Umgebung lokal auf dem eigenen Rechner ausführen.
Dazu müssen folgende Schritte durchgeführt werden:

1. Docker installieren und starten.
2. GitHub-Repository klonen/ pullen
3. .env-Datei anhand .env.example erstellen.
4. im Projektverzeichnis docker compose up -d ausführen

Jeder lokal gestartete Docker ist zunächst unabhängig. Das bedeutet, dass jedes Teammitglied eine eigene Instanz besitzt. Die lokalen Daten und MQTT-Nachrichten werden nicht automatisch zwischen den Rechnern geteilt.

Für die spätere gemeinsame Nutzung des Gesamtsystems wird eine zentrale Serverumgebung eingerichtet, mit der sich die einzelnen Komponenten verbinden.
