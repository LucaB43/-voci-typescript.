# Voci — Sistema TypeScript per media e parità di genere

Progetto realizzato come esercizio finale del corso **Full Stack Development & Agents AI** (start2impact University).

Il progetto modella la struttura operativa di **Voci**, un media brand ipotetico che promuove la parità di genere nel mondo dei media, mettendo in relazione tre entità principali:

- **Professioniste dei media** (giornaliste, registe, produttrici...)
- **Programmi di formazione** (mentorship, laboratori, corsi tecnici)
- **Piattaforme di pubblicazione** (blog, YouTube, riviste partner)

## 🎯 Obiettivo

Dimostrare, tramite un piccolo sistema a oggetti in TypeScript, come la tecnologia possa supportare processi reali di un media brand: iscrizione a percorsi formativi e pubblicazione di contenuti realizzati dalle professioniste coinvolte.

## 🧱 Struttura del progetto

```
voci.ts   → interfacce, classi e simulazione di test
README.md → questo file
```

### Interfacce

| Interfaccia | Descrizione |
|---|---|
| `IProfessionistaMedia` | rappresenta una professionista dei media (nome, cognome, specializzazione, esperienza, interessi) |
| `IProgrammaFormazione` | rappresenta un programma di formazione/mentorship (titolo, descrizione, ambito, durata, partecipanti) |
| `IPiattaforma` | rappresenta una piattaforma di pubblicazione (nome, tipo, descrizione, categorie di contenuto) |

### Classi

Le classi `ProfessionistaMedia`, `ProgrammaFormazione` e `Piattaforma` implementano le rispettive interfacce e gestiscono la logica di collegamento:

- `ProfessionistaMedia.partecipaProgramma()` iscrive la professionista a un programma, delegando l'aggiunta effettiva al programma stesso.
- `ProgrammaFormazione.aggiungiPartecipante()` aggiunge la professionista all'elenco iscritti, evitando duplicati.
- `Piattaforma.pubblicaContenuto()` pubblica un contenuto associandolo alla professionista autrice.

## ▶️ Come eseguire il progetto

### Opzione 1 — CodePen (consigliata per la demo)
Il progetto è visualizzabile online su CodePen:
👉 **[https://codepen.io/Borje/pen/019fe8e2-cf6c-7dc3-9748-b68df8a225a7](https://codepen.io/Borje/pen/019fe8e2-cf6c-7dc3-9748-b68df8a225a7)**

### Opzione 2 — In locale
Requisiti: [Node.js](https://nodejs.org/) e TypeScript installati.

```bash
# 1. Clona il repository
git clone https://github.com/LucaB43/voci-typescript.git
cd voci-typescript

# 2. Installa TypeScript (se non già presente)
npm install -g typescript

# 3. Compila ed esegui
tsc voci.ts
node voci.js
```

L'output mostrerà in console l'intera simulazione: iscrizioni ai programmi, pubblicazione dei contenuti e riepiloghi finali.

## 💡 Scelte progettuali

- **Controllo anti-duplicati**: `aggiungiPartecipante` verifica che la professionista non sia già iscritta al programma, per riflettere un comportamento realistico di un sistema di gestione.
- **Incapsulamento**: gli array di storico (`programmiFrequentati`, `contenutiPubblicati`) sono privati, accessibili solo tramite i metodi delle rispettive classi.
- **Tipizzazione stretta**: la proprietà `tipo` di `IPiattaforma` è vincolata a un union type (`"stampato" | "online" | "audiovisivo"`) invece di una semplice stringa, per evitare valori non validi già in fase di compilazione.
- **Codice verificato in modalità `strict`**: il file compila senza errori con `tsc --strict`.

## 👤 Autore

Luca Borghetti — giornalista sportivo per [11contro11](https://www.11contro11.it/) e studente Full Stack Development & Agents AI presso start2impact University.

Repository: [github.com/LucaB43/voci-typescript](https://github.com/LucaB43/voci-typescript)

## 📄 Licenza

Progetto realizzato a scopo didattico.
