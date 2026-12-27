import{i as o,v as b,s as w,c,m as j,e as a,d as v,j as g,a as x,p as B}from"./index-w5N5CJSj.js";import{yearsLabel as y}from"./home-BaKn7e5Z.js";const C=n=>c.find(i=>i.slug===n||i.id===n);function M(n,i){if(i.parts[0]==="event"){const e=o.get(i.parts[1]);if(!e)throw Object.assign(new Error("Not found"),{notFound:!0});const s=b.get(e.chapter);location.replace(`#/chapter/${s.slug}/${e.id}`);return}const t=C(i.parts[1]??"");if(!t)throw Object.assign(new Error("Not found"),{notFound:!0});w(`${y(t.years)}: ${t.title}`,t.subtitle);const d=c.indexOf(t),l=c[d-1],p=c[d+1],r=j.get(t.heroMedia),u=e=>B.find(s=>s.id===e)?.name??e,f=t.events.map(e=>`<article class="ev" id="${a(e.id)}" tabindex="-1">
    <div><div class="yr">${a(e.date??e.year)} · ${a(e.region)}</div><h3>${a(e.title)}</h3>
      <div class="tags"><span class="tag">${a(e.kind)}</span><a class="tag" href="#/timeline?cat=${a(e.category)}">${a(e.category)}</a>${(e.people??[]).map(s=>`<a class="tag" href="#/learn/people?at=p-${a(s)}">${a(u(s))}</a>`).join("")}</div>
      <p>${a(e.summary)}</p>
      ${(e.related??[]).filter(s=>o.has(s)).length?`<p class="cite">Connected: ${(e.related??[]).filter(s=>o.has(s)).map(s=>{const m=o.get(s);return`<a href="#/event/${a(s)}">${a(m.title)} (${m.year})</a>`}).join(" · ")}</p>`:""}
      ${v(e.sources)}<p class="cite"><a href="#/chapter/${a(t.slug)}/${a(e.id)}">Link to this moment</a></p></div>
    <div>${g(e.media?.[0])}</div></article>`).join(""),h=[...new Set(t.documentary.media)].filter(e=>e!==t.heroMedia).slice(0,12).map(e=>g(e)).join("");n.className=`view tf-${t.typeface} era-${t.palette.era}`,n.style.setProperty("--accent",t.palette.accent),n.innerHTML=`
  <header class="ch-hero">${r?`<img src="${a(x(r))}" alt="${a(r.alt)}" fetchpriority="high" />`:""}
    <div class="c"><p class="eyebrow">Chapter ${t.order} of ${c.length} · ${y(t.years)}</p><h1>${a(t.title)}</h1><p class="lede">${a(t.subtitle)}</p>
    <div class="btn-row"><a class="btn" href="#/watch/documentary?ch=${a(t.slug)}">Watch this chapter</a><a class="btn ghost" href="#/timeline?year=${t.years[0]}">Open in the time machine</a><a class="btn ghost" href="#/learn/present/${a(t.slug)}">Presenter mode</a></div></div>
  </header>
  ${r?`<p class="wrap cite" style="margin-top:.6rem">Above: ${a(r.title)}, ${a(r.date)}. ${a(r.attribution)} · <a href="${a(r.sourceUrl)}" target="_blank" rel="noopener noreferrer">${a(r.license)}</a></p>`:""}
  <section class="section narrow prose" aria-label="Narrative">${t.narrative.map(e=>`<p>${a(e)}</p>`).join("")}</section>
  <section class="wrap"><div class="context-grid">
    <section><p class="eyebrow">Society</p><p>${a(t.socialContext)}</p></section>
    <section><p class="eyebrow">The economy</p><p>${a(t.economy)}</p></section>
    <section><p class="eyebrow">Everyday life</p><p>${a(t.everydayLife)}</p></section>
  </div></section>
  <section class="section wrap" aria-labelledby="world-h"><p class="eyebrow">Beyond one country</p><h2 id="world-h">Around the world</h2>
    <div class="world">${t.international.map(e=>`<article><h4>${a(e.region)}</h4><p>${a(e.text)}</p>${v(e.sources)}</article>`).join("")}</div></section>
  <section class="section wrap" aria-labelledby="ev-h"><p class="eyebrow">Milestones and inventions</p><h2 id="ev-h">${t.events.length} moments that shaped the era</h2><div class="rail">${f}</div></section>
  <section class="section wrap" aria-labelledby="cons-h"><p class="eyebrow">The ledger</p><h2 id="cons-h">What progress gave, and what it cost</h2>
    <div class="ledger"><div><h3>Benefits</h3><ul>${t.consequences.benefits.map(e=>`<li>${a(e)}</li>`).join("")}</ul></div><div class="harms"><h3>Harms and trade-offs</h3><ul>${t.consequences.harms.map(e=>`<li>${a(e)}</li>`).join("")}</ul></div></div></section>
  ${h?`<section class="section wrap" aria-labelledby="gal-h"><p class="eyebrow">From the archive</p><h2 id="gal-h">Gallery</h2><div class="gallery">${h}</div></section>`:""}
  <nav class="wrap ch-pager section" aria-label="Chapter navigation">${l?`<a class="btn ghost" href="#/chapter/${a(l.slug)}">← ${a(l.title)}</a>`:"<span></span>"}${p?`<a class="btn" href="#/chapter/${a(p.slug)}">${a(p.title)} →</a>`:'<a class="btn" href="#/museum">Enter the museum →</a>'}</nav>`;const $=i.parts[2];$&&requestAnimationFrame(()=>{const e=document.getElementById($);e&&(e.scrollIntoView({block:"center"}),e.classList.add("hl"),e.focus({preventScroll:!0}))})}export{M as default,C as findChapter};
//# sourceMappingURL=chapter-H-EADrrO.js.map
