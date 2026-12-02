# Scheda dati — Segnale

## Entità

- **Evento**: un appuntamento del festival. Gli eventi sono raccolti nella scheda `Eventi` del foglio Google `Segnale`.
- **Sede**: un luogo in cui si svolgono gli appuntamenti. Le sedi sono raccolte nella scheda `Sedi` dello stesso foglio.

## Campi di Evento

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | Numero intero | `2` |
| `titolo` | Testo | `Materia seconda` |
| `data` | Testo nel formato AAAA-MM-GG | `2026-06-12` |
| `orario` | Testo nel formato HH:MM | `14:00` |
| `categoria` | Testo | `Laboratorio` |
| `descrizione` | Testo | `Un laboratorio per osservare materiali di recupero e immaginare nuovi utilizzi attraverso piccoli esperimenti.` |
| `immagine` | Testo (percorso del file) | `assets/materia-seconda.svg` |
| `immagine_alt` | Testo alternativo dell’immagine | `Forme sovrapposte che richiamano campioni di materiali` |
| `sede_id` | Numero intero | `2` |

## Campi di Sede

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | Numero intero | `2` |
| `nome` | Testo | `Spazio Forma — Politecnico al Valentino` |
| `indirizzo` | Testo | `Via Mattioli 39, Torino` |

## Chiavi e relazione

Nei CSV pubblicati gli identificativi vengono letti come testo. La pagina associa ogni evento alla sua sede confrontando `Eventi.sede_id` con `Sedi.id`.

## Quantità

I file contengono **6 eventi e 3 sedi**.

## Aggiornamento

Chi ha accesso in modifica aggiorna le celle del foglio Google `Segnale`. Le schede `Eventi`, `Sedi` e `Notizie` sono pubblicate separatamente in formato CSV. La scheda `Notizie` raccoglie titolo, link e data dal feed ANSA Piemonte.

Per aggiornare il nome di una sede, si modifica la cella `nome` nella scheda `Sedi`. Dopo l’aggiornamento del CSV pubblicato, basta ricaricare la pagina. La modifica della cella non richiede un commit.

## Che cosa mostra la pagina

La pagina Programma legge i CSV pubblicati delle schede `Eventi` e `Sedi` con Papa Parse. Mostra una scheda per ogni evento, con immagine, titolo, data, orario, categoria, descrizione e nome della sede. Se `sede_id` non corrisponde a una sede, mostra «Sede da definire».

## Schema Evento–Sede

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita
    SEDE {
        int id PK
        string nome
        string indirizzo
    }
    EVENTO {
        int id PK
        string titolo
        string data
        string orario
        string categoria
        string descrizione
        string immagine
        string immagine_alt
        int sede_id FK
    }
```