# Scheda dati — Segnale

## Entità

- **Evento** — un appuntamento del festival, registrato nella tabella `public.eventi` di Supabase.
- **Sede** — un luogo in cui si svolgono gli appuntamenti, registrato nella tabella `public.sedi` di Supabase.

## Campi di Evento

| Campo | Tipo Supabase | Descrizione |
|---|---|---|
| `id` | `int8` | Identificativo dell’evento e chiave primaria |
| `titolo` | `text` | Titolo dell’evento |
| `data` | `text` | Data nel formato AAAA-MM-GG |
| `orario` | `text` | Orario nel formato HH:MM |
| `categoria` | `text` | Categoria dell’evento, per esempio Laboratorio |
| `descrizione` | `text` | Descrizione dell’appuntamento |
| `immagine` | `text` | Percorso del file dell’immagine |
| `immagine_alt` | `text` | Testo alternativo dell’immagine |
| `sede_id` | `int8` | Chiave esterna verso `sedi.id` |

## Campi di Sede

| Campo | Tipo Supabase | Descrizione |
|---|---|---|
| `id` | `int8` | Identificativo della sede e chiave primaria |
| `nome` | `text` | Nome della sede nel festival |
| `indirizzo` | `text` | Indirizzo della sede |
| `luogo` | `text` | Nome del luogo fisico |
| `immagine` | `text` | Percorso della foto della sede |
| `immagine_alt` | `text` | Testo alternativo della foto |
| `latitudine` | `float8` | Latitudine per la mappa Leaflet facoltativa |
| `longitudine` | `float8` | Longitudine per la mappa Leaflet facoltativa |

## Chiavi e relazione

Una sede può ospitare zero o più eventi. La chiave esterna `eventi.sede_id → sedi.id` impedisce di salvare un riferimento a una sede inesistente. Il sito riceve gli identificativi come numeri.

## Accesso e aggiornamento

La Row Level Security è attiva su entrambe le tabelle. Ogni tabella ha una policy di sola lettura per `SELECT` con condizione `USING (true)`. Il ruolo `anon`, usato dai visitatori senza accesso, ha il permesso `SELECT`.

Chi gestisce i dati aggiorna eventi e sedi nel **Table Editor** del pannello Supabase. Dopo aver salvato, basta ricaricare il sito per vedere i dati aggiornati. Non serve un commit. La sezione Notizie usa il CSV della scheda Google dedicata, che raccoglie titolo, link e data dal feed ANSA Piemonte.

## Come il sito usa i dati

- **Programma** legge le due tabelle e mostra le schede degli eventi con il nome della sede. Se il riferimento è assente, mostra «Sede da definire».
- **Info e luoghi** genera la galleria e le schede da `sedi` e associa gli eventi tramite `sede_id`. La foto, il testo alternativo e la didascalia provengono dai dati della sede.

## Schema Evento–Sede

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita
    SEDE {
        int8 id PK
        text nome
        text indirizzo
        text luogo
        text immagine
        text immagine_alt
        float8 latitudine
        float8 longitudine
    }
    EVENTO {
        int8 id PK
        text titolo
        text data
        text orario
        text categoria
        text descrizione
        text immagine
        text immagine_alt
        int8 sede_id FK
    }
```
