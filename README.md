# Netflix Clone (React + OMDb + Epicode Comments API)

Piccola web app React ispirata all'interfaccia di Netflix, realizzata per esplorare titoli cinematografici tramite l'API di **OMDb** e gestire recensioni condivise tramite l'**API commenti di Epicode**.

## Funzionalità principali
- **Catalogo a righe**: righe tematiche di film (es. *Harry Potter*, *Avengers*, *Star Wars*) con caricamento tramite OMDb e controllo delle risposte (`checkOmdb`).
- **Ricerca film**: barra di ricerca nella navbar collegata ad `App.jsx` per cercare titoli e mostrare i risultati dedicati, con gestione del caso "nessun risultato".
- **Modale dettagli, trailer e recensioni**: cliccando su un film si apre una modale con schede per guardare l'anteprima trailer, leggere i dettagli estesi del film e aggiungere/eliminare recensioni salvate sull'API condivisa.
- **Variabili d'ambiente**: chiavi e token gestiti tramite file `.env` (non versionato).

## Extra implementati
Rispetto alla base richiesta, ho aggiunto qualche miglioria per rendere l'app più comoda e curata:
- **Modale a due schede (`Trailer & Reviews` e `Details & Plot`)**: permette sia di vedere trailer e commenti della community sia di consultare trama, cast, durata, valutazione IMDb e riconoscimenti del film.
- **Stato vuoto / film non trovato più curato in `MovieRow`**: invece di un semplice testo o alert scarno, mostra un riquadro dedicato con icona e messaggio chiaro quando la ricerca non trova titoli o va in errore.
- **Migliore leggibilità dei placeholder negli input**: regola CSS globale per rendere ben leggibili le scritte segnaposto (come `"Search and press enter..."` e `"Write your review..."`) su sfondo scuro.
- **Gestione più fluida di invio ed eliminazione recensioni**: disabilitazione temporanea durante le richieste e messaggi di feedback in caso di errore.

## Avvio del progetto
1. Live demo : https://lokill0.github.io/netflix-react/
2. Installa le dipendenze:
   ```bash
   npm install
