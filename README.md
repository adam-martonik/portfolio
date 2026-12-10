# Adam Martonik — portfólio

Osobný web: **[adam-martonik.github.io/portfolio](https://adam-martonik.github.io/portfolio)** · [English version](https://adam-martonik.github.io/portfolio/?lang=en)

Študujem informatiku na TUKE v Košiciach a zameriavam sa na automatizáciu a optimalizáciu procesov. Baví ma nájsť opakovanú manuálnu prácu, pochopiť, ako v praxi prebieha, a nahradiť ju nástrojom, ktorý šetrí čas a znižuje chybovosť.

## Čo je na webe

- **Projekty:** automatizácia spracovania CEAH ticketov (Python, lokálny LLM cez Ollama), [Group Attendance Automation](https://github.com/adam-martonik/attendance-automation-showcase), [Job Alert Scraper](https://github.com/adam-martonik/email_jobs)
- **Hackathony:** Dr. House na TelIT 2026 (Deutsche Telekom IT), [Self-Diagnostic Kiosk](https://self-diagnostics-u2hg.onrender.com/) na Hack jak Brno
- **Ďalšie na GitHube:** [KlubManager SaaS](https://github.com/adam-martonik/klubmanager-showcase), [Vulnerability Lookup](https://github.com/adam-martonik/Vulnerability_Lookup_Personal_network), [Budget Planner](https://github.com/adam-martonik/budget)
- Pracovné skúsenosti, vzdelanie, zručnosti a kontakt

Celý web je v slovenčine aj angličtine.

## Technológie

React 18, Vite, Tailwind CSS 4 a písmo IBM Plex Sans/Mono (cez Fontsource, bez externých požiadaviek). Žiadne animačné ani ikonové knižnice. Svetlý a tmavý režim sa riadi nastavením systému.

## Spustenie

```bash
git clone https://github.com/adam-martonik/portfolio.git
cd portfolio
npm install --legacy-peer-deps
npm run dev
```

Web potom beží na `http://localhost:5173/portfolio/`.

## Úprava obsahu

Všetky texty sú v jednom súbore, [`src/data/content.js`](src/data/content.js):

- `profile` obsahuje kontakty a odkazy spoločné pre oba jazyky.
- `ui` obsahuje texty rozhrania a úvodu, oddelene pre `sk` a `en`.
- `projects`, `hackathons`, `moreProjects`, `experience`, `education` a `skills` majú spoločné polia (technológie, odkaz) a preložené texty v kľúčoch `sk` a `en`.

Nový projekt pridáš ako ďalšiu položku do príslušného poľa a vyplníš obe jazykové verzie.

Jazyk sa vyberá v tomto poradí: parameter `?lang=sk` alebo `?lang=en` v URL, potom voľba uložená z prepínača v hlavičke, a nakoniec jazyk prehliadača (slovenčina a čeština dostanú SK, ostatné EN). Logika je v [`src/i18n.jsx`](src/i18n.jsx).

## Štruktúra

```
src/
  data/content.js      obsah webu (SK + EN)
  i18n.jsx             výber a prepínanie jazyka
  sections/            Intro, Projects, Experience, Contact
  components/          Header, Footer, Section, Bullets
  index.css            farby, písmo, štýl odkazov
```

## Nasadenie

Každý push do vetvy `main` spustí workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), ktorý web zostaví a nasadí na GitHub Pages. Nová verzia je online zvyčajne do minúty.

## Kontakt

[work.martonik@gmail.com](mailto:work.martonik@gmail.com) · [LinkedIn](https://www.linkedin.com/in/adam-martonik-567a89385/) · [GitHub](https://github.com/adam-martonik)
