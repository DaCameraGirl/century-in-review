import{s,w as h,x as u,f as i,c as p,m as l,e as t}from"./index-vXvEI7II.js";const m=`# Methodology: Then vs Now Comparisons\r
\r
This document explains how the figures in \`src/content/comparisons.json\` were selected, how dollar amounts are adjusted for inflation, and what the comparisons can and cannot tell you. Full citations for every source id live in \`src/content/extra/research_compare-sources.json\`.\r
\r
## Data selection rules\r
\r
1. Every metric comes from a cited source, usually a government statistical agency (BLS, Census Bureau, NCHS, EIA, USDA, FHWA, BTS, FDIC, NCES), an international body (World Bank WDI, ILO, ITU, UNESCO, FAO, WHO, ICAO, IRENA, IEA), a university, or a national museum.\r
2. Each metric records its own year and region. "Then" values are as close to 1926 as available sources allow; where a global series starts later (for example World Bank series that begin in 1960, 1975, 1990 or 1998), the earliest available year is used and the note says so.\r
3. A small number of values are computed from published figures (for example the 2024 food share of spending, or a rate per 1,000 converted from a rate per 100,000). These are flagged in the metric's \`note\`.\r
4. Narratives are original prose that summarizes the cited figures and includes both benefits and harms and, where possible, international context.\r
\r
## Inflation adjustment (CPI-U)\r
\r
The \`cpi\` object holds annual averages of the U.S. Bureau of Labor Statistics Consumer Price Index for All Urban Consumers (CPI-U), U.S. city average, all items, not seasonally adjusted, base period 1982-84 = 100 (series CUUR0000SA0), for 1913 through 2025. The values were retrieved from the BLS public data API and cross-checked against the St. Louis Fed's FRED series CPIAUCNS.\r
\r
Only metrics with a \`nominalUSD\` field may be adjusted. The formula is:\r
\r
\\[ \\text{adjusted value} = \\text{nominalUSD} \\times \\frac{\\text{CPI}_{\\text{target year}}}{\\text{CPI}_{\\text{metric year}}} \\]\r
\r
Example: the Model T Runabout's 1925 list price of $260 expressed in 2025 dollars is \\( 260 \\times 321.943 / 17.5 \\approx \\$4{,}783 \\).\r
\r
Notes on the CPI series:\r
\r
- 2025 is the latest published annual average (321.943). The 2026 annual average was not yet published on December 27, 2026; it follows the December 2026 index, released in January 2027. The latest monthly index available is November 2026 (336.040), recorded in \`cpiLatestMonthly\` for reference only. The UI should treat 2025 as the latest target year.\r
- BLS did not collect the October 2025 monthly index because of a lapse in federal appropriations. BLS nevertheless published an official 2025 annual average, which is used here.\r
- Several "now" prices are December 2025 monthly average prices. Adjusting them with the 2025 annual average CPI introduces a small mismatch, noted on each such metric.\r
- Global figures reported in U.S. dollars (IRENA solar costs, AI model pricing, global AI investment) carry \`nominalUSD\`, but U.S. CPI reflects U.S. consumer prices, not prices in other countries. Adjusting them is an approximation.\r
\r
## Geographic caveats\r
\r
- Most long-run price, wage and household series are for the United States, because the United States has unusually continuous official statistics back to the 1920s. They should not be read as world experience.\r
- U.S. series from the 1920s and 1930s often cover limited populations: life expectancy in 1926 covers only the death-registration states, and the 1934-36 spending survey covers urban wage-earner and clerical families, not farm households. Rural and Black Americans were frequently undercounted or excluded.\r
- Global figures (World Bank, ILO, ITU, UNESCO, FAO, WHO) are averages that hide very large differences between regions. Where a source reports the gap, for example ITU on high- versus low-income economies or the World Bank on Sub-Saharan Africa's share of people without electricity, the note includes it.\r
- "Then" and "now" values are not always measured identically. The note field explains definitional differences, such as manufacturing wages from a historical BLS report versus the modern Current Employment Statistics production-worker series.\r
\r
## Limits of the comparisons\r
\r
- Quality change: a 2025 car, phone or medical treatment is not the same product as its 1926 counterpart, so price comparisons understate how much capability has changed.\r
- Substitution and new goods: the CPI measures a changing basket. Many modern goods had no 1926 equivalent, and old goods such as ice deliveries have disappeared.\r
- Averages hide distribution: a national average wage or life expectancy says nothing about inequality by race, gender, region or income.\r
- Survey and model uncertainty: modeled ILO estimates, UN mortality estimates and preliminary BLS data are subject to revision. December 2025 payroll data were preliminary when collected.\r
- Saturation figures: the entertainment topic uses 1970 television ownership as a "now" figure because the Census source documents saturation; it is labeled with its year.\r
- Single-source figures: the 1927 transatlantic call price comes from a contemporary United Press report; the Library of Congress documents the event but not the tariff.\r
\r
## Updating the data\r
\r
When BLS publishes the 2026 annual average CPI-U (expected mid-January 2027), add \`"2026"\` to \`cpi\`, set \`cpiLatestYear\` to 2026 and update \`cpiNote\`. Metrics with a newer release (for example ATUS, ITU Facts and Figures or the TOP500 list) should be replaced with their new values and new accessed dates rather than edited in place.\r
`;function g(a){return t(a).replace(/^### (.*)$/gm,"<h3>$1</h3>").replace(/^## (.*)$/gm,"<h2>$1</h2>").replace(/^# (.*)$/gm,"<h2>$1</h2>").replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>').replace(/^[-*] (.*)$/gm,"<li>$1</li>").replace(/(<li>.*<\/li>\n?)+/g,r=>`<ul>${r}</ul>`).split(/\n{2,}/).map(r=>/^<(h\d|ul)/.test(r)?r:`<p>${r}</p>`).join(`
`)}function y(a,r){const n=r.parts[0];if(n==="privacy"){s("Privacy"),a.innerHTML=`<section class="narrow section"><p class="eyebrow">Privacy</p><h1>Privacy</h1>
    <p>This museum has no accounts, no advertising, no cookies and no third-party trackers. Fonts are loaded from Google Fonts. Images are served from this site.</p>
    <p>Your settings (reduced motion, quiz scores) stay in your browser's local storage. The site keeps simple, anonymous page counts on your device. They are sent to a first-party endpoint only if one is configured, and never if your browser sends Do Not Track or Global Privacy Control.</p>
    <p><button class="btn ghost" id="opt-out">Turn off anonymous counts on this device</button> <span id="opt-msg" aria-live="polite"></span></p></section>`,a.querySelector("#opt-out").addEventListener("click",()=>{h(),a.querySelector("#opt-msg").textContent="Turned off."});return}if(n==="about"){s("Methodology and integrity"),a.innerHTML=`<section class="narrow section"><p class="eyebrow">Integrity</p><h1>How this museum was made</h1>
    <p class="lede">Every milestone links to at least one authoritative source, such as a national archive, museum, space agency, university or statistical office. Narration and essays are original writing that summarises those sources. No quotation has been invented.</p>
    <p>Photographs are archival works in the public domain or under Creative Commons licences, credited individually. When an image is a reconstruction or an original graphic, it carries a visible label and is never presented as a photograph. Sound effects in the films are synthesised impressions, not archival recordings. The score is original and generated in the browser.</p>
    <p>The museum includes perspectives from outside the United States and Europe. It records harms as well as benefits: war, displacement, pollution, inequality, surveillance and the loss of work.</p>
    <div id="methodology">${g(m)}</div></section>`;return}s("Sources and licensing","Every source and media licence used in Century in Review.");const o=[...u.values()].sort((e,d)=>e.publisher.localeCompare(d.publisher)),c=new Set(i.flatMap(e=>e.sources));a.innerHTML=`<section class="wrap section"><p class="eyebrow">The archive</p><h1>Sources and licensing</h1>
  <p class="lede">${o.length} sources support ${i.length} milestones across ${p.length} chapters, illustrated by ${l.size} credited images.</p>
  <p class="notice">Images keep their original licences, listed below. The three films adapt some images shared under Attribution-ShareAlike, so the films are released under CC BY-SA 4.0. Original text, narration, code and 3D models are by the Century in Review project.</p>
  <h2>Sources</h2><div style="overflow-x:auto"><table class="data"><thead><tr><th>Publisher</th><th>Title</th><th>Type</th><th>Accessed</th></tr></thead><tbody>
  ${o.map(e=>`<tr id="src-${t(e.id)}"><td>${t(e.publisher)}</td><td><a href="${t(e.url)}" target="_blank" rel="noopener noreferrer">${t(e.title)}</a>${c.has(e.id),""}</td><td>${t(e.type)}</td><td>${t(e.accessed)}</td></tr>`).join("")}</tbody></table></div>
  <h2 class="section" style="padding-bottom:0">Media register</h2><div style="overflow-x:auto"><table class="data"><thead><tr><th>Image</th><th>Date</th><th>Creator / attribution</th><th>Licence</th><th>Kind</th></tr></thead><tbody>
  ${[...l.values()].map(e=>`<tr><td><a href="${t(e.sourceUrl)}" target="_blank" rel="noopener noreferrer">${t(e.title)}</a></td><td>${t(e.date)}</td><td>${t(e.attribution||e.creator)}</td><td>${e.licenseUrl?`<a href="${t(e.licenseUrl)}" target="_blank" rel="noopener noreferrer">${t(e.license)}</a>`:t(e.license)}</td><td>${t(e.kind)}</td></tr>`).join("")}</tbody></table></div></section>`}export{y as default};
//# sourceMappingURL=sources-uXP_Fw0g.js.map
