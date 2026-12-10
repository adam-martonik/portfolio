// Obsah webu podľa CV (SK / EN). Spoločné údaje sú v `profile`,
// texty závislé od jazyka sú v kľúčoch `sk` a `en`.

export const LANGS = ['sk', 'en'];

export const profile = {
    fullName: 'Adam Martonik',
    email: 'work.martonik@gmail.com',
    phone: '+421 910 421 244',
    github: 'https://github.com/adam-martonik',
    linkedin: 'https://www.linkedin.com/in/adam-martonik-567a89385/',
    repo: 'https://github.com/adam-martonik/portfolio',
};

export const ui = {
    sk: {
        title: 'Adam Martonik — automatizácia a vývoj softvéru',
        description:
            'Adam Martonik, študent informatiky na TUKE. Automatizácia a optimalizácia procesov, Python, Java, lokálne LLM.',
        nav: { projects: 'Projekty', experience: 'Skúsenosti', contact: 'Kontakt' },
        language: 'Jazyk',
        lead: 'Baví ma nájsť opakovanú manuálnu prácu, pochopiť, ako v praxi prebieha, a nahradiť ju nástrojom, ktorý šetrí čas a znižuje chybovosť.',
        body: 'Študujem informatiku na TUKE a chcem sa profilovať v oblasti automatizácie a optimalizácie procesov. Automatizoval som už spracovanie ticketov, evidenciu dochádzky aj sledovanie pracovných ponúk. Zaujíma ma aj využitie lokálnych jazykových modelov tam, kde klasický skript nestačí.',
        location: 'Košice, Slovensko',
        school: 'TUKE, Informatika (Bc.)',
        availability: 'Hľadám stáž alebo junior pozíciu',
        sections: {
            projects: 'Projekty',
            hackathons: 'Hackathony',
            more: 'Ďalšie na GitHube',
            experience: 'Skúsenosti',
            education: 'Vzdelanie a zručnosti',
            interests: 'Mimo kódu',
            contact: 'Kontakt',
        },
        links: { github: 'GitHub repozitár', demo: 'Živé demo', internal: 'Interný nástroj, kód nie je verejný' },
        contactText: 'Hľadám stáž alebo junior pozíciu. Najrýchlejšie ma zastihnete e-mailom.',
        phone: 'Telefón',
        source: 'Zdrojový kód',
        top: 'Hore',
        interests: 'Aktívne tancujem vo Folklórnom súbore Železiar, popritom hrám futbal za MFK Ťahanovce.',
    },
    en: {
        title: 'Adam Martonik — process automation & software development',
        description:
            'Adam Martonik, Computer Science student at TUKE. Process automation and optimization, Python, Java, local LLMs.',
        nav: { projects: 'Projects', experience: 'Experience', contact: 'Contact' },
        language: 'Language',
        lead: 'I enjoy finding repetitive manual work, understanding how it actually happens, and replacing it with a tool that saves time and reduces errors.',
        body: 'I study Computer Science at TUKE and want to build my career in process automation and optimization. So far I have automated ticket processing, attendance records and job-offer monitoring. I am also interested in using local language models where a plain script is not enough.',
        location: 'Košice, Slovakia',
        school: 'TUKE, Computer Science (Bachelor’s)',
        availability: 'Looking for an internship or junior role',
        sections: {
            projects: 'Projects',
            hackathons: 'Hackathons',
            more: 'More on GitHub',
            experience: 'Experience',
            education: 'Education & skills',
            interests: 'Outside code',
            contact: 'Contact',
        },
        links: { github: 'GitHub repository', demo: 'Live demo', internal: 'Internal tool, code is not public' },
        contactText: 'I’m looking for an internship or a junior role. Email is the quickest way to reach me.',
        phone: 'Phone',
        source: 'Source code',
        top: 'Top',
        interests: 'I am an active dancer in the Železiar folk ensemble and play football for MFK Ťahanovce.',
    },
};

export const projects = [
    {
        id: 'ceah',
        stack: ['Python', 'Ollama (LLM)', 'SQLite', 'CSS', 'YouTrack'],
        linkType: 'internal',
        sk: {
            title: 'Automatizácia spracovania CEAH ticketov',
            bullets: [
                'Nástroj s používateľským rozhraním, ktorý z YouTrack ticketov vytvára CEAH prípady.',
                'Lokálny LLM (Ollama) presnejšie vypĺňa údaje z ticketov, komentárov a príloh.',
                'Čas na ticket klesol z cca 5 min na 30–40 s; asynchrónne zvládne aj 10 ticketov pod 1 min (podľa zložitosti).',
            ],
        },
        en: {
            title: 'CEAH Ticket Processing Automation',
            bullets: [
                'An automation tool with a user interface that creates CEAH cases from YouTrack tickets.',
                'A local LLM (Ollama) fills in data from tickets, including comments and attachments, more accurately.',
                'Cut time per ticket from approx. 5 min to 30–40 s; async processing handles 10 tickets in under 1 min, depending on complexity.',
            ],
        },
    },
    {
        id: 'attendance',
        stack: ['Python', 'CustomTkinter', 'Google Sheets API'],
        link: 'https://github.com/adam-martonik/attendance-automation-showcase',
        linkType: 'github',
        sk: {
            title: 'Group Attendance Automation',
            bullets: [
                'Desktopová aplikácia na dochádzku a stravovanie skupín, ktorá nahradila ručnú prácu v tabuľkách.',
                'Načítavanie a parsovanie dát z Google Sheets API vrátane filtrovania chybných záznamov. Kód aplikácie je privátny, keďže spracúva osobné údaje.',
            ],
        },
        en: {
            title: 'Group Attendance Automation',
            bullets: [
                'A desktop app for group attendance and meal requests that replaced manual spreadsheet work.',
                'Google Sheets API loading and parsing with invalid-record filtering. The app’s code is private because it handles personal data.',
            ],
        },
    },
    {
        id: 'jobs',
        stack: ['Python', 'requests', 'BeautifulSoup', 'SMTP'],
        link: 'https://github.com/adam-martonik/email_jobs',
        linkType: 'github',
        sk: {
            title: 'Job Alert Scraper',
            bullets: [
                'Skript, ktorý denne posiela e-mailom súhrn nových junior a študentských pozícií z profesia.sk.',
                'Filtruje podľa kľúčových slov a firiem, deduplikuje cez JSON; prihlasovacie údaje sú v premenných prostredia.',
            ],
        },
        en: {
            title: 'Job Alert Scraper',
            bullets: [
                'A script that emails a daily digest of new junior and student positions from profesia.sk.',
                'Filters by keywords and companies, deduplicates via JSON state; credentials live in environment variables.',
            ],
        },
    },
];

export const hackathons = [
    {
        id: 'telit',
        stack: ['Python', 'Streamlit', 'LLM'],
        link: 'https://github.com/samuelmacek/Children-of-perun',
        linkType: 'github',
        sk: {
            title: 'Dr. House',
            event: 'Hackathon TelIT 2026 (Deutsche Telekom IT)',
            bullets: [
                'V tíme sme postavili nástroj, ktorý hľadá príčinu telekomunikačných porúch koreláciou dát z CRM ticketov, monitoringu siete, diagnostiky liniek a počasia.',
                'Pracoval som hlavne na analytickom engine: hypotézy vyhodnocuje Bayesovsky podľa spoľahlivosti zdrojov; o verdikte nerozhoduje LLM.',
            ],
        },
        en: {
            title: 'Dr. House',
            event: 'Hackathon TelIT 2026 (Deutsche Telekom IT)',
            bullets: [
                'As a team, we built a tool that finds the cause of telecom faults by correlating CRM tickets, network monitoring, line diagnostics and weather data.',
                'I worked mainly on the analysis engine, which scores hypotheses with Bayesian updating by source reliability; the LLM never decides the verdict.',
            ],
        },
    },
    {
        id: 'kiosk',
        stack: ['Python', 'Flask', 'JavaScript', 'REST API'],
        link: 'https://self-diagnostics-u2hg.onrender.com/',
        linkType: 'demo',
        sk: {
            title: 'Self-Diagnostic Kiosk',
            event: 'Hack jak Brno',
            bullets: [
                'V trojčlennom tíme sme postavili prototyp samoobslužného diagnostického kiosku pre lekárne, od identifikácie pacienta cez odber a platbu až po doručenie výsledkov.',
                'Flask backend s REST API pre odberové zariadenie, históriu testov a mock integrácie na externé služby (e-mail, eRecept, platby).',
                'Identifikátory pacienta sa pred logovaním a zobrazením maskujú do pseudonymnej podoby.',
            ],
        },
        en: {
            title: 'Self-Diagnostic Kiosk',
            event: 'Hack jak Brno',
            bullets: [
                'In a team of three, we built a self-service pharmacy diagnostic kiosk prototype, from patient ID to result delivery.',
                'A Flask backend with a REST API for the sampling device, test history and mock integrations with external services (e-mail, ePrescription, payments).',
                'Patient identifiers are pseudonymized before being logged or displayed.',
            ],
        },
    },
];

export const moreProjects = [
    {
        id: 'klubmanager',
        title: 'KlubManager SaaS',
        stack: ['Java 21', 'Spring Boot', 'React', 'PostgreSQL', 'Docker'],
        link: 'https://github.com/adam-martonik/klubmanager-showcase',
        sk: { subtitle: 'Multi-tenant platforma pre kluby a súbory' },
        en: { subtitle: 'Multi-tenant platform for clubs and ensembles' },
    },
    {
        id: 'vuln',
        title: 'Vulnerability Lookup',
        stack: ['Python', 'NIST NVD', 'SQLite', 'CVSS 3.1'],
        link: 'https://github.com/adam-martonik/Vulnerability_Lookup_Personal_network',
        sk: { subtitle: 'Bezpečnostný audit lokálnej siete' },
        en: { subtitle: 'Security audit for a local network' },
    },
    {
        id: 'budget',
        title: 'Budget Planner',
        stack: ['Java', 'Gradle'],
        link: 'https://github.com/adam-martonik/budget',
        sk: { subtitle: 'Správa osobných financií v čistej Jave' },
        en: { subtitle: 'Personal finance manager in plain Java' },
    },
];

export const experience = [
    {
        id: 'lektor',
        org: 'IT – svet mladých, o.z.',
        sk: {
            role: 'Lektor programovania pre deti',
            period: 'Február 2026 – súčasnosť',
            bullets: [
                'Vediem popoludňajšie kurzy programovania, kde vysvetľujem technické koncepty algoritmizácie deťom.',
                'Trénujem si schopnosť komunikovať zložité IT problémy netechnickému publiku a rozvíjam trpezlivosť.',
            ],
        },
        en: {
            role: 'Programming Instructor for Children',
            period: 'February 2026 – present',
            bullets: [
                'Teach after-school programming courses, explaining algorithmic concepts to children.',
                'Practise communicating complex IT topics to a non-technical audience and develop patience.',
            ],
        },
    },
    {
        id: 'atcar',
        org: 'AT Car SK, s.\u00a0r.\u00a0o.',
        sk: {
            role: 'Brigádnik v autopožičovni',
            period: 'Júl 2024 – súčasnosť',
            bullets: [
                'Spravujem evidenciu nájomných zmlúv a dokumentov v internom systéme spoločnosti.',
                'Vybavujem preberanie a odovzdávanie vozidiel vrátane kontroly stavu a dokumentácie.',
            ],
        },
        en: {
            role: 'Part-time Assistant, Car Rental',
            period: 'July 2024 – present',
            bullets: [
                'Manage records of rental agreements and documents in the company’s internal system.',
                'Handle vehicle handovers and returns, including condition checks and paperwork.',
            ],
        },
    },
    {
        id: 'waiter',
        org: 'U Troch ruží',
        sk: {
            role: 'Čašník',
            period: 'August 2023 – August 2024',
            bullets: ['Obsluhoval som 20–40 hostí za zmenu a riešil reklamácie priamo na mieste.'],
        },
        en: {
            role: 'Waiter',
            period: 'August 2023 – August 2024',
            bullets: ['Served 20–40 guests per shift and resolved complaints on the spot.'],
        },
    },
];

export const education = {
    period: '2024 –',
    sk: { school: 'Technická univerzita v Košiciach', degree: 'Informatika (Bc.)', present: 'súčasnosť' },
    en: { school: 'Technical University of Košice', degree: 'Computer Science (Bachelor’s)', present: 'present' },
};

export const skills = [
    { sk: 'Automatizácia', en: 'Automation', value: { sk: 'Python, lokálne LLM (Ollama), REST API, SQLite', en: 'Python, local LLMs (Ollama), REST API, SQLite' } },
    { sk: 'Vývoj', en: 'Development', value: 'Java, Spring Boot, C, JavaScript, React' },
    { sk: 'Nástroje', en: 'Tools', value: 'PostgreSQL, Docker, Git, Unix/Linux' },
    { sk: 'Jazyky', en: 'Languages', value: { sk: 'Angličtina C1', en: 'English C1' } },
];

// Zlúči spoločné polia položky s textami pre daný jazyk.
export const localize = (item, lang) => ({ ...item, ...item[lang] });
