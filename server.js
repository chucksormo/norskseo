import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(join(__dirname, 'public')));

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

// Pre-generated demo articles for when no API key is set
const DEMO_ARTICLES = {
  'rørlegger': {
    article: `<h1>Finn den beste rørleggeren i Oslo — din komplette guide</h1>
<p><em>Meta: Trenger du en pålitelig rørlegger i Oslo? Her er alt du trenger å vite for å finne riktig håndverker til jobben.</em></p>

<h2>Hvorfor velge en lokal rørlegger i Oslo?</h2>
<p>Når rørene lekker eller toalettet er tett, trenger du en <strong>rørlegger i Oslo</strong> som kan komme raskt. Lokale rørleggere kjenner de eldre bygårdene i sentrum, vet hvilke rørsystemer som er vanlige i ulike bydeler, og kan ofte stille opp på kort varsel.</p>
<p>En god rørlegger bør ha mesterbrev, være registrert i Brønnøysundregistrene, og helst ha gode anmeldelser på Google eller Mittanbud. Sertifisering fra Norske Rørleggerbedrifters Landsforening (NRL) er et ekstra kvalitetsstempel.</p>

<h2>Vanlige rørlegger-tjenester du kan trenge</h2>
<ul>
<li><strong>Akutt rørlegger</strong> — Vannlekkasjer, tette avløp, frostsprengning</li>
<li><strong>Baderom-renovering</strong> — Nytt bad med membran, fliser og moderne armaturer</li>
<li><strong>Varmepumpe og VVS</strong> — Installasjon av varmepumpe eller gulvvarme</li>
<li><strong>Stikkledning og utvendig rør</strong> — Utskifting av gamle rør til kommunalt nett</li>
</ul>
<p>En erfaren <strong>rørlegger i Oslo</strong> kan håndtere alt fra enkle reparasjoner til komplette rehabiliteringer av VVS-anlegg.</p>

<h2>Hva koster en rørlegger i Oslo?</h2>
<p>Prisene varierer, men du kan forvente følgende i 2026:</p>
<ul>
<li>Timepris: 800–1 400 kr (eks. mva)</li>
<li>Utrykningsgebyr: 500–1 500 kr</li>
<li>Baderom komplett: 150 000–350 000 kr</li>
</ul>
<p>Tips: Be alltid om skriftlig pristilbud før arbeidet starter. Sammenlign gjerne 2–3 tilbud for større jobber.</p>

<h2>Slik velger du riktig rørlegger</h2>
<p>Ikke gå bare etter pris. Se etter disse kvalitetstegnene:</p>
<ol>
<li>Mesterbrev og NRL-medlemskap</li>
<li>Gode Google-anmeldelser (4+ stjerner)</li>
<li>Garanti på utført arbeid</li>
<li>Tydelig kommunikasjon og skriftlig tilbud</li>
</ol>

<h2>Ta kontakt i dag</h2>
<p>Trenger du en pålitelig <strong>rørlegger i Oslo</strong>? Ta kontakt for en uforpliktende befaring og pristilbud. Vi hjelper deg med alt fra dryppende kraner til komplett baderom-renovering.</p>

<p><strong>Foreslåtte interne lenker:</strong></p>
<ul>
<li><a href="#">Les mer om våre baderom-renoveringer</a></li>
<li><a href="#">Se prisliste for rørlegger-tjenester</a></li>
<li><a href="#">Akutt rørlegger — ring oss nå</a></li>
</ul>`
  },
  'default': {
    article: `<h1>Hvorfor din bedrift trenger profesjonelt SEO-innhold i 2026</h1>
<p><em>Meta: Øk synligheten din på Google.no med SEO-optimalisert innhold. Lær hvorfor norske bedrifter investerer i innholdsmarkedsføring.</em></p>

<h2>Google er den nye forsiden</h2>
<p>Over 90% av norske forbrukere starter kjøpsprosessen med et Google-søk. Hvis bedriften din ikke dukker opp på første side, mister du kunder til konkurrentene — hver eneste dag.</p>
<p><strong>SEO-innhold</strong> er den mest kostnadseffektive måten å bli synlig på. I motsetning til annonser, fortsetter organisk trafikk å levere resultater lenge etter at innholdet er publisert.</p>

<h2>Hva er SEO-optimalisert innhold?</h2>
<p>SEO-innhold er tekst som er skrevet for å rangere høyt på Google, samtidig som det gir verdi til leseren. Det handler om:</p>
<ul>
<li><strong>Riktige søkeord</strong> — Bruk ordene kundene dine faktisk søker etter</li>
<li><strong>God struktur</strong> — Overskrifter (H1, H2, H3) som gjør innholdet skannbart</li>
<li><strong>Kvalitet</strong> — Informasjon som svarer på spørsmål og løser problemer</li>
<li><strong>Interne lenker</strong> — Koble relaterte sider for bedre brukeropplevelse</li>
</ul>

<h2>Norsk innhold for norske kunder</h2>
<p>Mange bedrifter gjør feilen å bruke engelskspråklige AI-verktøy og oversette til norsk. Resultatet blir stivt og unaturlig. Ekte <strong>SEO-innhold på norsk</strong> krever forståelse for norsk kultur, språkbruk og søkemønstre.</p>
<p>For eksempel: nordmenn søker annerledes enn amerikanere. Vi bruker andre formuleringer, har andre behov, og forventer en annen tone.</p>

<h2>Kom i gang med SEO i dag</h2>
<p>Du trenger ikke et dyrt byrå for å starte med SEO-innhold. Med riktig verktøy kan du generere profesjonelle, norske artikler som rangerer — på sekunder.</p>
<p><strong>Prøv NorskSEO gratis</strong> og se forskjellen selv. Din neste kunde googler akkurat nå — sørg for at de finner deg.</p>

<p><strong>Foreslåtte interne lenker:</strong></p>
<ul>
<li><a href="#">Se våre SEO-pakker og priser</a></li>
<li><a href="#">Les kundehistorier og resultater</a></li>
<li><a href="#">Bestill en gratis SEO-analyse</a></li>
</ul>`
  }
};

app.post('/api/generate', async (req, res) => {
  const { businessName, keyword, businessType } = req.body;

  if (!businessName || !keyword) {
    return res.status(400).json({ error: 'Mangler bedriftsnavn eller søkeord' });
  }

  // If API key is available, use live generation
  if (ANTHROPIC_API_KEY) {
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 2000,
          messages: [{
            role: 'user',
            content: `Du er en norsk SEO-ekspert. Skriv en SEO-optimalisert bloggartikkel for bedriften "${businessName}" (${businessType || 'generell bedrift'}).

Hovedsøkeord: "${keyword}"

Krav:
- Tittel med H1 (inkluder søkeordet)
- Meta-beskrivelse (maks 155 tegn, i <em> tag)
- 3-4 seksjoner med H2-overskrifter
- Naturlig bruk av søkeordet (3-5 ganger)
- Norsk bokmål, profesjonell men vennlig tone
- Ca 500-700 ord
- Inkluder en CTA på slutten
- Legg til 3 foreslåtte interne lenke-ankertekster

Formater som HTML med semantiske tags.`
          }]
        })
      });

      const data = await response.json();
      
      if (data.error) {
        return res.status(500).json({ error: data.error.message });
      }

      return res.json({ 
        article: data.content[0].text,
        meta: { businessName, keyword, model: 'claude-sonnet-4-20250514', mode: 'live', generatedAt: new Date().toISOString() }
      });
    } catch (err) {
      console.error('API error, falling back to demo:', err.message);
    }
  }

  // Demo mode: use pre-generated articles with business name injected
  console.log(`[Demo mode] Generating for: ${businessName} (${businessType})`);
  
  // Simulate generation delay
  await new Promise(r => setTimeout(r, 2000));
  
  const template = DEMO_ARTICLES[businessType] || DEMO_ARTICLES['default'];
  const article = template.article
    .replace(/din bedrift/g, businessName)
    .replace(/bedriften din/g, businessName);

  res.json({
    article,
    meta: { businessName, keyword, mode: 'demo', generatedAt: new Date().toISOString() }
  });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`[NorskSEO] Running on http://localhost:${PORT}`);
});
