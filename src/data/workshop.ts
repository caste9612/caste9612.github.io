import type { ImageMetadata } from 'astro';
import type { Text } from '../i18n/ui';
import type { Feature, Shot } from './projects';

import cncIcon from '../assets/workshop/cnc-monitor.png';
import sterlingIcon from '../assets/workshop/sterling.png';
import together from '../assets/workshop/together.webp';
import cncDepartment from '../assets/workshop/cnc-department.webp';
import cncMachine from '../assets/workshop/cnc-machine.webp';
import sterlingToday from '../assets/workshop/sterling-today.webp';
import sterlingDocument from '../assets/workshop/sterling-document.webp';

/** One of the two programs written for the family company: not public, no repository, no download. */
export interface WorkshopApp {
  slug: string;
  name: string;
  color: string;
  icon: ImageMetadata;
  squareIcon?: boolean;
  /** since when it is in use, in place of the version */
  status: Text;
  tagline: Text;
  need: Text;
  summary: Text;
  features: Feature[];
  /** the two screenshots of its card on the home page */
  shots: Shot[];
}

const cnc: WorkshopApp = {
  slug: 'cnc-monitor',
  name: 'CNC Monitor',
  color: '#8fb0cc',
  icon: cncIcon,
  status: { en: 'In production since July 2026', it: 'In produzione da luglio 2026' },
  tagline: { en: 'Monitoring of the CNC machines of the workshop.', it: "Monitoraggio delle macchine CNC dell'officina." },
  need: {
    en: 'Knowing what the machines produce, and connecting them for the 4.0 requirements.',
    it: 'Sapere cosa producono le macchine, e collegarle per i requisiti 4.0.',
  },
  summary: {
    en: 'Reads the Fanuc lathe and the Haas milling centre every two seconds, shows the department and the jobs, and sends the programs to the machines.',
    it: 'Legge ogni due secondi il tornio Fanuc e il centro di fresatura Haas, mostra il reparto e le commesse e manda i programmi alle macchine.',
  },
  features: [
    {
      glyph: 'robot',
      title: { en: 'The two machines', it: 'Le due macchine' },
      text: {
        en: 'Reads the two-channel Fanuc lathe through FOCAS and the Haas milling centre through MTConnect every two seconds: state, cycles and pieces, alarms, the program running and the connection. Recording never depends on the network, and the history is only ever added to.',
        it: 'Legge ogni due secondi il tornio Fanuc a due canali, via FOCAS, e il centro di fresatura Haas, via MTConnect: stato, cicli e pezzi, allarmi, programma in esecuzione e collegamento. La registrazione non dipende mai dalla rete e lo storico non viene mai riscritto.',
      },
    },
    {
      glyph: 'board',
      title: { en: 'Department and jobs', it: 'Reparto e commesse' },
      text: {
        en: 'A dashboard for the department and the office: each machine with its day, its availability by day, month and year and its alarms; the jobs with their progress; the catalog of parts with the programs of each machine. Part and job are recognised from the program.',
        it: "Una dashboard per reparto e ufficio: ogni macchina con la sua giornata, la disponibilità per giorno, mese e anno e gli allarmi; le commesse con l'avanzamento; il catalogo degli articoli con i programmi di ogni macchina. Articolo e commessa si riconoscono dal programma.",
      },
    },
    {
      glyph: 'send',
      title: { en: 'Programs and records', it: 'Programmi e registri' },
      text: {
        en: 'Sends part programs to the machines, checks the copy and keeps a log of every transfer. Every month it writes a report of the interconnection, chained with SHA-256 fingerprints, and it backs itself up every day.',
        it: "Manda i part program alle macchine, verifica la copia e tiene un registro di ogni invio. Ogni mese scrive un report dell'interconnessione, concatenato con impronte SHA-256, e ogni giorno fa il proprio backup.",
      },
    },
  ],
  shots: [
    {
      src: cncDepartment,
      caption: { en: 'CNC Monitor — Department', it: 'CNC Monitor — Reparto' },
      alt: {
        en: 'CNC Monitor, department: the lathe and the milling machine at work, with part, job, pieces done and the day hour by hour (invented data)',
        it: 'CNC Monitor, reparto: il tornio e la fresa in lavoro, con articolo, commessa, pezzi fatti e la giornata ora per ora (dati inventati)',
      },
    },
    {
      src: cncMachine,
      caption: { en: 'CNC Monitor — Machine', it: 'CNC Monitor — Macchina' },
      alt: {
        en: 'CNC Monitor, page of a machine: a month of work, with availability, stops and the pieces of each day by part (invented data)',
        it: 'CNC Monitor, pagina di una macchina: un mese di lavoro, con disponibilità, fermate e i pezzi di ogni giorno per articolo (dati inventati)',
      },
    },
  ],
};

const sterling: WorkshopApp = {
  slug: 'sterling',
  name: 'Sterling',
  color: '#2bb673',
  icon: sterlingIcon,
  status: { en: 'In use since November 2026', it: 'In uso da novembre 2026' },
  tagline: { en: 'The management software of the company.', it: "Il gestionale dell'azienda." },
  need: {
    en: 'Replacing the old management program, linked to the production.',
    it: 'Sostituire il vecchio gestionale, legato alla produzione.',
  },
  summary: {
    en: 'Customers, stock, delivery notes, the precious metal of customers and electronic invoices; it exchanges jobs and machining with CNC Monitor.',
    it: 'Clienti, magazzino, DDT, il metallo prezioso dei clienti e le fatture elettroniche; scambia commesse e lavorazioni con CNC Monitor.',
  },
  features: [
    {
      glyph: 'list',
      title: { en: 'Documents', it: 'Documenti' },
      text: {
        en: 'Offers, orders, delivery notes, immediate and end-of-month invoices and credit notes, with their PDFs and the FatturaPA XML for electronic invoicing, checked against the official schema.',
        it: "Offerte, ordini, DDT, fatture immediate e di fine mese e note di credito, con i loro PDF e l'XML FatturaPA per la fatturazione elettronica, controllato con lo schema ufficiale.",
      },
    },
    {
      glyph: 'library',
      title: { en: 'Stock and precious metal', it: 'Magazzino e metalli' },
      text: {
        en: 'Stock, goods at subcontractors and the precious metal received from customers and returned to them, with its running balance; the payments due, and a home page with what is open today.',
        it: 'Giacenze, merce presso i terzisti e il metallo prezioso ricevuto dai clienti e reso, con il saldo progressivo; gli incassi in scadenza, e una pagina iniziale con quello che è aperto oggi.',
      },
    },
    {
      glyph: 'check',
      title: { en: 'From the old program', it: 'Dal vecchio gestionale' },
      text: {
        en: 'Customers, suppliers and parts imported from the old management program, its documents of the last years kept for consultation, and every step compared with the documents the old program had issued.',
        it: 'Clienti, fornitori e articoli importati dal vecchio gestionale, i suoi documenti degli ultimi anni consultabili, e ogni passo confrontato con i documenti che il vecchio programma aveva emesso.',
      },
    },
  ],
  shots: [
    {
      src: sterlingToday,
      caption: { en: 'Sterling — Today', it: 'Sterling — Oggi' },
      alt: {
        en: 'Sterling, home page: open orders, delivery notes to invoice, payments due and next deliveries (invented data)',
        it: 'Sterling, pagina iniziale: ordini aperti, DDT da fatturare, incassi in scadenza e prossime consegne (dati inventati)',
      },
    },
    {
      src: sterlingDocument,
      caption: { en: 'Sterling — Delivery note', it: 'Sterling — DDT' },
      alt: {
        en: 'Sterling, a delivery note with the machining linked to each line and, next to it, its PDF (invented data)',
        it: 'Sterling, un DDT con le lavorazioni legate a ogni riga e, accanto, il suo PDF (dati inventati)',
      },
    },
  ],
};

export const workshop = {
  slug: 'workshop',
  color: '#8fb0cc',
  apps: [cnc, sterling],
  // the home page section
  eyebrow: { en: '02 — Custom software', it: '02 — Su misura' },
  sectionTitle: { en: 'Software for the family company', it: "Software per l'azienda di famiglia" },
  lede: {
    en: "Two programs I wrote for my family's manufacturing company, outside my job: one connects the CNC machines of the workshop, the other is the new management software, and they exchange data. They are not public, because they are made for this workshop, but they can be made available on request: the page says what they do, with screenshots made on invented data.",
    it: "Due programmi che ho scritto per l'azienda manifatturiera di famiglia, fuori dal mio lavoro: uno collega le macchine CNC dell'officina, l'altro è il nuovo gestionale, e si scambiano i dati. Non sono pubblici, perché sono fatti su misura per questa officina, ma si possono rendere disponibili su richiesta: la pagina dice cosa fanno, con schermate fatte su dati inventati.",
  },
  // the page
  crumb: { en: 'Custom software', it: 'Su misura' },
  title: { en: 'Workshop software', it: "Software per l'officina" },
  tagline: {
    en: "CNC Monitor and Sterling: two programs that work together, written for my family's manufacturing company.",
    it: "CNC Monitor e Sterling: due programmi che lavorano insieme, scritti per l'azienda manifatturiera di famiglia.",
  },
  meta: { en: 'Windows · in use in the company · available on request', it: 'Windows · in uso in azienda · disponibili su richiesta' },
  ask: { en: 'Ask about them', it: 'Chiedi informazioni' },
  problem: {
    en: 'The workshop has a two-channel Fanuc lathe and a Haas CNC milling centre. It had to connect them to the systems of the company for the 4.0 requirements and wanted to know what they produce; the old management program had to be replaced, and the production data stayed apart from orders and deliveries.',
    it: "L'officina ha un tornio Fanuc a due canali e un centro di fresatura CNC Haas. Doveva collegarli ai sistemi dell'azienda per i requisiti 4.0 e voleva sapere cosa producono; il vecchio gestionale andava sostituito, e i dati della produzione restavano separati da ordini e consegne.",
  },
  solution: {
    en: 'Two programs that work together. CNC Monitor reads the machines, records their work and sends them the programs; Sterling, the new management software, handles customers, stock, delivery notes and invoices. They exchange jobs and machining in the local network.',
    it: 'Due programmi che lavorano insieme. CNC Monitor legge le macchine, ne registra il lavoro e manda loro i programmi; Sterling, il nuovo gestionale, tiene clienti, magazzino, DDT e fatture. Si scambiano commesse e lavorazioni nella rete locale.',
  },
  overviewTitle: { en: 'What they do', it: 'Cosa fanno' },
  intro: {
    en: 'Both run on Windows PCs of the company: CNC Monitor in the department, next to the machines, since July 2026; Sterling in the office, since the end of November 2026, for now alongside the old management program. The screenshots are made on invented data.',
    it: "Girano tutti e due su PC Windows dell'azienda: CNC Monitor in reparto, accanto alle macchine, da luglio 2026; Sterling in ufficio, da fine novembre 2026, per ora in parallelo al vecchio gestionale. Le schermate sono fatte su dati inventati.",
  },
  togetherTitle: { en: 'Together', it: 'Insieme' },
  together: {
    en: 'Sterling gives CNC Monitor the customers, the parts and the open order lines; CNC Monitor gives back the catalog, the jobs and the machining done, which Sterling links to the deliveries. They talk over an HTTP API in the local network, paired with a code. The exchange was tested end to end on 22 November 2026 with the real installation packages.',
    it: "Sterling passa a CNC Monitor clienti, articoli e righe d'ordine aperte; CNC Monitor restituisce catalogo, commesse e lavorazioni fatte, che Sterling lega alle consegne. Si parlano con un'API HTTP nella rete locale, abbinati con un codice. Lo scambio è stato provato da capo a fondo il 22 novembre 2026 con i pacchetti di installazione veri.",
  },
  flow: {
    office: { en: 'Office', it: 'Ufficio' },
    department: { en: 'Department', it: 'Reparto' },
    machines: { en: 'Fanuc lathe · Haas milling centre', it: 'Tornio Fanuc · Fresa Haas' },
    toCnc: { en: 'customers, parts, orders', it: 'clienti, articoli, ordini' },
    toSterling: { en: 'catalog, jobs, machining', it: 'catalogo, commesse, lavorazioni' },
    toMachines: { en: 'programs', it: 'programmi' },
    fromMachines: { en: 'state, pieces, alarms', it: 'stato, pezzi, allarmi' },
  },
  onRequestTitle: { en: 'On request', it: 'Su richiesta' },
  onRequest: {
    en: 'CNC Monitor and Sterling are not public: they are built around this workshop, its machines, its documents and its way of working, with many changes made for it. They can be made available on request, adapted to another company.',
    it: "CNC Monitor e Sterling non sono pubblici: sono costruiti attorno a questa officina, alle sue macchine, ai suoi documenti e al suo modo di lavorare, con molte personalizzazioni. Si possono rendere disponibili su richiesta, adattati a un'altra azienda.",
  },
  detailsTitle: { en: 'Figures and stack', it: 'Numeri e tecnologie' },
  tiles: [
    { k: { en: 'Machines connected', it: 'Macchine collegate' }, v: { en: '2', it: '2' } },
    { k: { en: 'In use since', it: 'In uso da' }, v: { en: 'July and November 2026', it: 'luglio e novembre 2026' } },
    { k: { en: 'Automated tests', it: 'Test automatici' }, v: { en: '197 + 1,034', it: '197 + 1.034' } },
    { k: { en: 'Runs on', it: 'Sistema' }, v: { en: 'Windows', it: 'Windows' } },
  ],
  fourZeroTitle: { en: '4.0 requirements', it: 'Requisiti 4.0' },
  fourZero: [
    {
      en: 'CNC Monitor was designed to document the interconnection that the 4.0 requirements ask of capital goods for tax incentives: each machine is identified, receives its programs from the network, has its data linked to the jobs and a record of its connection over time. Computer control, safety and process monitoring belong to the machines themselves.',
      it: "CNC Monitor è pensato per documentare l'interconnessione che i requisiti 4.0 chiedono ai beni strumentali per le agevolazioni: ogni macchina è identificata, riceve i programmi dalla rete, ha i dati legati alle commesse e un registro del collegamento nel tempo. Controllo numerico, sicurezza e monitoraggio del processo sono delle macchine stesse.",
    },
    {
      en: 'In 2026 a sworn technical appraisal recognised the CNC milling centre as interconnected to this system for the 4.0 requirements.',
      it: 'Nel 2026 una perizia tecnica asseverata ha riconosciuto il centro di fresatura CNC come interconnesso a questo sistema ai fini dei requisiti 4.0.',
    },
  ] as Text[],
  stack: [
    { label: 'CNC Monitor', items: ['C#', '.NET 10', 'WPF', 'SQLite', 'FOCAS', 'MTConnect', 'Serilog', 'xUnit'] },
    { label: 'Sterling', items: ['C#', '.NET 10', 'ASP.NET Core', 'Blazor', 'PostgreSQL', 'EF Core', 'QuestPDF', 'xUnit'] },
  ],
  othersEyebrow: { en: 'Projects', it: 'Progetti' },
  othersTitle: { en: 'Open-source projects', it: 'Progetti open source' },
};

/** The four screenshots of the page: the two programs together, then CNC Monitor's two and Sterling's document. */
export const workshopShots: Shot[] = [
  {
    src: together,
    caption: { en: 'CNC Monitor and Sterling', it: 'CNC Monitor e Sterling' },
    alt: {
      en: "CNC Monitor's department page and, in front of it, Sterling's home page (invented data)",
      it: 'La pagina del reparto di CNC Monitor e, davanti, la pagina iniziale di Sterling (dati inventati)',
    },
  },
  ...cnc.shots,
  sterling.shots[1],
];
