/* ============================================================
   PROGETTO "VOCI"
   Sistema TypeScript per la gestione di un media brand
   che promuove la parità di genere nel mondo dei media.

   Autore: Luca Borghetti
   ============================================================ */


/* ------------------------------------------------------------
   1. INTERFACCE
   ------------------------------------------------------------ */

/**
 * Rappresenta una donna che lavora o aspira a lavorare nei media.
 */
interface IProfessionistaMedia {
  nome: string;
  cognome: string;
  specializzazione: string; // es. giornalismo, regia, produzione
  esperienza: number; // anni di esperienza
  interessi: string[];

  partecipaProgramma(programma: IProgrammaFormazione): void;
}

/**
 * Rappresenta un programma di formazione, mentorship o sviluppo
 * professionale offerto da Voci.
 */
interface IProgrammaFormazione {
  titolo: string;
  descrizione: string;
  ambitoSpecializzazione: string;
  durata: string; // es. "3 mesi", "6 settimane"
  partecipanti: IProfessionistaMedia[];

  aggiungiPartecipante(professionista: IProfessionistaMedia): void;
}

/**
 * Rappresenta una piattaforma di pubblicazione (tradizionale o
 * digitale) che collabora con Voci.
 */
interface IPiattaforma {
  nome: string;
  tipo: "stampato" | "online" | "audiovisivo";
  descrizione: string;
  categorieContenuto: string[];

  pubblicaContenuto(professionista: IProfessionistaMedia, contenuto: string): void;
}


/* ------------------------------------------------------------
   2. CLASSI
   ------------------------------------------------------------ */

class ProfessionistaMedia implements IProfessionistaMedia {
  nome: string;
  cognome: string;
  specializzazione: string;
  esperienza: number;
  interessi: string[];

  // Tengo traccia anche lato "professionista" dei programmi a cui partecipa,
  // così posso stampare un riepilogo completo del suo percorso.
  private programmiFrequentati: IProgrammaFormazione[] = [];

  constructor(
    nome: string,
    cognome: string,
    specializzazione: string,
    esperienza: number,
    interessi: string[]
  ) {
    this.nome = nome;
    this.cognome = cognome;
    this.specializzazione = specializzazione;
    this.esperienza = esperienza;
    this.interessi = interessi;
  }

  partecipaProgramma(programma: IProgrammaFormazione): void {
    // Delego alla classe ProgrammaFormazione l'aggiunta effettiva,
    // mantenendo la logica di collegamento in un unico punto.
    programma.aggiungiPartecipante(this);
    this.programmiFrequentati.push(programma);

    console.log(
      `✅ ${this.nome} ${this.cognome} si è iscritta al programma "${programma.titolo}".`
    );
  }

  mostraProfilo(): void {
    console.log(
      `👩 ${this.nome} ${this.cognome} | ${this.specializzazione} | ${this.esperienza} anni di esperienza | Interessi: ${this.interessi.join(", ")}`
    );
    if (this.programmiFrequentati.length > 0) {
      const titoli = this.programmiFrequentati.map((p) => p.titolo).join(", ");
      console.log(`   📚 Programmi frequentati: ${titoli}`);
    }
  }
}

class ProgrammaFormazione implements IProgrammaFormazione {
  titolo: string;
  descrizione: string;
  ambitoSpecializzazione: string;
  durata: string;
  partecipanti: IProfessionistaMedia[] = [];

  constructor(
    titolo: string,
    descrizione: string,
    ambitoSpecializzazione: string,
    durata: string
  ) {
    this.titolo = titolo;
    this.descrizione = descrizione;
    this.ambitoSpecializzazione = ambitoSpecializzazione;
    this.durata = durata;
  }

  aggiungiPartecipante(professionista: IProfessionistaMedia): void {
    // Evito duplicati: una professionista non può iscriversi due volte
    // allo stesso programma.
    const giaIscritta = this.partecipanti.some(
      (p) => p.nome === professionista.nome && p.cognome === professionista.cognome
    );

    if (giaIscritta) {
      console.log(
        `⚠️ ${professionista.nome} ${professionista.cognome} è già iscritta a "${this.titolo}".`
      );
      return;
    }

    this.partecipanti.push(professionista);
  }

  mostraPartecipanti(): void {
    console.log(`\n📖 Programma: "${this.titolo}" (${this.durata})`);
    console.log(`   Ambito: ${this.ambitoSpecializzazione}`);
    console.log(`   Descrizione: ${this.descrizione}`);
    if (this.partecipanti.length === 0) {
      console.log("   Nessuna partecipante iscritta al momento.");
    } else {
      console.log("   Partecipanti:");
      this.partecipanti.forEach((p) =>
        console.log(`     - ${p.nome} ${p.cognome} (${p.specializzazione})`)
      );
    }
  }
}

class Piattaforma implements IPiattaforma {
  nome: string;
  tipo: "stampato" | "online" | "audiovisivo";
  descrizione: string;
  categorieContenuto: string[];

  // Archivio interno dei contenuti pubblicati, utile per un riepilogo finale.
  private contenutiPubblicati: { autrice: string; contenuto: string }[] = [];

  constructor(
    nome: string,
    tipo: "stampato" | "online" | "audiovisivo",
    descrizione: string,
    categorieContenuto: string[]
  ) {
    this.nome = nome;
    this.tipo = tipo;
    this.descrizione = descrizione;
    this.categorieContenuto = categorieContenuto;
  }

  pubblicaContenuto(professionista: IProfessionistaMedia, contenuto: string): void {
    this.contenutiPubblicati.push({
      autrice: `${professionista.nome} ${professionista.cognome}`,
      contenuto,
    });

    console.log(
      `📰 [${this.nome} - ${this.tipo}] ha pubblicato un contenuto di ${professionista.nome} ${professionista.cognome}: "${contenuto}"`
    );
  }

  mostraContenutiPubblicati(): void {
    console.log(`\n📡 Piattaforma: ${this.nome} (${this.tipo})`);
    console.log(`   Categorie: ${this.categorieContenuto.join(", ")}`);
    if (this.contenutiPubblicati.length === 0) {
      console.log("   Nessun contenuto pubblicato finora.");
    } else {
      this.contenutiPubblicati.forEach((c) =>
        console.log(`     - "${c.contenuto}" di ${c.autrice}`)
      );
    }
  }
}


/* ------------------------------------------------------------
   3. ISTANZE DI TEST
   ------------------------------------------------------------ */

console.log("=== VOCI - Sistema di gestione media & parità di genere ===\n");

// --- Professioniste dei media ---
const giulia = new ProfessionistaMedia(
  "Giulia",
  "Ferrari",
  "giornalismo",
  4,
  ["politica", "diritti civili", "inchieste"]
);

const sara = new ProfessionistaMedia(
  "Sara",
  "Colombo",
  "regia",
  2,
  ["documentari", "storytelling visivo"]
);

const anita = new ProfessionistaMedia(
  "Anita",
  "Romano",
  "produzione video",
  6,
  ["montaggio", "produzione esecutiva", "social media"]
);

// --- Programmi di formazione ---
const mentorshipGiornalismo = new ProgrammaFormazione(
  "Mentorship in Giornalismo d'Inchiesta",
  "Percorso di affiancamento con giornaliste senior per lo sviluppo di inchieste indipendenti.",
  "giornalismo",
  "3 mesi"
);

const laboratorioRegia = new ProgrammaFormazione(
  "Laboratorio di Regia Documentaria",
  "Workshop pratico per imparare le tecniche di regia applicate al documentario sociale.",
  "regia",
  "6 settimane"
);

const corsoProduzione = new ProgrammaFormazione(
  "Corso Avanzato di Produzione Video",
  "Formazione tecnica su produzione ed editing per contenuti multipiattaforma.",
  "produzione",
  "2 mesi"
);

// --- Piattaforme di pubblicazione ---
const blogVoci = new Piattaforma(
  "Voci Blog",
  "online",
  "Il blog ufficiale di Voci, spazio di approfondimento e narrazione.",
  ["attualità", "interviste", "opinioni"]
);

const canaleYouTube = new Piattaforma(
  "Voci YouTube Channel",
  "audiovisivo",
  "Canale YouTube dedicato a video, interviste e documentari.",
  ["documentari", "interviste video", "reportage"]
);

const rivistaPartner = new Piattaforma(
  "Rivista Equità",
  "stampato",
  "Rivista cartacea partner che ospita periodicamente contenuti firmati da Voci.",
  ["società", "cultura", "diritti"]
);


/* ------------------------------------------------------------
   4. TEST DELLA LOGICA DI COLLEGAMENTO
   ------------------------------------------------------------ */

console.log("--- Iscrizioni ai programmi di formazione ---");
giulia.partecipaProgramma(mentorshipGiornalismo);
sara.partecipaProgramma(laboratorioRegia);
anita.partecipaProgramma(corsoProduzione);

// Iscrivo Giulia anche a un secondo programma, per mostrare che
// una professionista può frequentare più corsi.
giulia.partecipaProgramma(corsoProduzione);

// Provo un'iscrizione duplicata per testare il controllo anti-duplicati.
giulia.partecipaProgramma(mentorshipGiornalismo);

console.log("\n--- Pubblicazione dei contenuti sulle piattaforme ---");
blogVoci.pubblicaContenuto(
  giulia,
  "Inchiesta: la rappresentanza femminile nei consigli di amministrazione italiani"
);
canaleYouTube.pubblicaContenuto(
  sara,
  "Documentario: donne che dirigono, storie dal set"
);
rivistaPartner.pubblicaContenuto(
  anita,
  "Reportage fotografico: dietro le quinte di una redazione inclusiva"
);
canaleYouTube.pubblicaContenuto(
  anita,
  "Speciale: come si produce un video inclusivo, dalla scrittura al montaggio"
);

console.log("\n--- Riepilogo profili professioniste ---");
giulia.mostraProfilo();
sara.mostraProfilo();
anita.mostraProfilo();

console.log("\n--- Riepilogo programmi di formazione ---");
mentorshipGiornalismo.mostraPartecipanti();
laboratorioRegia.mostraPartecipanti();
corsoProduzione.mostraPartecipanti();

console.log("\n--- Riepilogo piattaforme ---");
blogVoci.mostraContenutiPubblicati();
canaleYouTube.mostraContenutiPubblicati();
rivistaPartner.mostraContenutiPubblicati();

console.log("\n=== Fine simulazione ===");
