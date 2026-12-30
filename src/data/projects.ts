import type { ImageMetadata } from 'astro';
import type { Text } from '../i18n/ui';
import type { GlyphName } from '../lib/glyphs';

import orbitIcon from '../assets/projects/orbit/icon.svg';
import orbitEditor from '../assets/projects/orbit/editor.webp';
import orbitActivity from '../assets/projects/orbit/activity.webp';
import orbitGit from '../assets/projects/orbit/git.webp';
import orbitDocs from '../assets/projects/orbit/docs.webp';
import orbitSolution from '../assets/projects/orbit/solution.webp';
import orbitNotifications from '../assets/projects/orbit/notifications.webp';
import orbitDocuments from '../assets/projects/orbit/documents.webp';
import pulseIcon from '../assets/projects/pulse/icon.png';
import pulseDark from '../assets/projects/pulse/dark.webp';
import pulseLight from '../assets/projects/pulse/light.webp';
import prismIcon from '../assets/projects/prism/icon.png';
import prismCatalog from '../assets/projects/prism/catalog.webp';
import prismSpace from '../assets/projects/prism/space.webp';
import prismSearch from '../assets/projects/prism/search.webp';
import prismDuplicates from '../assets/projects/prism/duplicates.webp';
import prismSimilar from '../assets/projects/prism/similar.webp';
import prismHealth from '../assets/projects/prism/health.webp';
import argusIcon from '../assets/projects/argus/icon.svg';
import argusMetrics from '../assets/projects/argus/metrics.webp';
import argusFlame from '../assets/projects/argus/flame.webp';
import argusGuide from '../assets/projects/argus/guide.webp';
import coveIcon from '../assets/projects/cove/icon.png';
import covePanel from '../assets/projects/cove/panel.webp';
import coveScene from '../assets/projects/cove/scene.webp';
import inlayIcon from '../assets/projects/inlay/icon.png';
import inlayBoard from '../assets/projects/inlay/board.webp';
import inlayMosaic from '../assets/projects/inlay/mosaic.webp';
import inlayMosaicNear from '../assets/projects/inlay/mosaic-near.webp';
import inlaySearch from '../assets/projects/inlay/search.webp';
import inlayMove from '../assets/projects/inlay/move.webp';
import stiloIcon from '../assets/projects/stilo/icon.png';
import stiloCode from '../assets/projects/stilo/code.webp';
import stiloNote from '../assets/projects/stilo/note.webp';
import stiloSearch from '../assets/projects/stilo/search.webp';
import stiloCommands from '../assets/projects/stilo/commands.webp';
import ledgeIcon from '../assets/projects/ledge/icon.png';
import ledgeLauncher from '../assets/projects/ledge/launcher.webp';
import ledgeZones from '../assets/projects/ledge/zones.webp';
import ledgeVolume from '../assets/projects/ledge/volume.webp';
import ledgeKeys from '../assets/projects/ledge/keys.webp';

export interface Feature {
  glyph: GlyphName;
  title: Text;
  text: Text;
}

export interface Shot {
  src: ImageMetadata;
  caption: Text;
  alt: Text;
}

/** One of the four boxes in the "Details" section of a project page. */
export type Tile =
  | { k: 'platform' }
  | { k: 'installer' | 'downloadSize'; asset: RegExp }
  | { k: 'program' | 'requires'; v: string }
  | { k: 'installation'; v: 'notNeeded' }
  | { k: 'runtime'; v: 'included' }
  | { k: 'license' }
  | { k: 'source' }
  | { k: 'releases' };

export interface Project {
  slug: string;
  name: string;
  /** accent colour of the project */
  color: string;
  icon: ImageMetadata;
  /** the icon is an opaque square and needs rounded corners */
  squareIcon?: boolean;
  /** shown large on the home page */
  main?: boolean;
  /** free to download, but its source code is not public: it has its own section on the home page */
  closed?: boolean;
  /** kind of application, for search engines (schema.org applicationCategory) */
  category: 'DeveloperApplication' | 'UtilitiesApplication' | 'MultimediaApplication';
  platform: Text;
  /** platform in the download button */
  downloadFor: Text;
  tagline: Text;
  /** short label in the "other projects" row */
  short: Text;
  /** text on the home page card, main projects only */
  summary?: Text;
  /** the problem in one line, on the home page card */
  need: Text;
  /** the two boxes at the top of the project page: the problem that led to the tool, and how it solves it */
  problem: Text;
  solution: Text;
  intro: Text;
  features: Feature[];
  requirements: Text[];
  stack: string[];
  /** licence stated in the README, used when GitHub does not detect a licence file */
  statedLicense?: string;
  /** screenshots of the project page; the home page card shows the first three */
  shots: Shot[];
  /** how screenshots fill their frame: cover (wide app windows) or contain */
  shotFit: 'cover' | 'contain';
  tiles: Tile[];
}

export const projects: Project[] = [
  {
    slug: 'orbit',
    category: 'DeveloperApplication',
    name: 'Orbit',
    color: '#7c5cff',
    icon: orbitIcon,
    main: true,
    platform: { en: 'Windows and Linux', it: 'Windows e Linux' },
    downloadFor: { en: 'Windows and Linux', it: 'Windows e Linux' },
    tagline: {
      en: 'Lightweight IDE designed to work alongside Claude Code.',
      it: 'IDE leggero pensato per lavorare insieme a Claude Code.',
    },
    short: { en: 'IDE for Claude Code', it: 'IDE per Claude Code' },
    summary: {
      en: 'File explorer, code editor, git and an integrated terminal running Claude Code, in a small desktop app. Files changed by Claude reload on their own and are highlighted in the tree.',
      it: "Esplora file, editor, git e un terminale integrato con Claude Code, in una piccola app desktop. I file modificati da Claude si ricaricano da soli e sono evidenziati nell'albero.",
    },
    need: {
      en: "Following Claude Code's work across several projects, without a heavy IDE.",
      it: 'Seguire il lavoro di Claude Code su più progetti senza un IDE pesante.',
    },
    problem: {
      en: "Working with Claude Code in a terminal, I couldn't see what it was changing in the project without opening a heavy IDE, and with several repositories and chats open it was easy to lose track.",
      it: 'Lavorando con Claude Code nel terminale non vedevo cosa cambiava nel progetto senza aprire un IDE pesante, e con più repository e più chat aperte era facile perdere il filo.',
    },
    solution: {
      en: 'A light editor to keep next to Claude. It shows the real file tree with the changes as they happen, keeps chats and repositories side by side, and its Activity view rebuilds the work done in each project.',
      it: "Un editor leggero da tenere accanto a Claude. Mostra l'albero vero con le modifiche mentre avvengono, tiene affiancati chat e repository, e la vista Activity ricostruisce il lavoro fatto in ogni progetto.",
    },
    intro: {
      en: 'Orbit is a small desktop editor to keep next to Claude Code: it shows the whole project, edits files, handles git and runs Claude Code in an integrated terminal. Several repositories stay open as tabs in one window. It is not a full IDE: there is no language server, debugger or refactoring.',
      it: 'Orbit è un piccolo editor desktop da tenere accanto a Claude Code: mostra tutto il progetto, modifica i file, gestisce git ed esegue Claude Code in un terminale integrato. Più repository restano aperti come schede nella stessa finestra. Non è un IDE completo: non ci sono language server, debugger o refactoring.',
    },
    features: [
      {
        glyph: 'folder',
        title: { en: 'Repositories and files', it: 'Repository e file' },
        text: {
          en: 'Each repository is a tab with its own color, and can move to a window of its own. The tree shows the real file system with git changes as they happen; folders you rarely open, like build output, go on the Shelf below it. For .NET repositories it can also show the solution, as Visual Studio does, with Build and Run.',
          it: "Ogni repository è una scheda con il suo colore e può passare in una finestra sua. L'albero mostra il file system reale con le modifiche git mentre avvengono; le cartelle che apri di rado, come l'output delle build, vanno nello Shelf sotto l'albero. Nei repository .NET può mostrare anche la solution, come Visual Studio, con Build e Run.",
        },
      },
      {
        glyph: 'editor',
        title: { en: 'Editor', it: 'Editor' },
        text: {
          en: 'CodeMirror 6 with about 140 languages loaded on demand, up to six editor groups, Markdown preview, images and PDFs. The HTML documents Claude writes open in a visual editor, still a preview, and new ones can start from a template. Files changed on disk reload by themselves.',
          it: "CodeMirror 6 con circa 140 linguaggi caricati quando servono, fino a sei gruppi di editor, anteprima del Markdown, immagini e PDF. I documenti HTML scritti da Claude si aprono in un editor visuale, ancora in anteprima, e i nuovi possono partire da un modello. I file modificati su disco si ricaricano da soli.",
        },
      },
      {
        glyph: 'compass',
        title: { en: 'Code navigation', it: 'Navigazione nel codice' },
        text: {
          en: 'A project symbol index built without a language server: go to definition, base types and implementers, and a line above each class and function with its references and implementations.',
          it: 'Un indice dei simboli del progetto costruito senza language server: vai alla definizione, tipi base e implementazioni, e una riga sopra ogni classe e funzione con i suoi riferimenti e le implementazioni.',
        },
      },
      {
        glyph: 'terminal',
        title: { en: 'Terminal', it: 'Terminale' },
        text: {
          en: 'Real terminals in tabs, up to six Claude chats or shells side by side, clickable file paths and links. Terminals and Claude chats come back, with their conversations, when Orbit reopens.',
          it: 'Terminali veri in schede, fino a sei chat di Claude o shell affiancate, percorsi e link cliccabili. Terminali e chat di Claude tornano, con le loro conversazioni, quando Orbit si riapre.',
        },
      },
      {
        glyph: 'git',
        title: { en: 'Git', it: 'Git' },
        text: {
          en: 'Status, diff, staging, commits, branches and a commit graph, through libgit2. Fetch, pull and push run the real git command in a terminal.',
          it: 'Stato, diff, staging, commit, branch e grafo dei commit, tramite libgit2. Fetch, pull e push eseguono il vero comando git in un terminale.',
        },
      },
      {
        glyph: 'spark',
        title: { en: 'Claude Code', it: 'Claude Code' },
        text: {
          en: 'A timeline of the work Claude did in every repository, titled with its commits, a Claude menu with prompt shortcuts, and one notice, with a soft chime, listing the chats that are waiting for you.',
          it: 'Una cronologia del lavoro fatto da Claude in ogni repository, con i titoli dei commit, un menu Claude con prompt pronti e un solo avviso, con un suono leggero, che elenca le chat che ti aspettano.',
        },
      },
    ],
    requirements: [
      {
        en: 'Windows with WebView2, which comes with Windows 11. The installer is available as .exe or .msi; new versions are then offered from GitHub and install in place with one click.',
        it: "Windows con WebView2, già presente in Windows 11. L'installer è disponibile come .exe o .msi; poi le versioni nuove arrivano da GitHub e si installano con un clic.",
      },
      {
        en: 'Linux: an AppImage for any distribution, a .deb for Debian and Ubuntu, an .rpm for Fedora and openSUSE, and a PKGBUILD for Arch. Orbit uses the WebKitGTK of the system, present on most desktops (the AppImage brings its own), and updates itself there too; the Arch package is updated by pacman.',
        it: "Linux: un AppImage per qualsiasi distribuzione, un .deb per Debian e Ubuntu, un .rpm per Fedora e openSUSE e un PKGBUILD per Arch. Orbit usa il WebKitGTK del sistema, presente nella maggior parte dei desktop (l'AppImage ha il suo), e si aggiorna da solo anche lì; il pacchetto per Arch lo aggiorna pacman.",
      },
    ],
    stack: ['Rust', 'Tauri 2', 'Svelte 5', 'TypeScript', 'Tailwind CSS 4', 'CodeMirror 6', 'xterm.js', 'libgit2'],
    statedLicense: 'MIT',
    shots: [
      {
        src: orbitEditor,
        caption: { en: 'Editor and Claude chats', it: 'Editor e chat di Claude' },
        alt: {
          en: 'Orbit on the Prism repository: the file tree with the Shelf below it, a Rust file with the test Claude has just added marked in the margin, the scratchpad underneath, and three Claude Code chats side by side, one showing its edit',
          it: "Orbit sul repository di Prism: l'albero dei file con lo Shelf sotto, un file Rust con il test appena aggiunto da Claude segnato nel margine, lo scratchpad sotto, e tre chat di Claude Code affiancate, una con la sua modifica",
        },
      },
      {
        src: orbitActivity,
        caption: { en: 'Activity', it: 'Activity' },
        alt: {
          en: "Orbit's Activity view: the work Claude did in five repositories, one column each, with a unit open showing its request, its files and its commit",
          it: 'La vista Activity di Orbit: il lavoro fatto da Claude in cinque repository, una colonna ciascuno, con una unità aperta che mostra la richiesta, i file e il commit',
        },
      },
      {
        src: orbitSolution,
        caption: { en: 'Solution view', it: 'Vista Solution' },
        alt: {
          en: "Inlay's solution in the Solution view, with projects, dependencies and nested files, two editor groups with reference counts, and a build in the terminal",
          it: 'La solution di Inlay nella vista Solution, con progetti, dipendenze e file annidati, due gruppi di editor con il numero di riferimenti, e una build nel terminale',
        },
      },
      {
        src: orbitDocuments,
        caption: { en: 'HTML documents', it: 'Documenti HTML' },
        alt: {
          en: "A test report in HTML open in Orbit's visual editor: a two-column section with a chart, and on the side the list of sections and the chart data in a grid",
          it: "Un rapporto di prova in HTML aperto nell'editor visuale di Orbit: una sezione su due colonne con un grafico, e a lato l'elenco delle sezioni e i dati del grafico in una griglia",
        },
      },
      {
        src: orbitGit,
        caption: { en: 'Git graph and diff', it: 'Grafo Git e diff' },
        alt: {
          en: "Prism's Git Graph with branches and tags, the diff of a commit beside it, and the change made by Claude in the Source Control panel",
          it: 'Il Git Graph di Prism con branch e tag, accanto il diff di un commit, e nel pannello Source Control la modifica fatta da Claude',
        },
      },
      {
        src: orbitDocs,
        caption: { en: 'Docs view', it: 'Vista Docs' },
        alt: {
          en: "Pulse's documentation in the Docs view: a Markdown file in reading mode with its outline, next to a terminal",
          it: 'La documentazione di Pulse nella vista Docs: un file Markdown in modalità lettura con il suo indice, accanto a un terminale',
        },
      },
      {
        src: orbitNotifications,
        caption: { en: 'Notifications', it: 'Notifiche' },
        alt: {
          en: 'The notification list with two Claude chats of another repository waiting, over two files of the site code',
          it: "L'elenco delle notifiche con due chat di Claude di un altro repository in attesa, sopra due file del codice del sito",
        },
      },
    ],
    shotFit: 'cover',
    tiles: [{ k: 'platform' }, { k: 'installer', asset: /-setup\.exe$/i }, { k: 'program', v: '~7 MB' }, { k: 'license' }],
  },
  {
    slug: 'pulse',
    category: 'UtilitiesApplication',
    name: 'Pulse',
    color: '#69f0ae',
    icon: pulseIcon,
    main: true,
    platform: { en: 'Windows 10/11', it: 'Windows 10/11' },
    downloadFor: { en: 'Windows', it: 'Windows' },
    tagline: { en: 'System monitor widget for Windows.', it: 'Widget di monitoraggio del sistema per Windows.' },
    short: { en: 'System monitor', it: 'Monitor di sistema' },
    summary: {
      en: 'CPU with one bar per core, RAM, GPU, network, disk and top programs, in a small window that starts with Windows and remembers its position and size.',
      it: 'CPU con una barra per core, RAM, GPU, rete, disco e programmi principali, in una piccola finestra che parte con Windows e ricorda posizione e dimensioni.',
    },
    need: {
      en: 'Keeping an eye on the system without opening Task Manager.',
      it: "Tenere d'occhio il sistema senza aprire Gestione attività.",
    },
    problem: {
      en: "Task Manager is big, doesn't remember its position and size, and has to be opened every time.",
      it: 'Gestione attività è grande, non ricorda posizione e dimensioni e va aperto ogni volta.',
    },
    solution: {
      en: 'A small window that starts with Windows. It shows CPU per core, RAM, GPU, network and disk with graphs of the last minute, in a native program of under 1 MB that uses about a third of a percent of one core.',
      it: "Una piccola finestra che parte con Windows. Mostra CPU per core, RAM, GPU, rete e disco con i grafici dell'ultimo minuto, in un programma nativo di meno di 1 MB che usa circa lo 0,3% di un core.",
    },
    intro: {
      en: 'Pulse is a small window that stays on the desktop and shows live system metrics, each with its graph. It can start with Windows, lives in the system tray and is designed to use as little CPU and memory as possible: since version 2.0 the panel is a native C++ program that needs no runtime, and the CPU sensors are read by a small helper of its own.',
      it: "Pulse è una piccola finestra che resta sul desktop e mostra le metriche del sistema in tempo reale, ognuna con il suo grafico. Può partire con Windows, vive nell'area di notifica ed è pensato per usare meno CPU e memoria possibile: dalla versione 2.0 il pannello è un programma nativo in C++ che non richiede runtime, e i sensori della CPU li legge un piccolo programma a parte.",
    },
    features: [
      {
        glyph: 'cpu',
        title: { en: 'CPU and memory', it: 'CPU e memoria' },
        text: {
          en: 'CPU usage, clock, temperature and power, with one bar per logical processor that shows in color which programs run on it; RAM split into in use, modified, cached and free, as in Task Manager.',
          it: 'Uso della CPU, frequenza, temperatura e consumo, con una barra per processore logico che mostra a colori quali programmi ci girano; la RAM divisa in usata, modificata, cache e libera, come in Gestione attività.',
        },
      },
      {
        glyph: 'gpu',
        title: { en: 'GPU', it: 'GPU' },
        text: {
          en: 'GPU usage, temperature and video memory, also for integrated GPUs. NVIDIA cards are read through their driver, which adds power and clocks; the others from Windows, as Task Manager does.',
          it: 'Uso della GPU, temperatura e memoria video, anche per le GPU integrate. Le schede NVIDIA si leggono dal loro driver, che aggiunge consumo e frequenze; le altre da Windows, come fa Gestione attività.',
        },
      },
      {
        glyph: 'network',
        title: { en: 'Network and disk', it: 'Rete e disco' },
        text: {
          en: 'Download and upload speed, the Wi-Fi name and signal, IP addresses and ping; read and write speed, and the free space of each drive.',
          it: 'Velocità di download e upload, nome e segnale del Wi-Fi, indirizzi IP e ping; velocità di lettura e scrittura, e spazio libero di ogni unità.',
        },
      },
      {
        glyph: 'list',
        title: { en: 'Top programs', it: 'Programmi principali' },
        text: {
          en: 'The six programs using the most CPU and the most memory, every five seconds, with their processes added up ("chrome ×21"), and a menu to open their folder, search them online or end them.',
          it: 'I sei programmi che usano più CPU e più memoria, ogni cinque secondi, con i loro processi sommati ("chrome ×21"), e un menu per aprirne la cartella, cercarli online o terminarli.',
        },
      },
      {
        glyph: 'pin',
        title: { en: 'Always at hand', it: 'Sempre a portata di mano' },
        text: {
          en: 'Starts with Windows, remembers its position and size, moves to a corner of the screen or fits its content with one click, and hides in the system tray. You choose which sections and drives it shows.',
          it: "Parte con Windows, ricorda posizione e dimensioni, con un clic va in un angolo dello schermo o si adatta al contenuto, e si nasconde nell'area di notifica. Si sceglie quali sezioni e quali unità mostrare.",
        },
      },
      {
        glyph: 'chart',
        title: { en: 'Graphs', it: 'Grafici' },
        text: {
          en: 'Every metric has a graph of the last minute, or of the last 5 minutes, 15 minutes or hour. With the mouse on a graph, a line on all five shows the values of that second. Dark and light theme.',
          it: "Ogni metrica ha il grafico dell'ultimo minuto, o degli ultimi 5 o 15 minuti o dell'ultima ora. Con il mouse su un grafico, una linea su tutti e cinque mostra i valori di quel secondo. Tema scuro e chiaro.",
        },
      },
    ],
    requirements: [
      {
        en: 'Windows 10 (version 1809 or later) or 11, 64-bit. The panel needs nothing else; the helper that reads the CPU sensors needs the .NET 9 Runtime. Installer or portable zip.',
        it: 'Windows 10 (dalla versione 1809) o 11 a 64 bit. Il pannello non richiede altro; il programma che legge i sensori della CPU richiede il .NET 9 Runtime. Installer o zip portatile.',
      },
      {
        en: "The panel never runs as administrator. CPU temperature, power and the fastest core's clock need administrator rights and the PawnIO driver, the programs on each core administrator rights: the helper reads them, and the installer can start it at login, asking for the rights once, and install PawnIO. The installer is not code-signed yet, so Windows SmartScreen may ask for a confirmation.",
        it: "Il pannello non gira mai come amministratore. Temperatura, consumo e frequenza del core più veloce richiedono i permessi di amministratore e il driver PawnIO, i programmi su ogni core i permessi di amministratore: li legge il programma dei sensori, che l'installer può far partire all'accesso, chiedendo i permessi una volta sola, e può installare PawnIO. L'installer non è ancora firmato, quindi Windows SmartScreen può chiedere una conferma.",
      },
    ],
    stack: ['C++', 'Win32', 'Direct2D', 'DirectWrite', 'NVML', 'C#', '.NET 9', 'LibreHardwareMonitor', 'ETW'],
    statedLicense: 'MIT',
    shots: [
      {
        src: pulseDark,
        caption: { en: 'Dark theme', it: 'Tema scuro' },
        alt: {
          en: 'Pulse with the sensors helper running: CPU with temperature, power and per-core bars colored by program, RAM, GPU, network and disk with mirrored graphs, drives and top programs',
          it: 'Pulse con il programma dei sensori attivo: CPU con temperatura, consumo e barre per core colorate per programma, RAM, GPU, rete e disco con grafici a specchio, unità e programmi principali',
        },
      },
      {
        src: pulseLight,
        caption: { en: 'Light theme', it: 'Tema chiaro' },
        alt: {
          en: 'Pulse with the light theme: the five graphs of the last minute, the drives and the programs using the most CPU and memory',
          it: "Pulse con il tema chiaro: i cinque grafici dell'ultimo minuto, le unità e i programmi che usano più CPU e memoria",
        },
      },
    ],
    shotFit: 'contain',
    tiles: [{ k: 'platform' }, { k: 'installer', asset: /^setup-pulse.*\.exe$/i }, { k: 'program', v: '< 1 MB' }, { k: 'license' }],
  },
  {
    slug: 'prism',
    category: 'UtilitiesApplication',
    name: 'Prism',
    // the blue of its icon, the pyramid of 2.0
    color: '#5b9dff',
    icon: prismIcon,
    platform: { en: 'Windows 11', it: 'Windows 11' },
    downloadFor: { en: 'Windows', it: 'Windows' },
    tagline: {
      en: 'A catalog of all your disks, even the disconnected ones.',
      it: 'Un catalogo di tutti i tuoi dischi, anche di quelli scollegati.',
    },
    short: { en: 'Disk catalog', it: 'Catalogo dei dischi' },
    need: {
      en: 'Finding files on disks that are not connected, and knowing what is on each one.',
      it: "Ritrovare i file anche sui dischi scollegati, e sapere cosa c'è su ognuno.",
    },
    problem: {
      en: "With many drives, internal, external and on the network, I didn't know which one held a file, where the space went, which files were duplicates and whether a backup really held everything.",
      it: 'Con molti dischi, interni, esterni e di rete, non sapevo quale contenesse un file, dove finiva lo spazio, quali file erano doppi e se un backup conteneva davvero tutto.',
    },
    solution: {
      en: 'It keeps a catalog of every disk, searchable even when the disk is unplugged. On top of it, it shows the space, finds exact and similar duplicates, checks backups and watches the health of the disks.',
      it: 'Tiene un catalogo di ogni disco, in cui si cerca anche quando il disco è scollegato. Sopra il catalogo mostra lo spazio, trova i duplicati identici e simili, verifica i backup e controlla la salute dei dischi.',
    },
    intro: {
      en: 'Prism indexes every drive, internal, external, USB sticks and network shares, and keeps the catalog when the drive is unplugged. On top of the catalog it offers search as you type, space analysis, exact and similar duplicates, backup checks and disk health.',
      it: "Prism indicizza ogni disco, interno, esterno, chiavetta USB o cartella di rete, e ne tiene il catalogo anche quando il disco è scollegato. Sopra il catalogo offre la ricerca mentre scrivi, l'analisi dello spazio, i duplicati identici e simili, la verifica dei backup e la salute dei dischi.",
    },
    features: [
      {
        glyph: 'drive',
        title: { en: 'Catalog', it: 'Catalogo' },
        text: {
          en: 'Every disk you connect is indexed in the background, NTFS volumes through the Master File Table: about a million files in a few seconds. Disconnected disks stay in the catalog, recognised even when their letter changes.',
          it: 'Ogni disco collegato viene indicizzato in background, i volumi NTFS tramite la Master File Table: circa un milione di file in pochi secondi. I dischi scollegati restano nel catalogo, riconosciuti anche se cambiano lettera.',
        },
      },
      {
        glyph: 'search',
        title: { en: 'Search', it: 'Ricerca' },
        text: {
          en: 'Ctrl+Space from anywhere searches all the disks, connected or not, as you type, with filters for type, size, date and disk (report size:>1MB ext:pdf).',
          it: 'Ctrl+Spazio da qualsiasi punto cerca in tutti i dischi, collegati o no, mentre scrivi, con filtri per tipo, dimensione, data e disco (report size:>1MB ext:pdf).',
        },
      },
      {
        glyph: 'treemap',
        title: { en: 'Space and cleanup', it: 'Spazio e pulizia' },
        text: {
          en: 'A map of what takes space on a disk or folder, the largest files and statistics by type, also for disconnected disks, and from Explorer with Analyze with Prism. Space to recover is removed only after a confirmation.',
          it: "Una mappa di cosa occupa spazio in un disco o in una cartella, i file più grandi e le statistiche per tipo, anche per i dischi scollegati, e da Explorer con Analyze with Prism. Lo spazio da recuperare si libera solo dopo una conferma.",
        },
      },
      {
        glyph: 'copy',
        title: { en: 'Duplicates and similar', it: 'Duplicati e simili' },
        text: {
          en: 'Identical files across all the disks, or only the ones you choose, found by content in the background at low priority, and photos and videos that look the same even when resized or re-encoded. Copies and similar files can be deleted: one of each group always stays, and every file is checked again first.',
          it: 'File identici in tutti i dischi, o solo in quelli che scegli, trovati per contenuto in background a bassa priorità, e foto e video che si somigliano anche se ridimensionati o ricodificati. Copie e file simili si possono eliminare: uno per gruppo resta sempre, e ogni file viene ricontrollato prima.',
        },
      },
      {
        glyph: 'shield',
        title: { en: 'Backup', it: 'Backup' },
        text: {
          en: 'Checks that the files of a disk or folder have a copy somewhere else, compares two disks or folders and copies what is missing, reading every copy back to verify it.',
          it: "Verifica che i file di un disco o di una cartella abbiano una copia altrove, confronta due dischi o cartelle e copia ciò che manca, rileggendo ogni copia per verificarla.",
        },
      },
      {
        glyph: 'chart',
        title: { en: 'Disk health', it: 'Salute dei dischi' },
        text: {
          en: 'Whether each disk is an SSD or a hard disk, and its SMART data, temperature, wear and errors, with their history and a notice when a disk gets worse. With the login of a ZimaOS NAS, also its RAID and the health of its disks.',
          it: "Se ogni disco è un SSD o un disco rigido, e i suoi dati SMART, temperatura, usura ed errori, con il loro storico e un avviso quando un disco peggiora. Con l'accesso a un NAS ZimaOS, anche il suo RAID e la salute dei suoi dischi.",
        },
      },
    ],
    requirements: [
      {
        en: 'Windows 11, 64-bit, installed for all users. Prism runs as administrator, to read the Master File Table and the change journal of NTFS disks and their health data, and starts with Windows in the notification area; this can be turned off in Settings. The installer is not code-signed yet, so Windows SmartScreen asks for a confirmation.',
        it: "Windows 11 a 64 bit, installato per tutti gli utenti. Prism gira come amministratore, per leggere la Master File Table e il journal dei dischi NTFS e i loro dati di salute, e parte con Windows nell'area di notifica; si può disattivare nelle impostazioni. L'installer non è ancora firmato, quindi Windows SmartScreen chiede una conferma.",
      },
      {
        en: 'New versions are downloaded in the background, checked against their signature and installed only when you choose. No telemetry: the catalog stays on your PC. The interface is in English and Italian, with a light and a dark theme.',
        it: "Le versioni nuove si scaricano in background, vengono verificate con la loro firma e si installano solo quando lo scegli. Nessuna telemetria: il catalogo resta sul tuo PC. L'interfaccia è in inglese e in italiano, con un tema chiaro e uno scuro.",
      },
    ],
    stack: ['Rust', 'Tauri 2', 'Svelte 5', 'TypeScript', 'SQLite', 'BLAKE3', 'NTFS MFT and USN', 'Media Foundation'],
    statedLicense: 'MIT',
    shots: [
      {
        src: prismCatalog,
        caption: { en: 'Catalog', it: 'Catalogo' },
        alt: {
          en: "Prism's catalog in the dark theme: the totals of files, duplicates and similar groups, and five disks grouped by physical disk with the kind of each, among them a NAS with its RAID and a backup disk kept in a drawer",
          it: 'Il catalogo di Prism nel tema scuro: i totali di file, duplicati e gruppi simili, e cinque dischi raggruppati per disco fisico con il tipo di ognuno, tra cui un NAS con il suo RAID e un disco di backup tenuto in un cassetto',
        },
      },
      {
        src: prismSpace,
        caption: { en: 'Space', it: 'Spazio' },
        alt: {
          en: 'The Space tab of a disk: the map of what takes space, with the largest folders on the side',
          it: 'La scheda Spazio di un disco: la mappa di cosa occupa spazio, con le cartelle più grandi a lato',
        },
      },
      {
        src: prismSearch,
        caption: { en: 'Search', it: 'Ricerca' },
        alt: {
          en: 'A search across all the disks, connected or not, with the filters above the results',
          it: 'Una ricerca in tutti i dischi, collegati o no, con i filtri sopra i risultati',
        },
      },
      {
        src: prismDuplicates,
        caption: { en: 'Duplicates', it: 'Duplicati' },
        alt: {
          en: 'Duplicates across the whole catalog: groups with the space they free, the copies chosen for removal and the bar that confirms them',
          it: "Duplicati in tutto il catalogo: i gruppi con lo spazio che liberano, le copie scelte per l'eliminazione e la barra che le conferma",
        },
      },
      {
        src: prismSimilar,
        caption: { en: 'Similar', it: 'Simili' },
        alt: {
          en: 'Similar images, with the similarity threshold and a copy on a disconnected disk',
          it: 'Immagini simili, con la soglia di somiglianza e una copia su un disco scollegato',
        },
      },
      {
        src: prismHealth,
        caption: { en: 'Disk health', it: 'Salute del disco' },
        alt: {
          en: 'The health of a hard disk from its SMART data: a warning, the replaced sectors, the temperature and the history of the readings',
          it: 'La salute di un disco rigido dai suoi dati SMART: un avviso, i settori sostituiti, la temperatura e lo storico delle letture',
        },
      },
    ],
    shotFit: 'contain',
    tiles: [{ k: 'platform' }, { k: 'installer', asset: /x64-setup\.exe$/i }, { k: 'releases' }, { k: 'license' }],
  },
  {
    slug: 'argus',
    category: 'DeveloperApplication',
    name: 'Argus',
    color: '#b388ff',
    icon: argusIcon,
    platform: { en: 'Windows 10/11', it: 'Windows 10/11' },
    downloadFor: { en: 'Windows', it: 'Windows' },
    tagline: { en: 'Educational profiler for Windows.', it: 'Profiler didattico per Windows.' },
    short: { en: 'Profiler', it: 'Profiler' },
    need: {
      en: 'Understanding why a program is slow, and learning to read the numbers.',
      it: 'Capire perché un programma è lento, imparando a leggere i numeri.',
    },
    problem: {
      en: "Profiling tools show plenty of numbers but don't explain what they mean, and finding out why a program was slow took time and several tools.",
      it: 'Gli strumenti di profiling mostrano molti numeri ma non spiegano cosa significano, e capire perché un programma era lento richiedeva tempo e strumenti diversi.',
    },
    solution: {
      en: 'It attaches to a program that is already running and shows its CPU, memory, I/O, threads and locks, with an explanation for every metric and a guide to finding the bottleneck.',
      it: 'Si collega a un programma già in esecuzione e ne mostra CPU, memoria, I/O, thread e lock, con una spiegazione per ogni metrica e una guida per trovare il collo di bottiglia.',
    },
    intro: {
      en: 'Argus attaches to a program that is already running, without modifying it, and shows how it uses CPU, memory, I/O, threads and locks. Every metric has a short explanation of what it measures and what an unusual value means.',
      it: 'Argus si collega a un programma già in esecuzione, senza modificarlo, e mostra come usa CPU, memoria, I/O, thread e lock. Ogni metrica ha una breve spiegazione di cosa misura e di cosa indica un valore anomalo.',
    },
    features: [
      {
        glyph: 'chart',
        title: { en: 'Live metrics', it: 'Metriche in tempo reale' },
        text: {
          en: 'CPU, working set and private memory, I/O, threads and handles, each with a graph and an explanation.',
          it: 'CPU, working set e memoria privata, I/O, thread e handle, ognuno con un grafico e una spiegazione.',
        },
      },
      {
        glyph: 'flame',
        title: { en: 'Flame graph', it: 'Flame graph' },
        text: {
          en: 'Where the process spends CPU time, from ETW samples, with zoom and search.',
          it: 'Dove il processo spende tempo di CPU, dai campioni ETW, con zoom e ricerca.',
        },
      },
      {
        glyph: 'timeline',
        title: { en: 'Thread timeline', it: 'Timeline dei thread' },
        text: {
          en: 'Thread states over time and what each thread is waiting for: locks, I/O or nothing.',
          it: 'Gli stati dei thread nel tempo e cosa aspetta ognuno: lock, I/O o niente.',
        },
      },
      {
        glyph: 'memory',
        title: { en: 'Memory and disk', it: 'Memoria e disco' },
        text: {
          en: 'Hard page faults and allocations; disk operations with median and p99 latency.',
          it: 'Hard page fault e allocazioni; operazioni su disco con latenza mediana e p99.',
        },
      },
      {
        glyph: 'record',
        title: { en: 'Sessions', it: 'Sessioni' },
        text: {
          en: 'Recordings saved as .argus files, to replay later or to compare before and after a change.',
          it: 'Registrazioni salvate come file .argus, da rivedere o da confrontare prima e dopo una modifica.',
        },
      },
      {
        glyph: 'export',
        title: { en: 'Export', it: 'Esportazione' },
        text: {
          en: 'Data to CSV, the flame graph to SVG, the whole session to JSON.',
          it: "I dati in CSV, il flame graph in SVG, l'intera sessione in JSON.",
        },
      },
    ],
    requirements: [
      {
        en: 'Windows 10 or 11, 64-bit. Argus is a single portable .exe; the zip also contains a script that installs it for the current user.',
        it: "Windows 10 o 11 a 64 bit. Argus è un unico .exe portatile; nello zip c'è anche uno script che lo installa per l'utente corrente.",
      },
      {
        en: 'Flame graph, timeline, disk and memory use ETW and need Argus to run as administrator; the basic metrics work without.',
        it: 'Flame graph, timeline, disco e memoria usano ETW e richiedono di avviare Argus come amministratore; le metriche di base funzionano anche senza.',
      },
    ],
    stack: ['Rust', 'windows-rs', 'ETW', 'wgpu', 'egui'],
    statedLicense: 'MIT',
    shots: [
      {
        src: argusMetrics,
        caption: { en: 'Metrics', it: 'Metriche' },
        alt: {
          en: 'Argus attached to a demo program: CPU, memory, threads, handles and I/O with their graphs, disk latency and page faults from ETW',
          it: 'Argus collegato a un programma di prova: CPU, memoria, thread, handle e I/O con i loro grafici, latenza del disco e page fault da ETW',
        },
      },
      {
        src: argusFlame,
        caption: { en: 'Flame graph', it: 'Flame graph' },
        alt: {
          en: 'The flame graph of the demo program: the worker threads and the functions that use the CPU',
          it: 'Il flame graph del programma di prova: i thread di lavoro e le funzioni che usano la CPU',
        },
      },
      {
        src: argusGuide,
        caption: { en: 'Guide', it: 'Guida' },
        alt: {
          en: "Argus's built-in guide on how to read the metrics and find a bottleneck",
          it: 'La guida interna di Argus su come leggere le metriche e trovare un collo di bottiglia',
        },
      },
    ],
    shotFit: 'contain',
    tiles: [{ k: 'platform' }, { k: 'downloadSize', asset: /win-x64\.zip$/i }, { k: 'installation', v: 'notNeeded' }, { k: 'license' }],
  },
  {
    slug: 'cove',
    category: 'MultimediaApplication',
    name: 'Cove',
    color: '#ff8a3d',
    icon: coveIcon,
    platform: { en: 'Windows and Linux', it: 'Windows e Linux' },
    downloadFor: { en: 'Windows and Linux', it: 'Windows e Linux' },
    tagline: {
      en: 'System-tray player for background audio.',
      it: "Player nell'area di notifica per l'audio di sottofondo.",
    },
    short: { en: 'Tray audio player', it: 'Player audio' },
    need: {
      en: 'Focus audio without keeping a browser tab open.',
      it: 'Audio di concentrazione senza tenere aperta una scheda del browser.',
    },
    problem: {
      en: 'To have white noise or rain while working, I had to keep the video open in a browser tab, with ads and interruptions.',
      it: 'Per avere rumore bianco o pioggia mentre lavoravo dovevo tenere aperto il video in una scheda del browser, con pubblicità e interruzioni.',
    },
    solution: {
      en: 'It downloads the audio once, at its original quality, and plays it from a small panel in the system tray, also with the media keys. Several sounds can play together, each with its own volume, and with headphones each can be placed around you.',
      it: "Scarica l'audio una volta, alla qualità originale, e lo riproduce da un piccolo pannello nell'area di notifica, anche con i tasti multimediali. Più suoni possono suonare insieme, ognuno con il suo volume, e in cuffia ognuno si può mettere in un punto intorno a te.",
    },
    intro: {
      en: 'Cove downloads audio at the best available quality and plays it from a small panel that slides out of the system tray. It is meant for focus audio such as white noise, rain or ambient music, and mixes several sounds: rain over a drone, white noise under music. With headphones, the sounds of the mix can be placed around you in 3D: the rain behind, the drone in front.',
      it: "Cove scarica l'audio alla migliore qualità disponibile e lo riproduce da un piccolo pannello che esce dall'area di notifica. È pensato per l'audio di concentrazione, come rumore bianco, pioggia o musica ambient, e mescola più suoni: la pioggia sopra un drone, il rumore bianco sotto la musica. In cuffia, i suoni del mix si possono mettere intorno a te in 3D: la pioggia dietro, il drone davanti.",
    },
    features: [
      {
        glyph: 'tray',
        title: { en: 'Tray panel', it: "Pannello nell'area di notifica" },
        text: {
          en: 'A click on the tray icon opens a panel in the corner of the screen, with every downloaded file and four built-in sounds: two kinds of white noise, a drone and rain. A link copied to the clipboard is offered when it opens.',
          it: "Un clic sull'icona apre un pannello nell'angolo dello schermo, con tutti i file scaricati e quattro suoni inclusi: due tipi di rumore bianco, un drone e la pioggia. Se hai copiato un link, te lo propone quando si apre.",
        },
      },
      {
        glyph: 'wave',
        title: { en: 'Original quality', it: 'Qualità originale' },
        text: {
          en: "Audio is kept in its original format (Opus), without being converted again. The downloader, yt-dlp, updates itself, so a change on YouTube's side doesn't need a new version of Cove.",
          it: "L'audio resta nel formato originale (Opus), senza essere riconvertito. Il programma che scarica, yt-dlp, si aggiorna da solo: un cambiamento lato YouTube non richiede una nuova versione di Cove.",
        },
      },
      {
        glyph: 'preset',
        title: { en: 'Mix', it: 'Mix' },
        text: {
          en: 'Every sound has its own play button and volume, and several play at once. The mix has a strip for each sound, with progress and volume, and comes back paused the next time Cove starts.',
          it: 'Ogni suono ha il suo play e il suo volume, e più suoni suonano insieme. Il mix ha una striscia per ogni suono, con avanzamento e volume, e torna in pausa al riavvio di Cove.',
        },
      },
      {
        glyph: 'headphones',
        title: { en: '3D in headphones', it: '3D in cuffia' },
        text: {
          en: 'The sounds of the mix are dots around your head: drag one in front, behind, nearer or farther and you hear it move straight away. A sound can stay still, circle around you or swing back and forth. It works with any headphones.',
          it: 'I suoni del mix sono punti intorno alla tua testa: ne trascini uno davanti, dietro, più vicino o più lontano, e lo senti spostarsi subito. Un suono può restare fermo, girarti intorno o andare avanti e indietro. Va bene qualunque cuffia.',
        },
      },
      {
        glyph: 'library',
        title: { en: 'Rooms and saved scenes', it: 'Ambienti e scene salvate' },
        text: {
          en: 'The whole mix can sit in a small room, a wooden cabin, a hall or outdoors, each with its echoes. A combination of sounds, volumes, positions and room is saved with a name and comes back with a click, also from the tray menu.',
          it: "Tutto il mix può stare in una stanza, in una baita, in una sala o all'aperto, con i loro echi. Una combinazione di suoni, volumi, posizioni e ambiente si salva con un nome e torna con un clic, anche dal menu dell'icona.",
        },
      },
      {
        glyph: 'keys',
        title: { en: 'Media keys', it: 'Tasti multimediali' },
        text: {
          en: 'The play and pause keys of keyboards and headphones control the mix from anywhere. Cove also shows up in the media controls of Windows and of Linux desktops.',
          it: 'I tasti play e pausa di tastiere e cuffie controllano il mix da qualsiasi punto. Cove compare anche nei controlli multimediali di Windows e dei desktop Linux.',
        },
      },
    ],
    requirements: [
      {
        en: 'Windows 10 or 11, 64-bit, with an installer that does not need administrator rights. Linux x86_64 with glibc 2.34 or newer, as an AppImage, and a system tray; GNOME needs the AppIndicator extension.',
        it: "Windows 10 o 11 a 64 bit, con un installer che non richiede i permessi di amministratore. Linux x86_64 con glibc 2.34 o più recente, come AppImage, e un'area di notifica; GNOME richiede l'estensione AppIndicator.",
      },
      {
        en: 'Both include everything Cove needs, Python too, which is why they are larger than the others. The interface is in Italian.',
        it: "Entrambi contengono tutto quello che serve a Cove, anche Python, per questo sono più grandi degli altri. L'interfaccia è in italiano.",
      },
    ],
    stack: ['Python', 'PySide6', 'Qt Multimedia', 'NumPy', 'FFmpeg', 'yt-dlp'],
    statedLicense: 'MIT',
    shots: [
      {
        src: covePanel,
        caption: { en: 'The panel and the mix', it: 'Il pannello e il mix' },
        alt: {
          en: "Cove's panel: the library with the four built-in sounds and, at the bottom, a mix of three sounds playing in 3D, rain, drone and white noise, each with its progress and volume",
          it: 'Il pannello di Cove: la libreria con i quattro suoni inclusi e, in basso, un mix di tre suoni in riproduzione in 3D, pioggia, drone e rumore bianco, ognuno con avanzamento e volume',
        },
      },
      {
        src: coveScene,
        caption: { en: '3D scene', it: 'Scena 3D' },
        alt: {
          en: 'The 3D scene: a map seen from above with the listener at the center, the rain behind, the drone in front and the white noise moving on the left; around it, the saved scenes and the controls for width, height, movement and room',
          it: "La scena 3D: una mappa vista dall'alto con chi ascolta al centro, la pioggia dietro, il drone davanti e il rumore bianco che si muove a sinistra; intorno, le scene salvate e i controlli di larghezza, altezza, movimento e ambiente",
        },
      },
    ],
    shotFit: 'contain',
    tiles: [{ k: 'platform' }, { k: 'installer', asset: /setup.*\.exe$/i }, { k: 'runtime', v: 'included' }, { k: 'license' }],
  },
  {
    slug: 'inlay',
    category: 'UtilitiesApplication',
    name: 'Inlay',
    color: '#ffa133',
    icon: inlayIcon,
    platform: { en: 'Windows 11', it: 'Windows 11' },
    downloadFor: { en: 'Windows', it: 'Windows' },
    tagline: {
      en: 'A desk you call up with a shortcut, in place of the Windows desktop.',
      it: 'Una scrivania da richiamare con una scorciatoia, al posto del desktop di Windows.',
    },
    short: { en: 'Desktop replacement', it: 'Al posto del desktop' },
    need: {
      en: 'Finding work files when the desktop is covered by windows.',
      it: 'Ritrovare i file di lavoro quando il desktop è coperto dalle finestre.',
    },
    problem: {
      en: 'I used the desktop as a workbench, but with many windows open, and even more with GlazeWM, it is always covered. As a way to organise things it is also fragile: one level and no search.',
      it: 'Usavo il desktop come piano di lavoro, ma con molte finestre aperte, e ancora di più con GlazeWM, è sempre coperto. Come sistema di organizzazione poi è fragile: un solo livello e nessuna ricerca.',
    },
    solution: {
      en: 'A desk that comes up with Alt+E over everything, with the files in a vault of real folders divided into spaces, search, undo and the Mosaic of the whole vault.',
      it: "Una scrivania che compare con Alt+E sopra a tutto, con i file in un vault di cartelle vere diviso in spazi, la ricerca, l'annulla e il Mosaic di tutto il vault.",
    },
    intro: {
      en: 'Inlay replaces the desktop as the place where you keep your files: they live in a vault of ordinary folders, organised in spaces, and the window comes up with Alt+E over whatever is open.',
      it: "Inlay sostituisce il desktop come posto dove tenere i file: stanno in un archivio (il vault) di normali cartelle, organizzate in spazi, e la finestra compare con Alt+E sopra a tutto quello che è aperto.",
    },
    features: [
      {
        glyph: 'board',
        title: { en: 'Spaces and tiles', it: 'Spazi e riquadri' },
        text: {
          en: 'Spaces and the tiles on their board are real folders, so the vault stays tidy and usable from Explorer even without the app.',
          it: "Gli spazi (spaces) e i riquadri (tiles) della loro bacheca sono cartelle vere: il vault resta ordinato e si usa da Explorer anche senza l'app.",
        },
      },
      {
        glyph: 'cursor',
        title: { en: 'Works like the desktop', it: 'Si usa come il desktop' },
        text: {
          en: 'Select, open, rename, drag and copy with the same gestures and shortcuts as Explorer, also to and from other apps. Deleting goes through the Recycle Bin, and Ctrl+Z undoes moves, copies, renames and deletions.',
          it: 'Si seleziona, apre, rinomina, trascina e copia con gli stessi gesti e le stesse scorciatoie di Explorer, anche da e verso le altre app. Eliminare passa dal Cestino, e Ctrl+Z annulla spostamenti, copie, rinomine ed eliminazioni.',
        },
      },
      {
        glyph: 'search',
        title: { en: 'Search', it: 'Ricerca' },
        text: {
          en: 'Type anywhere to search the whole vault, with filters by space and file type, which can also be typed (type:pdf, in:Work).',
          it: 'Basta scrivere per cercare in tutto il vault, con filtri per spazio e tipo di file, che si possono anche scrivere (type:pdf, in:Lavoro).',
        },
      },
      {
        glyph: 'canvas',
        title: { en: 'Mosaic', it: 'Mosaico' },
        text: {
          en: 'The whole vault on a canvas you can zoom, the Mosaic, with one zone for each space and a + to add a tile to it.',
          it: 'Tutto il vault su una tela che si zooma, il Mosaic, con una zona per ogni spazio e un + per aggiungerle un riquadro.',
        },
      },
      {
        glyph: 'send',
        title: { en: 'Move to and Send to', it: 'Sposta e Invia a' },
        text: {
          en: "Files go to a tile or a space chosen by name, with Move to… inside Inlay or with Explorer's Send to menu.",
          it: 'I file vanno in un riquadro o in uno spazio scelto per nome, con Move to… dentro Inlay o dal menu Invia a di Explorer.',
        },
      },
      {
        glyph: 'spark',
        title: { en: 'Claude in a folder', it: 'Claude in una cartella' },
        text: {
          en: 'Right-click a space, a tile or a folder to open Claude Code there, in Windows Terminal, with a prompt chosen in the settings or with an empty chat.',
          it: 'Con il tasto destro su uno spazio, un riquadro o una cartella si apre lì Claude Code, in Windows Terminal, con un prompt scelto nelle impostazioni o con la chat vuota.',
        },
      },
    ],
    requirements: [
      {
        en: 'Windows 11 with the .NET 10 Desktop Runtime; the installer downloads it if it is missing. New versions arrive from GitHub by themselves.',
        it: "Windows 11 con il .NET 10 Desktop Runtime; se manca, l'installer lo scarica. Le versioni nuove arrivano da sole da GitHub.",
      },
      {
        en: 'Inlay installs for the current user without administrator rights. Uninstalling it leaves the vault and your files where they are.',
        it: "Inlay si installa per l'utente corrente senza permessi di amministratore. Disinstallandolo, il vault e i tuoi file restano dove sono.",
      },
    ],
    stack: ['C#', '.NET 10', 'WPF', 'Velopack'],
    statedLicense: 'MIT',
    shots: [
      {
        src: inlayBoard,
        caption: { en: 'Board', it: 'Bacheca' },
        alt: {
          en: 'Inlay showing the Work space of a demo vault: tiles of files with colored stripes, the newest files first in This week, and the spaces with their sub-spaces on the left',
          it: "Inlay con lo spazio Work di un vault di prova: riquadri di file con le strisce colorate, i file più recenti in cima a This week, e a sinistra gli spazi con i loro sotto-spazi",
        },
      },
      {
        src: inlayMosaic,
        caption: { en: 'Mosaic', it: 'Mosaic' },
        alt: {
          en: 'The Mosaic: the whole demo vault on one canvas, with a colored zone for each space and the zones of its sub-spaces inside',
          it: 'Il Mosaic: tutto il vault di prova su una tela, con una zona colorata per ogni spazio e dentro le zone dei suoi sotto-spazi',
        },
      },
      {
        src: inlayMosaicNear,
        caption: { en: 'Mosaic, close up', it: 'Mosaic da vicino' },
        alt: {
          en: 'The Mosaic close up on the Clients zone: the sub-spaces of two clients with their tiles, and the ✨ and + buttons on each zone',
          it: 'Il Mosaic da vicino sulla zona Clients: i sotto-spazi di due clienti con i loro riquadri, e i pulsanti ✨ e + su ogni zona',
        },
      },
      {
        src: inlaySearch,
        caption: { en: 'Search', it: 'Ricerca' },
        alt: {
          en: 'A search for the PDF files of the Work space, with the file type filters above the results and the place of each file',
          it: 'Una ricerca dei PDF dello spazio Work, con i filtri per tipo di file sopra i risultati e il posto di ogni file',
        },
      },
      {
        src: inlayMove,
        caption: { en: 'Move to…', it: 'Move to…' },
        alt: {
          en: 'The Move to… dialog for a folder, listing tiles and spaces with the recent ones first',
          it: 'La finestra Move to… per una cartella, con i riquadri e gli spazi, prima quelli recenti',
        },
      },
    ],
    shotFit: 'contain',
    tiles: [{ k: 'platform' }, { k: 'installer', asset: /win-setup\.exe$/i }, { k: 'requires', v: '.NET 10' }, { k: 'license' }],
  },
  {
    slug: 'stilo',
    closed: true,
    category: 'UtilitiesApplication',
    name: 'Stilo',
    color: '#e5a13a',
    icon: stiloIcon,
    platform: { en: 'Windows 11', it: 'Windows 11' },
    downloadFor: { en: 'Windows', it: 'Windows' },
    tagline: { en: 'A text editor for notes and code.', it: 'Un editor di testo per note e codice.' },
    short: { en: 'Text editor', it: 'Editor di testo' },
    summary: {
      en: 'Opens on a blank page ready to write on and brings back the files of the last time. Notes wrap and count their words; code has its syntax, indent guides and search.',
      it: "Si apre con un foglio pronto e riapre i file dell'ultima volta. Le note vanno a capo e contano le parole; il codice ha la sintassi, le guide di rientro e la ricerca.",
    },
    need: {
      en: 'Writing a note or looking at a source file without opening a full editor.',
      it: 'Scrivere una nota o guardare un file di codice senza aprire un editor completo.',
    },
    problem: {
      en: 'For a quick note or a look at a source file, a full editor is a lot to open and Notepad is not enough.',
      it: 'Per una nota veloce o uno sguardo a un file di codice, un editor completo è troppo da aprire e il Blocco note è troppo poco.',
    },
    solution: {
      en: 'A small editor that opens on a blank page, keeps notes and code in the same window, and brings back what was not saved if Windows closes.',
      it: 'Un editor piccolo che si apre su un foglio pronto, tiene note e codice nella stessa finestra e, se Windows si chiude, riporta anche ciò che non era salvato.',
    },
    intro: {
      en: 'Stilo is a text editor for Windows, written in C++ on a framework of my own. It started as a way to try the framework on a real application.',
      it: "Stilo è un editor di testo per Windows, scritto in C++ su un mio framework. È nato per provare il framework con un'applicazione vera.",
    },
    features: [
      {
        glyph: 'list',
        title: { en: 'Notes', it: 'Note' },
        text: {
          en: 'A paragraph wraps at the width of the window and the status bar counts the words. A new note is one click or Ctrl+N away.',
          it: 'Un paragrafo va a capo alla larghezza della finestra e la barra di stato conta le parole. Una nota nuova è a un clic, o a Ctrl+N.',
        },
      },
      {
        glyph: 'editor',
        title: { en: 'Code', it: 'Codice' },
        text: {
          en: 'C and C++, PowerShell, CMake, Markdown and JSON, with the syntax told apart by tone and weight rather than by color, indent guides and the folders on the left.',
          it: 'C e C++, PowerShell, CMake, Markdown e JSON, con la sintassi distinta per tono e peso e non per colore, le guide di rientro e le cartelle a sinistra.',
        },
      },
      {
        glyph: 'search',
        title: { en: 'Search in the file', it: 'Ricerca nel file' },
        text: {
          en: 'The matches are outlined in the text and marked along the whole scroll bar, with their number.',
          it: 'I risultati sono bordati nel testo e segnati lungo tutta la barra di scorrimento, con il loro numero.',
        },
      },
      {
        glyph: 'undo',
        title: { en: 'Unsaved text comes back', it: 'Il testo non salvato torna' },
        text: {
          en: 'If Windows closes with text that was not saved, the text is there again the next time Stilo starts.',
          it: "Se Windows si chiude con del testo non salvato, all'avvio dopo il testo è di nuovo lì.",
        },
      },
      {
        glyph: 'refresh',
        title: { en: 'Files changed elsewhere', it: 'File cambiati da altri' },
        text: {
          en: 'A file changed by another program is updated by itself. If it was also edited in Stilo, Stilo asks before writing over it.',
          it: 'Un file cambiato da un altro programma si aggiorna da solo. Se era stato modificato anche in Stilo, Stilo chiede prima di scriverci sopra.',
        },
      },
      {
        glyph: 'keys',
        title: { en: 'Commands by name', it: 'Comandi per nome' },
        text: {
          en: 'Ctrl+Shift+P or F1, and a few letters of the command. Ctrl and the wheel make the text larger, and there are six typefaces to choose from.',
          it: 'Ctrl+Maiusc+P o F1, e qualche lettera del comando. Con Ctrl e la rotella il testo si ingrandisce, e i caratteri tra cui scegliere sono sei.',
        },
      },
    ],
    requirements: [
      {
        en: 'Windows 11, with nothing else to install. The interface is in Italian only. Files up to 256 MB; the search works on the open file, not on a whole folder.',
        it: "Windows 11, senza altro da installare. L'interfaccia è solo in italiano. File fino a 256 MB; la ricerca è nel file aperto, non in una cartella intera.",
      },
      {
        en: 'The installer works for the current user, without administrator rights; the zip runs from any folder. The program is not code-signed: Windows shows a warning the first time, and with Smart App Control on it may not start. New versions are downloaded by hand.',
        it: "L'installer lavora per l'utente corrente, senza permessi di amministratore; lo zip si avvia da qualsiasi cartella. Il programma non è firmato: al primo avvio Windows mostra un avviso, e con il Controllo intelligente delle app acceso può non partire. Le versioni nuove si scaricano a mano.",
      },
    ],
    stack: ['C++23', 'Win32', 'Direct3D 11', 'DirectWrite'],
    shots: [
      {
        src: stiloCode,
        caption: { en: 'Code', it: 'Codice' },
        alt: {
          en: 'Stilo with a C++ file of a sample project: the folders on the left, keywords in a heavier weight, comments in grey and an amber mark on the current line',
          it: 'Stilo con un file C++ di un progetto di prova: le cartelle a sinistra, le parole del linguaggio più pesanti, i commenti in grigio e un segno ambra sulla riga corrente',
        },
      },
      {
        src: stiloNote,
        caption: { en: 'Note', it: 'Nota' },
        alt: {
          en: 'A note in Markdown that wraps at the width of the window, with the number of words in the status bar',
          it: 'Una nota in Markdown che va a capo alla larghezza della finestra, con il numero di parole nella barra di stato',
        },
      },
      {
        src: stiloSearch,
        caption: { en: 'Search', it: 'Ricerca' },
        alt: {
          en: 'A search in the file: the second of 17 matches is highlighted, the others are outlined and marked along the scroll bar',
          it: 'Una ricerca nel file: il secondo di 17 risultati è evidenziato, gli altri sono bordati e segnati lungo la barra di scorrimento',
        },
      },
      {
        src: stiloCommands,
        caption: { en: 'Commands', it: 'Comandi' },
        alt: {
          en: 'The search of the commands: two letters list five commands with their shortcuts',
          it: 'La ricerca dei comandi: due lettere elencano cinque comandi con le loro scorciatoie',
        },
      },
    ],
    shotFit: 'cover',
    tiles: [{ k: 'platform' }, { k: 'installer', asset: /setup\.exe$/ }, { k: 'runtime', v: 'included' }, { k: 'source' }],
  },
  {
    slug: 'ledge',
    closed: true,
    category: 'UtilitiesApplication',
    name: 'Ledge',
    color: '#e5a13a',
    icon: ledgeIcon,
    platform: { en: 'Windows 11', it: 'Windows 11' },
    downloadFor: { en: 'Windows', it: 'Windows' },
    tagline: { en: 'A bar in place of the Windows taskbar.', it: 'Una barra al posto di quella di Windows.' },
    short: { en: 'Taskbar replacement', it: 'Al posto della barra di Windows' },
    summary: {
      en: 'A 32-pixel bar on every screen with windows, desktops, zones, tray icons and volume, plus a launcher and the keyboard shortcuts.',
      it: 'Una barra alta 32 pixel su ogni schermo, con finestre, scrivanie, zone, icone di notifica e volume, più un lanciatore e le scorciatoie da tastiera.',
    },
    need: {
      en: 'Windows, desktops, zones and shortcuts in one program instead of a bar with scripts around it.',
      it: 'Finestre, scrivanie, zone e scorciatoie in un solo programma, invece di una barra con attorno degli script.',
    },
    problem: {
      en: 'In place of the Windows taskbar I used another program with several scripts around it: to hide the real taskbar, for the tray icons, for the VPN and for the keyboard shortcuts.',
      it: "Al posto della barra di Windows usavo un altro programma con diversi script attorno: per nascondere quella vera, per le icone dell'area di notifica, per la VPN e per le scorciatoie da tastiera.",
    },
    solution: {
      en: 'One bar that does all of this by itself, one for each screen, with a launcher and zones for the windows. When nothing changes it does not redraw.',
      it: 'Una barra sola che fa tutto questo da sé, una per ogni schermo, con un lanciatore e le zone per le finestre. Quando non cambia nulla non ridisegna.',
    },
    intro: {
      en: 'Ledge takes the place of the Windows taskbar. It is made of islands, with the desktop showing between them, and it is written in C++ on the same framework as Stilo. I use it every day, but it is still a trial version.',
      it: 'Ledge prende il posto della barra di Windows. È fatta a isole, con il desktop che si vede tra una e l\'altra, ed è scritta in C++ sullo stesso framework di Stilo. La uso ogni giorno, ma è ancora una versione di prova.',
    },
    features: [
      {
        glyph: 'pin',
        title: { en: 'Windows and programs', it: 'Finestre e programmi' },
        text: {
          en: 'Pinned programs and the open windows of that screen, as icons in muted tones: the color stays on the one in front and on those asking for attention. Resting the pointer shows the name, then a preview.',
          it: "I programmi fissati e le finestre aperte di quello schermo, con le icone in tono: il colore resta a quella davanti e a quelle che chiamano. Fermando il puntatore compaiono il nome e poi l'anteprima.",
        },
      },
      {
        glyph: 'board',
        title: { en: 'Zones', it: 'Zone' },
        text: {
          en: 'Each screen is divided into zones, with ready layouts or drawn by hand. Dragging a window with Shift puts it in a zone, and a program opened again goes back to its own.',
          it: 'Ogni schermo è diviso in zone, con disposizioni pronte o disegnate a mano. Trascinando una finestra con Shift la si mette in una zona, e un programma riaperto torna nella sua.',
        },
      },
      {
        glyph: 'search',
        title: { en: 'Launcher', it: 'Lanciatore' },
        text: {
          en: 'The Windows key opens it: programs, settings, session commands, browser bookmarks, sums, and with a prefix files and the web.',
          it: 'Si apre con il tasto Windows: programmi, impostazioni, comandi della sessione, segnalibri del browser, calcoli e, con un prefisso, i file e il web.',
        },
      },
      {
        glyph: 'keys',
        title: { en: 'Shortcuts', it: 'Scorciatoie' },
        text: {
          en: 'Windows+H lists every shortcut, for desktops, windows, zones and programs. A click on a row changes its keys, and the change takes effect at once.',
          it: 'Windows+H elenca tutte le scorciatoie, per scrivanie, finestre, zone e programmi. Un clic su una riga ne cambia i tasti, e il cambio vale subito.',
        },
      },
      {
        glyph: 'preset',
        title: { en: 'Status and volume', it: 'Stato e volume' },
        text: {
          en: 'Network, Bluetooth, microphone and volume, also for each program, the track that is playing, notifications, the calendar and your own commands, such as a VPN.',
          it: 'Rete, Bluetooth, microfono e volume, anche di ogni programma, il brano in ascolto, le notifiche, il calendario e i propri comandi, come una VPN.',
        },
      },
      {
        glyph: 'tray',
        title: { en: 'Tray icons', it: 'Icone di notifica' },
        text: {
          en: "The icons of the programs in the notification area, in their colors, with the same clicks as on the Windows taskbar.",
          it: "Le icone dei programmi nell'area di notifica, a colori, con gli stessi clic della barra di Windows.",
        },
      },
    ],
    requirements: [
      {
        en: 'Windows 11, with nothing else to install. The interface is in Italian only. While it runs, Ledge hides the Windows taskbar, which comes back when Ledge closes: press Windows + R and run %LOCALAPPDATA%\\Programs\\Ledge\\ledge.exe quit. To show the tray icons it loads a small library into Explorer.',
        it: "Windows 11, senza altro da installare. L'interfaccia è solo in italiano. Mentre è aperta, Ledge nasconde la barra di Windows, che torna quando Ledge si chiude: si preme Windows + R e si esegue %LOCALAPPDATA%\\Programs\\Ledge\\ledge.exe quit. Per mostrare le icone di notifica carica una piccola libreria dentro Explorer.",
      },
      {
        en: 'It installs for the current user, without administrator rights, and is removed from the Windows settings. The program is not code-signed: Windows shows a warning the first time, and with Smart App Control on it may not start. In use on two screens it takes about 28 MB of memory (0.7.8).',
        it: "Si installa per l'utente corrente, senza permessi di amministratore, e si toglie dalle impostazioni di Windows. Il programma non è firmato: al primo avvio Windows mostra un avviso, e con il Controllo intelligente delle app acceso può non partire. In uso su due schermi occupa circa 28 MB di memoria (0.7.8).",
      },
    ],
    stack: ['C++23', 'Win32', 'Direct3D 11', 'DirectWrite', 'WinRT'],
    shots: [
      {
        src: ledgeLauncher,
        caption: { en: 'Bar and launcher', it: 'Barra e lanciatore' },
        alt: {
          en: 'A sample screen with the Ledge bar along the bottom and the launcher in the middle, listing programs and settings for the letter c',
          it: 'Uno schermo di prova con la barra di Ledge in basso e il lanciatore al centro, con i programmi e le impostazioni per la lettera c',
        },
      },
      {
        src: ledgeZones,
        caption: { en: 'Zones', it: 'Zone' },
        alt: {
          en: 'The three zones of a screen while a window is dragged with Shift: the wide one in the middle is lit',
          it: 'Le tre zone di uno schermo mentre si trascina una finestra con Shift: quella larga al centro è illuminata',
        },
      },
      {
        src: ledgeVolume,
        caption: { en: 'Volume', it: 'Volume' },
        alt: {
          en: 'The right half of the bar with the volume of each program open above it',
          it: 'La metà destra della barra con il volume di ogni programma aperto sopra',
        },
      },
      {
        src: ledgeKeys,
        caption: { en: 'Shortcuts', it: 'Scorciatoie' },
        alt: {
          en: 'The panel with all the shortcuts, grouped by launcher, zones, programs, desktops and windows',
          it: 'Il pannello con tutte le scorciatoie, divise tra lanciatore, zone, programmi, scrivanie e finestre',
        },
      },
    ],
    shotFit: 'cover',
    tiles: [{ k: 'platform' }, { k: 'installer', asset: /setup\.exe$/ }, { k: 'runtime', v: 'included' }, { k: 'source' }],
  },
];

export const mainProjects = projects.filter((p) => p.main && !p.closed);
export const otherProjects = projects.filter((p) => !p.main && !p.closed);
export const closedProjects = projects.filter((p) => p.closed);
export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
