# The Great Migration

Eine Website für eine Geburtstagsparty, gebaut mit Django und Tailwind CSS. Gäste registrieren sich mit einem Einladungscode, wählen den Vogel, der sie sein wollen, und verfolgen den Countdown zur Party auf einer Startseite im Stil einer alten Zeitung.

Das Thema: Jeder Gast ist ein Vogel, die Party ist eine Vogelwanderung, und Tauben sind nicht eingeladen.

## Funktionen

- **Animierte Startseite** mit einer kurzen Story (scrollender Dschungel, Tippeffekt, sich bewegender Tukan), die zu Registrierung und Login führt. Die Formulare werden per `fetch` und JSON-Antworten verarbeitet, ohne dass die Seite neu lädt.
- **Registrierung nur mit Einladung:** Der Code wird auf dem Server geprüft und liegt nicht im Repository.
- **Zeitungs-Startseite** mit Live-Countdown, Artikel-Karussell und dem Bereich „Letters to the Editor“, in dem Gäste eigene Kommentare schreiben, bearbeiten und löschen können.
- **Info-Seite** mit der Geschichte hinter der Party, einer scrollbaren Reihe von Postkarten und den wichtigsten Fakten.
- **Line-Up**, das alle zugesagten Gäste als ihren gewählten Vogel auf einem Festivalplakat zeigt.
- **FAQ** mit animierten, aufklappbaren Antworten.
- **Profilseite** zum Ändern der persönlichen Daten, der Zusage und des Vogels.
- **Zufallsvogel-Generator**, der eine zufällige Vogelart mit Bild, Beschreibung und weiterführendem Link zeigt.
- **Admin-Bereich** für Gäste, Artikel und Kommentare.

## Technik

- Python, Django
- Tailwind CSS v4 über django-tailwind
- JavaScript ohne Frameworks
- SQLite
- pandas (Aufbereitung der Daten)

## Vogeldaten

Der Zufallsvogel-Generator nutzt eine Liste von Vogelarten aus der **IOC World Bird List** (Lizenz CC BY 3.0), die mit pandas gefiltert wurde. Beschreibungen, Bilder und Links zu jeder Art wurden über die **Wikipedia-REST-Schnittstelle** abgerufen und als statische JSON-Datei gespeichert, die die Seite per `fetch` lädt. Die Inhalte von Wikipedia stehen unter CC BY-SA, jeder Vogel verlinkt auf seinen Wikipedia-Artikel.

## Loslegen

### Voraussetzungen

- Python 3.13 oder neuer
- Node.js und npm (für Tailwind)

### Lokal starten

Tailwind und den Django-Server in zwei Terminals starten:

### Umgebungsvariablen

Ohne diese Variablen läuft das Projekt im Entwicklungsmodus mit sicheren Standardwerten für lokal.

| Variable | Zweck |
|---|---|
| `PRODUCTION` | Auf `1` setzen, um den Debug-Modus auszuschalten |
| `DJANGO_SECRET_KEY` | Geheimer Schlüssel von Django für den Live-Betrieb |
| `EINLADUNGSCODE` | Einladungscode, der für die Registrierung nötig ist |

## Veröffentlichen

Das Projekt ist für einen WSGI-Host eingerichtet. Die Umgebungsvariablen werden in der WSGI-Konfiguration gesetzt, und die statischen Dateien werden aus dem Ordner `staticfiles` ausgeliefert.


## Quellen

- Vogelarten: IOC World Bird List, CC BY 3.0
- Beschreibungen und Bilder der Vögel: Wikipedia, CC BY-SA
- Icons: Heroicons
