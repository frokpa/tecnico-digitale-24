# Tecnico Digitale 24

Sito vetrina statico per supporto tecnico-documentale a privati, studi e imprese.

## Funzionalità
- Presentazione servizi e pacchetti mensili con prezzi indicativi.
- Contatto telefonico e WhatsApp (numero confermato dal titolare).
- Richiesta preventivo con testo precompilato, invio manuale tramite WhatsApp.
- Risposta automatica WhatsApp h24 e ricontatto negli orari d'ufficio.
- Layout responsive, FAQ e navigazione con tastiera.

## Avvio locale
Aprire `index.html` oppure eseguire `python3 -m http.server 8000` dalla radice.

## Test
Eseguire `node --test tests/*.test.cjs` per verificare composizione del messaggio WhatsApp e validazione.

## Pubblicazione
GitHub conserva il codice sorgente. Per il sito commerciale scegliere un hosting statico compatibile con l'uso aziendale e collegarlo al ramo main. La pagina non richiede build. GitHub Pages ha restrizioni sull'uso per attività commerciali: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
Prima dell'apertura commerciale verificare dati identificativi del titolare, informativa privacy, condizioni dei servizi e attivazione del risponditore automatico su WhatsApp Business. Non sono presenti server, pagamenti, tracker o moduli di archiviazione delle richieste. Il modulo genera soltanto un collegamento a WhatsApp.

## Roadmap
- [x] Landing page
- [x] CTA e richiesta guidata WhatsApp
- [x] Pacchetti B2B e FAQ
- [x] Informative pubbliche e presa visione privacy (verifica periodica delle misure operative)
- [x] Caricamento sorgenti e test nel repository GitHub
- [ ] Collegamento a hosting compatibile con l'uso commerciale e controllo URL pubblico
- [ ] Verifica risponditore automatico e orari d'ufficio
- [ ] Pagine dedicate ai servizi, contatti e piano acquisizione clienti
- [ ] Valutare CRM e automazioni con conservazione dati concordata

## Privacy e risorse
- Font di sistema: nessun download di font da terzi. Nessun analytics, pixel o cookie pubblicitario nel codice sorgente.
- L'avviso cookie memorizza solo la chiusura in localStorage; tutti i CTA WhatsApp passano per una presa visione esplicita, il modulo non invia nulla al sito.
- Informative privacy e cookie pubbliche; verificare periodicamente conservazione effettiva dei dati, condizioni del fornitore hosting e trattamento delle conversazioni WhatsApp. Nessun nuovo tracker senza revisione delle informative e consenso preventivo.
