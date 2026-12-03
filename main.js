// 畫面渲染。文字在 data.js，這裡只負責版面和插圖。
(() => {
  const G = "#c9973f", GD = "#a8792a", GS = "#ecdcb8", INK = "#55555b", MUTE = "#cfcac1", PAPER = "#fbf8f2";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- 插圖 ---------- */
  const EDGES = [["neck","hip"],["neck","eF"],["eF","hF"],["neck","eB"],["eB","hB"],["hip","kF"],["kF","aF"],["aF","tF"],["hip","kB"],["kB","aB"],["aB","tB"]];
  function skeleton(p, { dx = 0, op = 1, r = 4.2, w = 3.2 } = {}) {
    const P = (k) => [p[k][0] + dx, p[k][1]];
    const lines = EDGES.map(([a, b]) => `<line x1="${P(a)[0]}" y1="${P(a)[1]}" x2="${P(b)[0]}" y2="${P(b)[1]}"/>`).join("");
    const joints = Object.keys(p).filter((k) => k !== "head").map((k) => `<circle cx="${P(k)[0]}" cy="${P(k)[1]}" r="${r}"/>`).join("");
    return `<g opacity="${op}"><circle cx="${P("head")[0]}" cy="${P("head")[1]}" r="${r * 3}" fill="none" stroke="${INK}" stroke-width="${w * 0.8}"/>
      <g stroke="${G}" stroke-width="${w}" stroke-linecap="round">${lines}</g>
      <g fill="#fff" stroke="${GD}" stroke-width="${w * 0.6}">${joints}</g></g>`;
  }
  const svg = (vb, body, label = "") => `<svg viewBox="${vb}" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

  const ART = {
    rag: () => svg("0 0 200 130", `
      <g fill="#fff" stroke="${MUTE}" stroke-width="1.5">
        <rect x="26" y="22" width="44" height="58" rx="5"/><rect x="18" y="30" width="44" height="58" rx="5"/>
        <rect x="10" y="38" width="44" height="58" rx="5" stroke="${INK}"/></g>
      <g stroke="${MUTE}" stroke-width="2.4" stroke-linecap="round"><line x1="18" y1="52" x2="46" y2="52"/><line x1="18" y1="62" x2="42" y2="62"/><line x1="18" y1="72" x2="46" y2="72"/><line x1="18" y1="82" x2="36" y2="82"/></g>
      <rect x="16" y="58" width="32" height="8" rx="2" fill="${GS}" opacity=".9"/>
      <path d="M62 64 C76 64 80 64 88 64" stroke="${G}" stroke-width="2" stroke-dasharray="3 4" fill="none"/>
      <circle cx="106" cy="62" r="17" fill="#fff" stroke="${G}" stroke-width="3"/><line x1="118" y1="74" x2="128" y2="84" stroke="${G}" stroke-width="4" stroke-linecap="round"/>
      <path d="M130 56 C138 56 140 52 146 50" stroke="${G}" stroke-width="2" stroke-dasharray="3 4" fill="none"/>
      <path d="M148 30 h40 a6 6 0 0 1 6 6 v30 a6 6 0 0 1 -6 6 h-26 l-10 9 v-9 h-4 a6 6 0 0 1 -6 -6 v-30 a6 6 0 0 1 6 -6z" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
      <g stroke="${G}" stroke-width="2.4" stroke-linecap="round"><line x1="152" y1="44" x2="184" y2="44"/><line x1="152" y1="54" x2="174" y2="54"/></g>
      <path d="M160 104 l6 6 l12 -13" stroke="${GD}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="140" y="92" width="50" height="28" rx="14" fill="none" stroke="${GS}" stroke-width="2"/>`),

    agent: () => svg("0 0 200 130", `
      <g fill="none" stroke="${G}" stroke-width="2.2"><path d="M46 65 C62 65 62 34 78 34"/><path d="M46 65 C62 65 62 96 78 96"/><path d="M110 34 C126 34 126 65 142 65"/><path d="M110 96 C126 96 126 65 142 65"/></g>
      <g fill="#fff" stroke="${INK}" stroke-width="1.6"><rect x="14" y="49" width="32" height="32" rx="8"/><rect x="78" y="18" width="32" height="32" rx="8"/><rect x="78" y="80" width="32" height="32" rx="8"/></g>
      <rect x="142" y="47" width="40" height="36" rx="9" fill="${G}"/>
      <path d="M152 66 l6 6 l13 -14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M22 59 h16 v12 h-16z M22 59 l8 7 l8 -7" fill="none" stroke="${G}" stroke-width="1.6"/>
      <circle cx="94" cy="34" r="7" fill="none" stroke="${G}" stroke-width="2"/><circle cx="94" cy="34" r="2.4" fill="${G}"/>
      <g stroke="${G}" stroke-width="2" stroke-linecap="round"><line x1="86" y1="91" x2="102" y2="91"/><line x1="86" y1="97" x2="98" y2="97"/><line x1="86" y1="103" x2="102" y2="103"/></g>
      <path d="M20 112 C60 124 140 124 180 108" fill="none" stroke="${GS}" stroke-width="2" stroke-dasharray="2 5"/>`),

    motion: () => {
      const p = { head:[46,22], neck:[46,38], hip:[44,76], eF:[60,56], hF:[66,70], eB:[34,57], hB:[30,72], kF:[56,98], aF:[52,120], tF:[64,122], kB:[38,99], aB:[28,118], tB:[24,110] };
      return svg("0 0 200 130", `
        <line x1="10" y1="124" x2="90" y2="124" stroke="${MUTE}" stroke-width="1.5"/>
        ${skeleton(p, { r: 2.8, w: 2.6 })}
        <rect x="50" y="104" width="12" height="7" rx="2" fill="${GD}" transform="rotate(-10 56 107)"/>
        <path d="M64 106 C80 100 92 86 104 80" stroke="${G}" stroke-width="1.6" stroke-dasharray="3 4" fill="none"/>
        <rect x="104" y="30" width="88" height="70" rx="8" fill="${PAPER}" stroke="${MUTE}" stroke-width="1.5"/>
        <line x1="112" y1="65" x2="186" y2="65" stroke="${MUTE}" stroke-width="1"/>
        <path d="M112 65 C120 40 128 40 136 65 S152 90 160 65 S176 40 186 60" fill="none" stroke="${G}" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M112 72 C122 60 130 60 138 72 S154 84 162 72 S178 60 186 70" fill="none" stroke="${INK}" stroke-width="1.4" opacity=".45"/>`);
    },

    runner: () => {
      const p = { head:[168,80], neck:[163,104], hip:[150,190], eF:[190,140], hF:[208,116], eB:[136,148], hB:[120,178], kF:[194,240], aF:[180,296], tF:[202,302], kB:[126,252], aB:[98,282], tB:[90,268] };
      return svg("0 0 320 360", `
        <path d="M10 330 C80 300 120 340 190 312 S290 300 314 270" fill="none" stroke="${GS}" stroke-width="2"/>
        <path d="M6 300 C70 270 130 318 200 288 S300 276 316 240" fill="none" stroke="${GS}" stroke-width="1.4"/>
        <rect x="70" y="16" width="180" height="328" rx="28" fill="#fff" stroke="${INK}" stroke-width="2"/>
        <rect x="82" y="40" width="156" height="280" rx="12" fill="${PAPER}"/>
        <rect x="140" y="26" width="40" height="5" rx="2.5" fill="${MUTE}"/>
        <line x1="88" y1="304" x2="232" y2="304" stroke="${MUTE}" stroke-width="1.5"/>
        <line x1="150" y1="190" x2="150" y2="96" stroke="${GD}" stroke-width="1.4" stroke-dasharray="4 4"/>
        <path d="M150 128 A62 62 0 0 1 158 129" fill="none" stroke="${GD}" stroke-width="2"/>
        <path d="M184 222 A20 20 0 0 0 186 258" fill="none" stroke="${GD}" stroke-width="2.4"/>
        ${skeleton(p, { r: 4.2, w: 3.4 })}
        <g transform="translate(250 64)">
          <rect width="62" height="74" rx="10" fill="#fff" stroke="${MUTE}" stroke-width="1.5"/>
          <rect x="10" y="14" width="42" height="6" rx="3" fill="${G}"/><rect x="10" y="30" width="30" height="6" rx="3" fill="${GS}"/>
          <rect x="10" y="46" width="36" height="6" rx="3" fill="${G}"/><rect x="10" y="60" width="22" height="6" rx="3" fill="${GS}"/></g>
        <g transform="translate(6 168)">
          <path d="M0 10 a10 10 0 0 1 10 -10 h52 a10 10 0 0 1 10 10 v24 a10 10 0 0 1 -10 10 h-30 l-10 9 v-9 h-12 a10 10 0 0 1 -10 -10z" fill="#fff" stroke="${INK}" stroke-width="1.5"/>
          <rect x="12" y="13" width="46" height="5" rx="2.5" fill="${G}"/><rect x="12" y="25" width="32" height="5" rx="2.5" fill="${MUTE}"/></g>`);
    },

    knee: () => svg("0 0 320 260", `
      <g stroke="#e9e3d8" stroke-width="38" stroke-linecap="round" fill="none"><path d="M104 22 L132 128 L114 218"/></g>
      <path d="M114 222 L170 230" stroke="#e9e3d8" stroke-width="20" stroke-linecap="round"/>
      <g stroke="${G}" stroke-width="3.4" stroke-linecap="round" fill="none"><path d="M104 22 L132 128 L114 218 L166 228"/></g>
      <g fill="#fff" stroke="${GD}" stroke-width="2.2"><circle cx="104" cy="22" r="6"/><circle cx="132" cy="128" r="7"/><circle cx="114" cy="218" r="6"/></g>
      <path d="M126 104 A26 26 0 0 0 124 152" fill="none" stroke="${GD}" stroke-width="2.4"/>
      <rect x="104" y="64" width="24" height="16" rx="4" fill="${GD}" transform="rotate(75 116 72)"/><circle cx="116" cy="72" r="2.6" fill="#fff"/>
      <rect x="111" y="166" width="24" height="16" rx="4" fill="${GD}" transform="rotate(-80 123 174)"/><circle cx="123" cy="174" r="2.6" fill="#fff"/>
      <g stroke="${G}" stroke-width="1.6" stroke-dasharray="3 4" fill="none"><path d="M128 72 C160 72 170 70 192 70"/><path d="M134 174 C160 174 170 176 192 176"/></g>
      <rect x="192" y="34" width="118" height="190" rx="12" fill="${PAPER}" stroke="${MUTE}" stroke-width="1.5"/>
      <line x1="202" y1="72" x2="300" y2="72" stroke="${MUTE}"/><line x1="202" y1="176" x2="300" y2="176" stroke="${MUTE}"/>
      <path d="M202 72 C214 44 224 44 236 72 S258 100 270 72 S290 50 300 66" fill="none" stroke="${G}" stroke-width="2.6"/>
      <path d="M202 176 C212 158 222 150 234 176 S256 204 268 176 S288 150 300 172" fill="none" stroke="${INK}" stroke-width="2.2" opacity=".55"/>
      <rect x="208" y="118" width="86" height="16" rx="8" fill="${GS}"/><rect x="208" y="118" width="58" height="16" rx="8" fill="${G}"/>`),

    arch: () => {
      const box = (x, y, w, t, fill = "#fff", color = INK) =>
        `<rect x="${x}" y="${y}" width="${w}" height="44" rx="10" fill="${fill}" stroke="${fill === "#fff" ? INK : fill}" stroke-width="1.6"/>
         <text x="${x + w / 2}" y="${y + 27}" text-anchor="middle" font-size="13" font-weight="700" fill="${color}">${t}</text>`;
      return svg("0 0 320 220", `
        <g fill="none" stroke="${G}" stroke-width="2.2"><path d="M86 110 H120"/><path d="M200 102 C220 102 214 58 232 58"/><path d="M200 118 C220 118 214 162 232 162"/></g>
        <g fill="${G}"><path d="M120 105 l8 5 l-8 5z"/><path d="M232 53 l8 5 l-8 5z"/><path d="M232 157 l8 5 l-8 5z"/></g>
        ${box(14, 88, 72, "App")}
        ${box(128, 88, 72, "FastAPI", G, "#fff")}
        ${box(240, 36, 72, "LLM API")}
        ${box(232, 140, 84, "PostgreSQL")}
        <g fill="none" stroke="${MUTE}" stroke-width="1.4" stroke-dasharray="3 4"><rect x="6" y="20" width="110" height="180" rx="16"/></g>
        <g stroke="${GS}" stroke-width="5" stroke-linecap="round"><line x1="22" y1="40" x2="70" y2="40"/><line x1="22" y1="54" x2="58" y2="54"/><line x1="22" y1="160" x2="74" y2="160"/><line x1="22" y1="174" x2="50" y2="174"/></g>`);
    },

    elder: () => {
      const p = (dx) => ({ head:[90+dx,48], neck:[86+dx,70], hip:[80+dx,140], eF:[100+dx,104], hF:[108+dx,128], eB:[74+dx,106], hB:[70+dx,134], kF:[96+dx,180], aF:[94+dx,220], tF:[110+dx,222], kB:[72+dx,182], aB:[64+dx,220], tB:[76+dx,224] });
      const gauge = (cx, cy, r, v) => {
        const a = Math.PI * (1 - v), x = cx + r * Math.cos(a), y = cy - r * Math.sin(a);
        return `<path d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${GS}" stroke-width="14" stroke-linecap="round"/>
                <path d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="${G}" stroke-width="14" stroke-linecap="round"/>
                <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="#fff" stroke="${GD}" stroke-width="2"/>`;
      };
      return svg("0 0 320 240", `
        <line x1="10" y1="226" x2="190" y2="226" stroke="${MUTE}" stroke-width="1.5"/>
        ${skeleton(p(-56), { op: .14 })}${skeleton(p(-28), { op: .3 })}${skeleton(p(20))}
        <g fill="${GD}"><circle cx="40" cy="234" r="2"/><circle cx="68" cy="234" r="2"/><circle cx="96" cy="234" r="2"/><circle cx="124" cy="234" r="2"/></g>
        ${gauge(256, 150, 46, 0.909)}
        <g stroke="${MUTE}" stroke-width="1.4"><line x1="204" y1="168" x2="308" y2="168"/></g>`);
    },
  };

  /* hero 背景的金色軌跡線 */
  function trailLines() {
    let paths = "";
    for (let i = 0; i < 16; i++) {
      const o = i * 9;
      paths += `<path d="M-20 ${430 + o} C 220 ${330 + o}, 380 ${120 + o * 0.6}, 640 ${140 + o * 0.4} S 980 ${30 + o * 0.3}, 1240 ${-20 + o * 0.5}" />`;
    }
    return `<svg class="trail" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke="${G}" stroke-width="1" opacity=".38">${paths}</g>
      <path d="M-20 470 C 220 370, 380 150, 640 165 S 980 50, 1240 0" fill="none" stroke="${G}" stroke-width="3" opacity=".55"/></svg>`;
  }

  const ICON = {
    github: '<path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/>',
    linkedin: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/>',
    instagram: '<path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1C3.7 15 3.6 14.7 3.6 12s0-3 .1-4.1C3.8 5.2 5.1 3.9 7.9 3.8 9 3.7 9.3 3.6 12 3.6zM12 2c-2.7 0-3.1 0-4.1.1C4.2 2.3 2.3 4.2 2.1 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.2 3.7 2.1 5.6 5.8 5.8 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c3.7-.2 5.6-2.1 5.8-5.8.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.2-3.7-2.1-5.6-5.8-5.8C15.1 2 14.7 2 12 2z"/>',
    mail: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.2V17h16V7.2l-8 5.6zM5.4 7 12 11.6 18.6 7z"/>',
  };
  const icon = (k) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">${ICON[k]}</svg>`;

  /* ---------- 版面 ---------- */
  function render(lang) {
    const c = CONTENT[lang];
    document.documentElement.lang = c.htmlLang;
    document.title = c.title;
    document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
    document.getElementById("nav").innerHTML = Object.entries(c.nav).map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`).join("");

    const [feat, ...rest] = c.projects.items;
    const social = [["github", LINKS.github, "GitHub"], ["linkedin", LINKS.linkedin, "LinkedIn"], ["instagram", LINKS.instagram, "Instagram"]];

    document.getElementById("app").innerHTML = `
    <section class="hero" id="top">
      ${trailLines()}
      <div class="wrap hero-in">
        <div class="hero-text">
          <p class="eyebrow">${esc(c.hero.eyebrow)}</p>
          <h1>${c.hero.title.map((l) => `<span>${esc(l)}</span>`).join("")}</h1>
          <ul class="hl">${c.hero.highlights.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join("")}</ul>
          <div class="ctas"><a class="btn solid" href="#projects">${esc(c.hero.ctaWork)}</a><a class="btn" href="#contact">${esc(c.hero.ctaContact)}</a></div>
        </div>
        <figure class="portrait"><img src="${LINKS.portrait}" alt="${esc(c.hero.photoAlt)}" width="720" height="864"></figure>
      </div>
      <ul class="wrap tags">${c.hero.tags.map((t) => `<li>#${esc(t)}</li>`).join("")}</ul>
    </section>

    <section class="work wrap" id="work">
      <h2 class="h2 rv">${esc(c.work.heading)}</h2>
      <div class="work-cols">${c.work.items.map((w, i) => `
        <article class="rv">
          <div class="art">${ART[w.art]()}</div>
          <span class="idx">0${i + 1}</span>
          <h3>${esc(w.title)}</h3>
          <p>${esc(w.text)}</p>
          <p class="tools">${esc(w.tools)}</p>
        </article>`).join("")}</div>
    </section>

    <section class="featured" id="projects">
      <div class="wrap">
        <h2 class="h2 rv">${esc(c.projects.heading)}</h2>
        <div class="feat rv">
          <div class="feat-art">${ART[feat.art]()}</div>
          <div class="feat-text">
            <p class="kicker">${esc(feat.kicker)}</p>
            <h3>${esc(feat.title)}</h3>
            <ul class="pts">${feat.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            <p class="stat"><b>${esc(feat.stat[0])}</b><span>${esc(feat.stat[1])}</span></p>
          </div>
        </div>
        <ol class="steps rv">${feat.steps.map((s, i) => `<li><span>${i + 1}</span>${esc(s)}</li>`).join("")}</ol>
      </div>
    </section>

    <section class="wrap more">${rest.map((p, i) => `
      <article class="row rv ${i % 2 ? "flip" : ""}">
        <div class="row-art">${ART[p.art]()}</div>
        <div class="row-text">
          <p class="kicker">${esc(p.kicker)}</p>
          <h3>${esc(p.title)}</h3>
          <ul class="pts">${p.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          <p class="stat"><b>${esc(p.stat[0])}</b><span>${esc(p.stat[1])}</span></p>
        </div>
      </article>`).join("")}
    </section>

    <section class="numbers"><div class="wrap nums">${c.numbers.map(([n, l]) => `<div class="rv"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div></section>

    <section class="wrap journey" id="journey">
      <h2 class="h2 rv">${esc(c.journey.heading)}</h2>
      <p class="sub rv">${esc(c.journey.sub)}</p>
      <ol class="route rv">${c.journey.stops.map((s, i, a) => `
        <li class="${i === a.length - 1 ? "here" : ""}">
          <span class="year">${esc(s.year)}</span>
          <i class="dot" aria-hidden="true"></i>
          <b>${esc(s.org)}</b>
          <em>${esc(s.role)}</em>
          <p>${esc(s.line)}</p>
        </li>`).join("")}</ol>
    </section>

    <section class="beyond" id="beyond">
      <div class="wrap beyond-in">
        <div class="beyond-head rv">
          <h2 class="h2">${esc(c.beyond.heading)}</h2>
          <p>${esc(c.beyond.lead)}</p>
        </div>
        <ul class="roles rv">${c.beyond.items.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join("")}</ul>
      </div>
      <div class="wrap honors rv"><span class="honors-label">${esc(c.beyond.honorsLabel)}</span>
        <ul>${c.beyond.honors.map((h) => `<li>${esc(h)}</li>`).join("")}</ul></div>
    </section>

    <section class="wrap tools-sec">
      <h2 class="h2 rv">${esc(c.tools.heading)}</h2>
      <div class="tool-cols rv">${c.tools.groups.map(([g, list]) => `<div><h3>${esc(g)}</h3><p>${list.map(esc).join(" <i>/</i> ")}</p></div>`).join("")}</div>
    </section>

    <section class="contact" id="contact">
      <div class="wrap">
        <h2 class="rv">${esc(c.contact.heading)}</h2>
        <p class="rv">${esc(c.contact.text)}</p>
        <a class="mail rv" href="mailto:${LINKS.email}">${icon("mail")}${esc(LINKS.email)}</a>
        <div class="social rv">${social.map(([k, url, name]) => `<a href="${url}" target="_blank" rel="noopener">${icon(k)}<span>${name}</span></a>`).join("")}</div>
        <div class="ctas rv"><a class="btn" href="${LINKS.resumeZh}" target="_blank" rel="noopener">${esc(c.contact.resumeZh)}</a><a class="btn" href="${LINKS.resumeEn}" target="_blank" rel="noopener">${esc(c.contact.resumeEn)}</a></div>
      </div>
      <footer>${esc(c.footer)}</footer>
    </section>`;

    reveal();
  }

  /* 捲動時淡入（使用者關閉動態效果時直接顯示） */
  function reveal() {
    const els = document.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => io.observe(e));
  }

  const params = new URLSearchParams(location.search);
  let lang = params.get("lang") || localStorage.getItem("lang") || "zh";
  if (!CONTENT[lang]) lang = "zh";
  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    localStorage.setItem("lang", lang);
    render(lang);
  }));
  render(lang);
})();
