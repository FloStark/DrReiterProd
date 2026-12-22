# Deployment auf Netcup

`.github/workflows/deploy-netcup.yml` baut bei jedem Push auf `main` die Website mit Node.js 22 und TinaCMS. Der Workflow lässt sich auch unter **Actions → Deploy Ordination Dr. Reiter to Netcup → Run workflow** für `main` starten.

Unter **Settings → Secrets and variables → Actions → Repository secrets** werden diese Werte benötigt:

| Secret | Wert |
| --- | --- |
| `FTP_SERVER` | FTPS-Servername aus dem Netcup-Webhosting-Control-Panel, ohne Protokoll und ohne Pfad |
| `FTP_USERNAME`, `FTP_PASSWORD` | FTP-Zugang mit Schreibrechten auf `/drreiter.hosting250149.a150f.netcup.net/httpdocs/` |
| `TINA_TOKEN` | Lese-Token des TinaCloud-Projekts |
| `TINA_SEARCH_TOKEN` | Indexer-Token für die konfigurierte TinaCMS-Suche |

Die öffentliche Tina-Client-ID ist in `tina/config.ts` hinterlegt. Bei Bedarf lässt sie sich mit dem Secret `NEXT_PUBLIC_TINA_CLIENT_ID` überschreiben.

Der Build-Befehl `NETCUP_EXPORT=1 npm run build:strict` erzeugt `out/`. Nur dessen Inhalt wird per FTPS hochgeladen. Unter `/admin/` liegt der TinaCMS-Editor. Die Rezeptbestellung lädt das gewählte Rezeptblock-Formular per Klick; der separate Next.js-Endpunkt `/api/rezeptbestellung` wird nur im Node-Serverbetrieb bereitgestellt.

## Parallelbetrieb mit Netlify

Solange die Live-Seite auf Netlify liegt, die Git-Anbindung für `main` dort aktiviert lassen. Netlify verwendet wie GitHub Actions die Node-Version aus `.nvmrc`. Der Build-Befehl ist `npm run build`, das Publish-Verzeichnis ist `.next`; `NETCUP_EXPORT` wird nur im GitHub-Workflow gesetzt.

Meldet Netlify nach einem Node-Versionswechsel für `better-sqlite3` eine abweichende `NODE_MODULE_VERSION`, den neuesten Stand von `main` unter **Deploys** einmal ohne Build-Cache neu bauen lassen.
