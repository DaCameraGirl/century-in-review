import{s as L,$,e as o,p as j,f as y,d as w,q as I,k as q,h as M,c as f,n as g,u as S,i as T,l as C,m as E,j as N,a as H}from"./index-BwmhyX3j.js";import{findChapter as x}from"./chapter-DVZtHMyO.js";import"./home-2JVNqFTv.js";let b=null;const v=a=>a.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").split(/[^a-z0-9]+/).filter(i=>i.length>1);function k(){if(b)return b;const a=[...f.map(e=>({title:`${e.title} (${e.years[0]}–${e.years[1]})`,text:[e.subtitle,...e.narrative,e.socialContext,e.economy,e.everydayLife].join(" "),href:`#/chapter/${e.slug}`,type:"Chapter"})),...y.map(e=>({title:`${e.title} (${e.year})`,text:`${e.summary} ${e.region} ${e.category}`,href:`#/event/${e.id}`,type:e.kind==="invention"?"Invention":"Event"})),...j.map(e=>({title:e.name,text:`${e.bio} ${e.nationality}`,href:`#/learn/people?at=p-${e.id}`,type:"Person"})),...I.map(e=>({title:e.term,text:e.definition,href:`#/learn/glossary?at=g-${z(e.term)}`,type:"Glossary"})),...C.flatMap(e=>e.objects.map(s=>({title:`${s.name} (${s.year??s.era})`,text:`${s.description} ${s.howItWorked}`,href:`#/museum/${e.id}/${s.id}`,type:"Museum object"})))],i=new Map;return a.forEach((e,s)=>new Set(v(`${e.title} ${e.title} ${e.text}`)).forEach(l=>{i.has(l)||i.set(l,new Set),i.get(l).add(s)})),b={docs:a,terms:i}}function A(a){const{docs:i,terms:e}=k(),s=v(a);if(!s.length)return[];const l=new Map;return s.forEach((r,c)=>{const d=[...e.keys()].filter(t=>c===s.length-1?t.startsWith(r):t===r),p=new Set;d.forEach(t=>e.get(t).forEach(n=>p.add(n))),p.forEach(t=>l.set(t,(l.get(t)??0)+1+(v(i[t].title).some(n=>n.startsWith(r))?2:0))),[...l.keys()].forEach(t=>{p.has(t)||l.delete(t)})}),[...l.entries()].sort((r,c)=>c[1]-r[1]).slice(0,60).map(([r])=>i[r])}const z=a=>a.toLowerCase().replace(/[^a-z0-9]+/g,"-"),R=[["search","Encyclopedia"],["people","Inventors & figures"],["trees","Technology family trees"],["glossary","Glossary"],["quiz","Quizzes"],["resources","Educator resources"]];function V(a,i){const e=i.parts[1]??"search";if(e==="present")return W(a,i);L("Learn","Encyclopedia, inventor biographies, technology family trees, glossary, quizzes and educator resources."),a.innerHTML=`<section class="wrap section" style="padding-bottom:1rem"><p class="eyebrow">The learning centre</p><h1>Learn</h1>
    <nav class="topic-tabs" aria-label="Learning sections">${R.map(([r,c])=>`<a class="tag" style="font-size:.85rem;padding:.45rem .8rem;${r===e?"background:var(--gold);color:var(--midnight)":""}" href="#/learn/${r}" ${r===e?'aria-current="page"':""}>${c}</a>`).join("")}</nav></section>
    <section class="wrap" id="learn-body"></section>`;const s=$("#learn-body",a);if(e==="search"){s.innerHTML=`<label for="q" class="sr-only">Search the encyclopedia</label><input id="q" class="search-big" type="search" placeholder="Search inventions, people, places and ideas (for example: penicillin, Sputnik, Kenya)" autocomplete="off" value="${o(i.query.get("q")??"")}" /><p id="q-status" class="cite" aria-live="polite"></p><div class="results" id="res"></div>`;const r=$("#q",s),c=()=>{const d=r.value.trim(),p=A(d);$("#q-status",s).textContent=d?`${p.length} result${p.length===1?"":"s"} for “${d}”`:`${k().docs.length} entries indexed. Start typing to search.`,$("#res",s).innerHTML=p.map(t=>`<a class="result" href="${o(t.href)}"><span class="eyebrow">${o(t.type)}</span><br /><b>${q(t.title,d)}</b><br /><span>${q(t.text.slice(0,220),d)}…</span></a>`).join(""),M(`#/learn/search${d?"?q="+encodeURIComponent(d):""}`)};r.addEventListener("input",c),c(),r.focus()}e==="people"&&(s.innerHTML=`<div class="obj-grid">${j.map(r=>{const c=y.filter(d=>d.people?.includes(r.id));return`<article class="ecard" id="p-${o(r.id)}"><p class="eyebrow">${o(r.nationality)} · ${o(r.born)}${r.died?`–${o(r.died)}`:""}</p><h3>${o(r.name)}</h3><p>${o(r.bio)}</p>${c.length?`<p class="cite">In the museum: ${c.map(d=>`<a href="#/event/${o(d.id)}">${o(d.title)}</a>`).join(" · ")}</p>`:""}${w(r.sources)}</article>`}).join("")}</div>`),e==="glossary"&&(s.innerHTML=`<dl class="gloss narrow" style="margin:0">${I.map(r=>`<dt id="g-${z(r.term)}">${o(r.term)}</dt><dd>${o(r.definition)}${w(r.sources)}</dd>`).join("")}</dl>`),e==="trees"&&O(s,i.query.get("cat")??"computing"),e==="quiz"&&D(s,i.parts[2]),e==="resources"&&U(s);const l=i.query.get("at");l&&requestAnimationFrame(()=>document.getElementById(l)?.scrollIntoView({block:"center"}))}function O(a,i){const e=[...new Set(y.map(n=>n.category))].sort(),s=y.filter(n=>n.category===i),l=1100,r=46,c=n=>40+(n-1926)/100*(l-280),d=new Map(s.map((n,h)=>[n.id,{x:c(n.year),y:30+h*r}])),p=s.flatMap(n=>(n.related??[]).filter(h=>d.has(h)).map(h=>[n.id,h])),t=60+s.length*r;a.innerHTML=`<p>A technology family tree for each subject. Each node is a documented milestone placed on the century's time axis. Lines join developments that the sources connect. Choose a node to open it.</p>
  <p><label for="tree-cat">Subject </label><select id="tree-cat" class="field">${e.map(n=>`<option ${n===i?"selected":""}>${o(n)}</option>`).join("")}</select></p>
  <div class="tree"><svg viewBox="0 0 ${l} ${t}" width="${l}" height="${t}" role="img" aria-label="Family tree of ${o(i)} milestones, ${s.length} nodes">
  ${[1930,1950,1970,1990,2010].map(n=>`<line x1="${c(n)}" x2="${c(n)}" y1="0" y2="${t}" stroke="rgba(205,178,122,.15)" /><text x="${c(n)+4}" y="14" style="fill:var(--gold)">${n}</text>`).join("")}
  ${p.map(([n,h])=>{const u=d.get(n),m=d.get(h);return`<path d="M${u.x},${u.y} C${(u.x+m.x)/2},${u.y} ${(u.x+m.x)/2},${m.y} ${m.x},${m.y}" fill="none" stroke="rgba(205,178,122,.55)" />`}).join("")}
  ${s.map(n=>{const h=d.get(n.id);return`<a href="#/event/${o(n.id)}"><circle cx="${h.x}" cy="${h.y}" r="6" fill="var(--gold)" /><text x="${h.x+12}" y="${h.y+4}">${o(n.year)} · ${o(n.title.slice(0,48))}</text></a>`}).join("")}
  </svg></div>`,$("#tree-cat",a).addEventListener("change",n=>{location.hash=`#/learn/trees?cat=${encodeURIComponent(n.target.value)}`})}function D(a,i){const e=i?x(i):void 0;if(!e){a.innerHTML=`<p>Five questions per chapter, each with an explanation and a link back to the exhibit.</p><div class="obj-grid">${f.map(c=>{const d=g.getItem(`cir-quiz-${c.id}`);return`<a class="result" href="#/learn/quiz/${o(c.slug)}"><span class="eyebrow">${c.years[0]}–${c.years[1]}</span><br /><b>${o(c.title)}</b><br /><span class="cite">${d?`Best score: ${d}`:"Not yet taken"}</span></a>`}).join("")}</div>`;return}const s=S.find(c=>c.chapter===e.id||c.chapter===e.slug);if(!s){a.innerHTML="<p>This quiz is being prepared.</p>";return}let l=0,r=0;a.innerHTML=`<div class="narrow" style="margin:0"><h2>${o(e.title)} quiz</h2>${s.questions.map((c,d)=>`<fieldset class="quiz-q" data-q="${d}"><legend><b>${d+1}. ${o(c.q)}</b></legend>${c.options.map((p,t)=>`<button data-j="${t}">${o(p)}</button>`).join("")}<p class="cite" hidden aria-live="polite"></p></fieldset>`).join("")}<p id="qz-score" class="lede" aria-live="polite"></p><a class="btn ghost" href="#/learn/quiz">All quizzes</a></div>`,a.addEventListener("click",c=>{const d=c.target.closest("button[data-j]");if(!d)return;const p=d.closest("[data-q]");if(p.dataset.done)return;const t=s.questions[Number(p.dataset.q)],n=Number(d.dataset.j);p.dataset.done="1",r++,p.querySelectorAll("button").forEach((u,m)=>{u.disabled=!0,m===t.answer&&u.classList.add("right")}),n===t.answer?l++:d.classList.add("wrong");const h=p.querySelector("p");if(h.hidden=!1,h.innerHTML=`${n===t.answer?"Correct.":"Not quite."} ${o(t.explain)}${t.eventId&&T.has(t.eventId)?` <a href="#/event/${o(t.eventId)}">See the exhibit →</a>`:""}`,r===s.questions.length){$("#qz-score",a).textContent=`You scored ${l} of ${s.questions.length}.`;const u=`cir-quiz-${e.id}`,m=Number((g.getItem(u)??"0").split("/")[0]);l>=m&&g.setItem(u,`${l}/${s.questions.length}`)}})}function F(a){const i=S.find(e=>e.chapter===a.id||e.chapter===a.slug);return`CENTURY IN REVIEW 1926–2026 · FROM SURVIVAL TO SILICON
Lesson sheet: ${a.title} (${a.years[0]}–${a.years[1]})

${a.subtitle}

OVERVIEW
${a.narrative.join(`

`)}

SOCIETY
${a.socialContext}

ECONOMY
${a.economy}

EVERYDAY LIFE
${a.everydayLife}

AROUND THE WORLD
${a.international.map(e=>`- ${e.region}: ${e.text}`).join(`
`)}

KEY MILESTONES
${a.events.map(e=>`- ${e.year} ${e.title} (${e.region}): ${e.summary}`).join(`
`)}

BENEFITS
${a.consequences.benefits.map(e=>"- "+e).join(`
`)}

HARMS AND TRADE-OFFS
${a.consequences.harms.map(e=>"- "+e).join(`
`)}

DISCUSSION QUESTIONS
- Which invention in this chapter changed everyday life most, and for whom?
- Who benefited least from these changes, and why?
- How did this era look from outside Europe and North America?
${i?`
QUIZ
${i.questions.map((e,s)=>`${s+1}. ${e.q}
${e.options.map((l,r)=>`   ${String.fromCharCode(97+r)}) ${l}`).join(`
`)}`).join(`
`)}

ANSWER KEY
${i.questions.map((e,s)=>`${s+1}. ${String.fromCharCode(97+e.answer)}: ${e.explain}`).join(`
`)}`:""}

Online: ${location.origin}${location.pathname}#/chapter/${a.slug}
`}function U(a){a.innerHTML=`<p class="lede">Free classroom materials for every chapter: lesson sheets with discussion questions and answer keys, full-screen presenter mode, and film transcripts with captions.</p>
  <div style="overflow-x:auto"><table class="data"><thead><tr><th>Chapter</th><th>Lesson sheet</th><th>Present</th><th>Watch</th><th>Quiz</th></tr></thead><tbody>
  ${f.map(i=>`<tr><td>${i.years[0]}–${i.years[1]} · ${o(i.title)}</td><td><button class="icon-btn" data-dl="${o(i.slug)}">Download (.txt)</button></td><td><a href="#/learn/present/${o(i.slug)}">Presenter mode</a></td><td><a href="#/watch/documentary?ch=${o(i.slug)}">Documentary chapter</a></td><td><a href="#/learn/quiz/${o(i.slug)}">Quiz</a></td></tr>`).join("")}</tbody></table></div>
  <p class="section">The full illustrated text edition, which works without JavaScript or 3D, is in the <a href="./text/index.html">accessible text edition</a>. Film captions and transcripts download from each film's page in the <a href="#/watch">screening room</a>.</p>`,a.addEventListener("click",i=>{const e=i.target.closest("[data-dl]");if(!e)return;const s=x(e.dataset.dl),l=document.createElement("a");l.href=URL.createObjectURL(new Blob([F(s)],{type:"text/plain"})),l.download=`century-in-review-${s.slug}-lesson.txt`,l.click()})}function W(a,i){const e=x(i.parts[2]??"")??f[0];L(`Presenting: ${e.title}`);const s=[{title:e.title,eyebrow:`${e.years[0]}–${e.years[1]}`,text:e.subtitle,media:e.heroMedia},...e.narrative.slice(0,2).map((t,n)=>({title:n?"The story continues":"The story",eyebrow:e.title,text:t,media:e.documentary.media[n+1]})),{title:"Everyday life",eyebrow:e.title,text:e.everydayLife,media:e.documentary.media[3]},...e.events.map(t=>({title:t.title,eyebrow:`${t.year} · ${t.region}`,text:t.summary,media:t.media?.[0]})),{title:"Around the world",eyebrow:e.title,text:e.international.map(t=>`${t.region}: ${t.text}`).join(" "),media:e.documentary.media[5]},{title:"What progress gave, and what it cost",eyebrow:e.title,text:`Benefits: ${e.consequences.benefits.join("; ")}. Harms: ${e.consequences.harms.join("; ")}.`,media:e.documentary.media[6]}];let l=Number(i.query.get("s"))||0;a.innerHTML=`<div class="present tf-${e.typeface} era-${e.palette.era}" role="dialog" aria-modal="true" aria-label="Presenter mode: ${o(e.title)}"><div class="slide" aria-live="polite"></div>
  <div class="bar"><a class="icon-btn" href="#/chapter/${o(e.slug)}">Exit</a><button class="icon-btn" data-d="-1">← Previous</button><button class="icon-btn" data-d="1">Next →</button><span class="cite" data-o="n"></span>
  <label class="cite" style="margin-left:auto">Chapter <select class="field" data-o="ch">${f.map(t=>`<option value="${o(t.slug)}" ${t===e?"selected":""}>${o(t.title)}</option>`).join("")}</select></label><button class="icon-btn" data-o="fs">Full screen</button></div></div>`;const r=$(".slide",a),c=()=>{const t=s[l],n=t.media?E.get(t.media):void 0;r.innerHTML=`<div><p class="eyebrow">${o(t.eyebrow)}</p><h2>${o(t.title)}</h2><p>${o(t.text)}</p></div><div>${n?N(t.media,{eager:!0}):""}</div>`,$("[data-o=n]",a).textContent=`${l+1} / ${s.length}`,s[l+1]?.media&&(new Image().src=H(E.get(s[l+1].media)))},d=t=>{l=Math.max(0,Math.min(s.length-1,l+t)),c()};a.addEventListener("click",t=>{const n=t.target.closest("[data-d]");n&&d(Number(n.dataset.d))}),$("[data-o=ch]",a).addEventListener("change",t=>{location.hash=`#/learn/present/${t.target.value}`}),$("[data-o=fs]",a).addEventListener("click",()=>$(".present",a).requestFullscreen?.().catch(()=>{}));const p=t=>{["ArrowRight","PageDown"," "].includes(t.key)&&(t.preventDefault(),d(1)),["ArrowLeft","PageUp"].includes(t.key)&&(t.preventDefault(),d(-1)),t.key==="Escape"&&(location.hash=`#/chapter/${e.slug}`)};return document.addEventListener("keydown",p),c(),()=>document.removeEventListener("keydown",p)}export{V as default,A as search,k as searchIndex};
//# sourceMappingURL=learn-DOP6iDmw.js.map
