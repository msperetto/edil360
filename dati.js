const sitoData = {
    // IMPOSTAZIONI GENERALI E CONTATTI
    // Qui puoi modificare tutte le informazioni di contatto dell'azienda
    contatti: {
        telefono: "+39 389 935 1567",
        email: "preventivi@edil360.it",
        indirizzo: "Brescia - BS",
        orari: "Lun - Ven: 08:00 - 18:00",
        whatsapp: "393899351567", // Numero per il link diretto Whatsapp (senza il +)
        instagram: "https://www.instagram.com/albyilmatto/" // Link al profilo Instagram
    },

    // TESTI DEL SITO
    // Modifica i testi principali che appaiono nelle varie sezioni del sito
    testi: {
        titoloPrincipale: "Costruiamo il tuo futuro, mattone dopo mattone",
        sottotitoloHero: "Azienda del settore delle costruzioni e ristrutturazioni nella provincia di Brescia con un approccio a 360 gradi.",
        bottoneHero: "Richiedi un Preventivo",

        chiSiamoTitolo: "Chi Siamo",
        chiSiamoTesto: "Edil 360 nasce dalla passione per l'eccellenza nell'edilizia. Da oltre dieci anni ci occupiamo di nuove costruzioni, ristrutturazioni di pregio e manutenzioni industriali. Il nostro team di esperti segue ogni progetto a 360 gradi, dall'ideazione fino alla consegna chiavi in mano, garantendo sempre la massima qualità dei materiali e la cura artigianale di ogni dettaglio. La soddisfazione del cliente è il nostro obiettivo principale.",

        serviziTitolo: "I Nostri Punti di Forza",
        serviziLista: [
            { icona: "fa-hard-hat", titolo: "Nuove Costruzioni", desc: "Realizziamo edifici civili e industriali partendo da zero, con le migliori tecnologie." },
            { icona: "fa-hammer", titolo: "Ristrutturazioni", desc: "Diamo nuova vita agli spazi esistenti, valorizzandoli con materiali di pregio." },
            { icona: "fa-leaf", titolo: "Efficienza Energetica", desc: "Interventi mirati per migliorare l'isolamento e ridurre l'impatto ambientale." },
            { icona: "fa-drafting-compass", titolo: "Progettazione", desc: "Supporto completo a 360 gradi, dai permessi alla progettazione degli interni." }
        ],

        portfolioTitolo: "I Nostri Lavori",
        portfolioSottotitolo: "Scopri alcuni dei nostri progetti più recenti e le sfide che abbiamo superato con successo.",

        primaDopoTitolo: "Prima e Dopo",
        primaDopoTesto: "La differenza si vede. Trascina lo slider per vedere la trasformazione dei nostri interventi di ristrutturazione.",

        contattiTitolo: "Richiedi un Preventivo Gratuito",
        contattiSottotitolo: "Compila il modulo sottostante oppure contattaci direttamente. Ti risponderemo in meno di 24 ore."
    },

    // GALLERIA FOTOGRAFICA
    // Aggiungi, rimuovi o modifica le immagini della galleria progetti.
    // L'immagine principale viene mostrata nella griglia, la "galleria" contiene le immagini extra visibili al click.
    progetti: [
        {
            immagine: "resources/images/foto1.jpeg",
            titolo: "Ristrutturazione Villa",
            desc: "Rifacimento facciata e isolamento termico",
            galleria: [
                "resources/images/foto1.jpeg",
                "resources/images/foto2.jpeg",
                "resources/images/foto3.jpeg"
            ]
        },
        {
            immagine: "resources/images/foto2.jpeg",
            titolo: "Interni Moderni",
            desc: "Nuova pavimentazione e impiantistica",
            galleria: [
                "resources/images/foto2.jpeg",
                "resources/images/foto4.jpeg"
            ]
        },
        {
            immagine: "resources/images/foto3.jpeg",
            titolo: "Edilizia Commerciale",
            desc: "Realizzazione di un nuovo negozio",
            galleria: [
                "resources/images/foto3.jpeg"
            ]
        },
        {
            immagine: "resources/images/foto4.jpeg",
            titolo: "Zona Giorno",
            desc: "Open space con finiture di lusso",
            galleria: [
                "resources/images/foto4.jpeg",
                "resources/images/foto5.jpeg"
            ]
        },
        {
            immagine: "resources/images/foto5.jpeg",
            titolo: "Esterni e Giardino",
            desc: "Sistemazione area esterna e piscina",
            galleria: [
                "resources/images/foto5.jpeg",
                "resources/images/foto6.jpeg"
            ]
        },
        {
            immagine: "resources/images/foto6.jpeg",
            titolo: "Rifacimento Tetto",
            desc: "Copertura ventilata e isolata",
            galleria: [
                "resources/images/foto6.jpeg",
                "resources/images/foto1.jpeg"
            ]
        }
    ],

    // SEZIONE PRIMA E DOPO (CAROSELLO)
    // Aggiungi più progetti per farli scorrere nel carosello.
    primaDopo: [
        {
            primaImmagine: "resources/images/foto8.jpeg",
            dopoImmagine: "resources/images/foto7.jpeg",
            descrizioneLavoro: "Ristrutturazione completa zona living con abbattimento tramezzi."
        },
        {
            primaImmagine: "resources/images/foto10.jpeg",
            dopoImmagine: "resources/images/foto9.jpeg",
            descrizioneLavoro: "Rifacimento totale bagno padronale."
        }
    ],

    // IMMAGINI DI LAYOUT E LOGHI
    loghi: {
        // Logo usato nella barra in alto (su sfondo scuro o chiaro)
        header: "resources/logo/fondo-scuro.png", // Usa fondo-scuro.png o fondo-chiaro-X.png a seconda dei gusti
        // Immagine usata come sfondo nella testata principale (Hero Section)
        sfondoHero: "resources/images/foto13.jpeg"
    }
};

// NON MODIFICARE QUESTA LINEA
window.sitoData = sitoData;
