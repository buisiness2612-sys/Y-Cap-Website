# YCAP Finance

Nederlandstalig administratiekantoor. Het project genereert twintig zelfstandige pagina’s uit React-componenten. De browser gebruikt kleine JavaScript-modules voor de interactie. De TypeScript Worker verzorgt de API en de sitemap. Er is geen klantportaal.

## Lokaal bekijken

De repository bevat de broncode. Vite bouwt de website met React, Lucide en lokale variabele WOFF2-lettertypen van Fontsource. De map `dist/` wordt tijdens de build gegenereerd en valt buiten Git. Bewerk alleen de bronbestanden.

```bash
git clone https://github.com/buisiness2612-sys/Y-Cap-Website.git
cd Y-Cap-Website
```

## Installatie

Gebruik Node.js 22.14 of nieuwer, bij voorkeur een actuele LTS-versie, en npm. Voer alle opdrachten uit in de projectmap.

```bash
npm install
npm run dev
```

De geteste pakketversies staan in `package-lock.json`. Gebruik `npm ci` voor een schone, reproduceerbare installatie. Bewaar geen toegangssleutels in npm-configuratie binnen dit project.

## Controles

```bash
npm test
npm run build
npx wrangler deploy --dry-run
npm run preview
```

Stop de preview voor de browsertests. De testserver start dan zelf.

```bash
npx playwright install chromium
npm run test:browser
```

De browsertests bezoeken alle twintig routes op 320, 375, 390, 430, 768, 1024, 1440, 1920 en 2560 pixels. Ze controleren onder meer op horizontale overloop, fouten bij laden, de menuknop, de twee grafiekweergaven, formulierafhandeling en reduced motion. Gebruik daarnaast Lighthouse op de productiebuild voor desktop en mobiel. Controleer focusvolgorde, tekstvergroting en een echte iOS- en Android-browser. Streef naar 90 of hoger per categorie.

De Vite-servers tonen het formulier in testmodus. Gebruik na de build `npx wrangler dev` voor controles van statische routes, 404, sitemap en de API in de lokale Worker. De tests in `test/worker.test.mjs` simuleren Turnstile en aflevering zonder persoonsgegevens te versturen.

De workflow `Website controleren` gebruikt alleen leesrechten. Bij een push naar `main` en bij pull requests controleert deze de installatie, de tests, de build, een proefrun van Wrangler en de statische routes van de lokale Worker. De productiebuild is zeven dagen beschikbaar als GitHub Actions-artefact. Bij een push controleert Lighthouse de homepage op mobiel en desktop. Deze workflow publiceert niets.

Test de lokale Worker ook handmatig met `npx wrangler dev --local --ip 127.0.0.1 --port 8790` en in een tweede terminal `node test/routes.worker.mjs`. De test verwacht het formulier in de standaard uitgeschakelde stand.

## Projectstructuur

| Bestand | Functie |
| --- | --- |
| `src/content.mjs` | Bedrijfsgegevens, teksten, diensten, pakketten, kennisbank en routes |
| `src/ui.mjs`, `src/pages.mjs` | Gedeelde React-componenten, navigatie, footer en pagina’s |
| `src/figures.mjs`, `src/dashboard.mjs` | Fictieve cijfers, berekeningen en interactieve grafieken |
| `src/enhance.mjs`, `src/main.mjs` | Toetsenbord, animaties, interactie en optionele API |
| `src/contact.mjs`, `src/validation.mjs` | Formulier en gedeelde validatie |
| `src/theme.css` | Kleuren, lettertypen, knoppen, header en hero |
| `src/dashboard.css`, `src/sections.css`, `src/responsive.css` | Grafieken, secties en schermformaten |
| `src/seo.mjs`, `src/render.mjs` | Statische HTML, metadata, structured data en sitemap |
| `worker/index.ts`, `worker/contact.mjs` | Worker-routes en beveiligde overdracht |
| `public/` | Favicon, statische bestanden en beveiligingsheaders |

Wijzig de inhoud in de gegevensbestanden, voeg bij nieuwe diensten een unieke slug en een icoon toe en controleer gerelateerde diensten in `groups` en `articles`. De detailpagina’s en formuliervelden volgen automatisch. Houd toekomstige klantfunctionaliteit gescheiden van de demonstratiecijfers. Voeg voor toegang tot echte financiële informatie eerst authenticatie, autorisatie en passende gegevensbescherming toe.

## Eerst aanvullen

- Vervang het tijdelijke beeldmerk. Plaats het echte transparante logo onder `public/merk/`, stel `brand.logo` in op het pad vanaf de webroot en vervang `public/favicon.svg`. Behoud de verhouding van het originele bestand.
- Stel `brand.portrait` in op een eigen WebP-portret. Controleer de alt-tekst. Voeg in `about()` de bevestigde achtergrond en ervaring toe.
- Vul e-mailadres, telefoonnummer, LinkedIn, KvK, tarieven en pakketinhoud pas in na bevestiging. Vervang de voorlopige privacyverklaring en voorwaarden. Werk daarna het indexeringsbeleid in `src/seo.mjs` bij.
- Stel de publieke buildvariabele `SITE_URL` in op de definitieve HTTPS-oorsprong zonder pad. De build neemt die op in canonieke links, Open Graph en een fysiek sitemapbestand. Zonder domein bedient de Worker `/sitemap.xml` en `/robots.txt` op de huidige host.
- Gebruik voor een eigen domein de domeininstellingen van de Worker. Wijzig daarna ook de toegestane oorsprong en Turnstile-hostnaam.

## GitHub

Gebruik [buisiness2612-sys/Y-Cap-Website](https://github.com/buisiness2612-sys/Y-Cap-Website) met productietak `main`. Werk wijzigingen bij voorkeur uit op een eigen branch. Controleer `git diff --cached` op onbedoelde bestanden en geheimen voor iedere commit. Integreer andere wijzigingen voordat u pusht en gebruik geen force push.

## Cloudflare Workers met Static Assets

Maak alleen met toestemming de productieverbinding. Koppel in Workers & Pages de GitHub-repository via de native Git-integratie van Workers Builds. Geef de Cloudflare GitHub-app toegang tot de gekozen repository. Kies de volgende instellingen.

| Instelling | Waarde |
| --- | --- |
| Worker | `ycap-finance` |
| Repository | `buisiness2612-sys/Y-Cap-Website` |
| Productietak | `main` |
| Hoofdmap | `/` |
| Build | `npm run build` |
| Publicatie | `npx wrangler deploy` |
| Statische uitvoer | `dist` |
| Preview | `npx wrangler preview` |

Schakel automatische builds voor `main` in en selecteer voor testbranches en pull requests de gewenste previewtriggers in de buildinstellingen. Houd previews zonder productiegeheimen. Er is geen tweede deployment via GitHub Actions. Voor een eenmalige, uitdrukkelijk goedgekeurde publicatie vanaf een aangemelde computer is `npm run deploy` beschikbaar.

Elke pagina heeft een eigen map met `index.html`. Daarom gebruikt Wrangler automatische afsluitende slashes en een eigen 404-pagina. Interne URL’s blijven bij direct openen of verversen werken. De Worker behandelt de API, robots.txt en de sitemap vóór de statische bestanden. De compatibiliteitsdatum is 2026-12-15. Werk Wrangler bij als de gebruikte lokale versie die datum nog niet kent.

## Formulier activeren

Standaard staat verzending uit. Gebruik geen financiële documenten of echte klantgegevens in testomgevingen. Bepaal voor productie wie aanvragen mag ontvangen, hoe lang ze bewaard worden en welke privacytekst vereist is. Activeer het formulier pas wanneer de ontvangst en opvolging betrouwbaar geregeld zijn.

1. Maak voor het echte domein een Turnstile-widget. De actie is `kennismaking`. De Worker controleert de respons, de actie en de hostnaam.
2. Richt een eigen HTTPS-ontvanger op een andere, vertrouwde oorsprong in. Deze accepteert een POST met `Authorization: Bearer <geheim>` en JSON met `type` gelijk aan `kennismaking` en `contact` met uitsluitend de zeven velden `name`, `company`, `email`, `phone`, `business`, `service` en `message`. Controleer de autorisatie en verwerk het bericht als platte tekst. Geef pas na werkelijke acceptatie een 2xx-antwoord met `Content-Type: application/json` en `{"received":true}`.
3. Configureer de volgende Worker-runtimewaarden in Variables and Secrets of voer de opdrachten hieronder uit. De CLI vraagt interactief om de waarde. Neem geen geheimen op in broncode, de shellgeschiedenis, de browser of in `VITE_*`-variabelen. `CONTACT_ORIGIN` is de exacte HTTPS-oorsprong zonder afsluitende slash.
4. Stel op Cloudflare een passende limiet voor POST-verzoeken naar `/api/contact` in. Controleer dat de ontvanger geen onnodige gegevens logt. Test met fictieve waarden. Zet `CONTACT_ENABLED` als laatste op `true` bij de goedgekeurde activering. Gebruik `false` om de route weer te blokkeren.

```bash
npx wrangler secret put CONTACT_ORIGIN
npx wrangler secret put CONTACT_WEBHOOK
npx wrangler secret put CONTACT_TOKEN
npx wrangler secret put TURNSTILE_SITE_KEY
npx wrangler secret put TURNSTILE_SECRET_KEY
npx wrangler secret put CONTACT_ENABLED
```

De publieke Turnstile-sitekey gaat via de configuratieroute naar de browser. Andere waarden blijven in de Worker. Er is geen database in dit project. Er worden geen formuliergegevens gelogd of in browseropslag bewaard. De API controleert het oorsprongsadres, JSON-type, de maximale grootte, het verborgen spamveld en iedere invoer en weigert redirects bij externe verzoeken. Alleen een geldige, bevestigde aanvraag resulteert in HTTP 201 en de succesmelding.

## Documentatie

- [Worker en statische bestanden](https://developers.cloudflare.com/workers/static-assets/routing/worker-script/)
- [HTML-routes](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/)
- [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
- [Servervalidatie van Turnstile](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)
