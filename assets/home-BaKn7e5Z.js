import{s as c,c as o,e as t,a as s,m as i,f as l,l as h}from"./index-w5N5CJSj.js";const d=e=>e[0]===e[1]?`${e[0]}`:`${e[0]}–${e[1]}`;function p(){return`<div class="decades">${o.map(e=>`<a class="decade-tile era-${e.palette.era}" href="#/chapter/${t(e.slug)}">
    <img src="${t(s(i.get(e.heroMedia)))}" alt="" loading="lazy" />
    <div class="t"><div class="y">${d(e.years)}</div><h3>${t(e.title)}</h3></div></a>`).join("")}</div>`}function y(e){c("");const n=o.map(a=>`<div class="era-${a.palette.era}" style="background-image:url('${t(s(i.get(a.heroMedia)))}');filter:${a.palette.era==="sepia"?"sepia(.8)":a.palette.era==="mono"?"grayscale(1)":"none"}"></div>`).join("");e.innerHTML=`
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-bg" aria-hidden="true">${n}</div>
    <div class="hero-copy">
      <p class="eyebrow">A CompassUltra Production · 1926 – 2026</p>
      <h1 id="hero-title">Century <em>in</em> Review</h1><p class="lede" style="font-size:clamp(1.4rem,3vw,2.2rem);color:var(--gold-2);margin:-.4rem 0 1rem">From Survival to Silicon</p>
      <p class="lede">100 years of human struggle, innovation and transformation, told across eleven chapters and every continent. From the crank telephone to the conversational machine, this is how the world changed, and what it cost.</p>
      <div class="btn-row"><a class="btn" href="#/watch/trailer">Watch the trailer</a><a class="btn ghost" href="#/watch/journey">The five-minute journey</a><a class="btn ghost" href="#/watch/documentary">The documentary</a></div>
    </div>
  </section>
  <section class="section wrap" aria-labelledby="ch-h">
    <p class="eyebrow">Eleven chapters</p>
    <h2 id="ch-h">Walk the century, decade by decade</h2>
    <p class="lede" style="max-width:760px">Each gallery's photographs shift from sepia to monochrome to Kodachrome to digital colour, so the look of each one follows the photography of its time.</p>
    ${p()}
  </section>
  <section class="section wrap" aria-label="Ways to explore">
    <div class="context-grid">
      <section><p class="eyebrow">Time machine</p><h3>${l.length} documented moments</h3><p>Choose any year from 1926 to 2026, compare two eras side by side, and follow inventions to the inventions they made possible.</p><a href="#/timeline">Open the time machine →</a></section>
      <section><p class="eyebrow">3D museum</p><h3>Six wings, ${h.reduce((a,r)=>a+r.objects.length,0)} artifacts</h3><p>Enter a grand atrium and choose a wing: Everyday Life, Communication, Aviation &amp; Space, Automotive, Medicine, and Computing &amp; AI. Dial a rotary telephone, tune a valve radio, type on a typewriter, run a punched-card program.</p><a href="#/museum">Enter the museum →</a></section>
      <section><p class="eyebrow">Then &amp; now</p><h3>Fifteen ways life changed</h3><p>Prices, wages and travel times with sourced, inflation-adjusted comparisons, and honest notes about where the data is thin.</p><a href="#/compare">Compare the eras →</a></section>
      <section><p class="eyebrow">Lived moments</p><h3>What it felt like</h3><p>Washday in 1926, a Depression dinner table, a wartime letter, the Moon landing on television, a dial-up connection, a pandemic workday and a collaboration with AI.</p><a href="#/moments">Live the moments →</a></section>
      <section><p class="eyebrow">For classrooms</p><h3>Encyclopedia, quizzes and presenter mode</h3><p>Search every entry, read inventor biographies, trace technology family trees and present chapters full-screen.</p><a href="#/learn">Start learning →</a></section>
    </div>
  </section>
  <section class="section narrow">
    <p class="notice">Every photograph is credited to its archive with its licence. Any reconstruction is labelled clearly and never shown as a real photograph. Each fact links to the source it came from.</p>
  </section>`}export{p as decadeTiles,y as default,d as yearsLabel};
//# sourceMappingURL=home-BaKn7e5Z.js.map
