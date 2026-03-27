const sitoData = {
    // IMPOSTAZIONI GENERALI E CONTATTI
    // Qui puoi modificare tutte le informazioni di contatto dell'azienda
    contatti: {
        telefono: "+39 389 935 1567",
        email: "alberto.edil360@gmail.com",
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
            immagine: "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.10.49.jpeg",
            titolo: "Ristrutturazione Completa",
            desc: "Galleria del primo progetto finito",
            galleria: [
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.04.53.jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.04.54(1).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.04.54(2).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.04.54(3).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.04.54(5).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.04.54.jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.09(1).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.09(2).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.09(3).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.10(1).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.10(2).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.10.jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.11(1).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.11(3).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.11(4).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.11.jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.12(1).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.12.jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.13(1).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.13(2).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.13.jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.16(1).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.16(2).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.16(3).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.16(4).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.16(5).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.16(6).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.16(7).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.16.jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.17(1).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.08.17(2).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.10.48(1).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.10.49(1).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.10.49.jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.10.54(1).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.10.54(2).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.10.54.jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.10.58(1).jpeg",
                "resources/images/projects/p1/WhatsApp Image 2026-03-11 at 22.10.58.jpeg"
            ]
        },
        {
            immagine: "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.44.jpeg",
            titolo: "Interni d'Autore",
            desc: "Galleria del secondo progetto finito",
            galleria: [
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.12.19(1).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.12.19.jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.12.20(1).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.12.20(2).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.12.20(3).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.12.20.jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.44.jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.45(1).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.45(2).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.45(3).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.45(4).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.51.jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.52(1).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.52(2).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.52(3).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.52(4).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.52(5).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.52(6).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.52.jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.53(1).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.53(2).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.53(3).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.53(4).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.53.jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.54(1).jpeg",
                "resources/images/projects/p2/WhatsApp Image 2026-03-11 at 22.19.54.jpeg"
            ]
        },
        {
            immagine: "resources/images/projects/p3-random/foto1.jpeg",
            titolo: "Altri Lavori",
            desc: "Galleria di foto varie",
            galleria: [
                "resources/images/projects/p3-random/foto1.jpeg",
                "resources/images/projects/p3-random/foto2.jpeg",
                "resources/images/projects/p3-random/foto3.jpeg",
                "resources/images/projects/p3-random/foto4.jpeg",
                "resources/images/projects/p3-random/foto5.jpeg",
                "resources/images/projects/p3-random/foto6.jpeg",
                "resources/images/projects/p3-random/foto7.jpeg",
                "resources/images/projects/p3-random/foto8.jpeg",
                "resources/images/projects/p3-random/foto9.jpeg",
                "resources/images/projects/p3-random/foto10.jpeg",
                "resources/images/projects/p3-random/foto11.jpeg",
                "resources/images/projects/p3-random/foto12.jpeg",
                "resources/images/projects/p3-random/foto13.jpeg"
            ]
        }
    ],

    // SEZIONE PRIMA E DOPO (CAROSELLO)
    primaDopo: [
        {
            primaImmagine: "resources/images/prima-dopo/p1-1-prima.jpeg",
            dopoImmagine: "resources/images/prima-dopo/p1-1-dopo.jpeg",
            descrizioneLavoro: "Progetto 1 - Ristrutturazione fase 1"
        },
        {
            primaImmagine: "resources/images/prima-dopo/p1-2-prima.jpeg",
            dopoImmagine: "resources/images/prima-dopo/p1-2-dopo.jpeg",
            descrizioneLavoro: "Progetto 1 - Ristrutturazione fase 2"
        },
        {
            primaImmagine: "resources/images/prima-dopo/p2-1-prima.jpeg",
            dopoImmagine: "resources/images/prima-dopo/p2-1-dopo.jpeg",
            descrizioneLavoro: "Progetto 2 - Trasformazione completa"
        }
    ],

    // IMMAGINI DI LAYOUT E LOGHI
    loghi: {
        // Logo usato nella barra in alto (su sfondo scuro o chiaro)
        header: "resources/logo/Logo_bianco.png", // Usa Logo_colori.png o Logo_nero.png a seconda dei gusti
        // Immagine usata come sfondo nella testata principale (Hero Section)
        sfondoHero: "resources/images/foto13.jpeg"
    }
};

// NON MODIFICARE QUESTA LINEA
window.sitoData = sitoData;
