import fs from 'node:fs';
import { CO, PROJECTS, PAST, STEPS, FAQ, NEWS } from './data.mjs';
import { parts } from './parts.mjs';

/* ---------- logo ---------- */
const raw = fs.readFileSync(new URL('./logo.svgf', import.meta.url), 'utf8')
  .replaceAll('fill="#16565A"', 'class="lg-d"').replaceAll('fill="#106667"', 'class="lg-e"').replaceAll('fill="#060606"', 'class="lg-w"')
  .replaceAll('fill="#B22124" fill-rule', 'class="lg-t" fill-rule').replaceAll('stroke="#22625D"', 'class="lg-h"').replace(/ id="[^"]*"/g, '');
const cut = raw.indexOf('<g class="lg-t"');
const ICON = raw.slice(0, cut), TEXT = raw.slice(cut);
const lockup = `<svg class="logo" viewBox="0 0 1162 376" role="img" aria-label="Bismillah Golden Homes Limited"><g transform="translate(-253 -49)">${ICON}</g><g transform="translate(345 -352)">${TEXT}</g></svg>`;
const iconOnly = `<svg class="logo-icon" viewBox="250 46 376 382" aria-hidden="true">${ICON}</svg>`;

/* ---------- icons ---------- */
const I = {
  go: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  tel: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.8a12 12 0 0 0 4.7 4.7L15 13l5 2v4a1.5 1.5 0 0 1-1.6 1.5C10.600 20 4 13.400 3.500 5.600A1.500 1.500 0 0 1 5 4Z"/></svg>',
  wa: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.200-4A8.200 8.200 0 1 1 8.200 19L4 20Z"/><path d="M9 8.500c-.6 2.800 3.600 7 6.500 6.500l.6-1.700-2-1.100-.9.800a5 5 0 0 1-2.200-2.200l.8-.9-1.100-2L9 8.500Z"/></svg>',
  cal: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 10.500h16M8 3.500V8M16 3.500V8"/></svg>',
  pin: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/></svg>',
  mail: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.500 6h17v12h-17zM4 6.500l8 6.500 8-6.500"/></svg>'
};

/* ---------- pages ---------- */
export function pages(lang) {
  const L = p => p[lang], T = (en, bn) => lang ? bn : en;
  const num = v => lang ? String(v).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]) : String(v);
  const sft = v => num(v.toLocaleString('en-IN')) + T(' sft', ' বর্গফুট');
  const tel = p => `<a href="tel:+88${p.replace(/\D/g, '')}">${p}</a>`;
  const list = [];
  const NAV = [['projects.html', T('Projects', 'প্রকল্প')], ['land-share.html', T('Land shares', 'জমির শেয়ার')], ['development.html', T('Development', 'ডেভেলপমেন্ট')], ['housing.html', T('Housing', 'হাউজিং')], ['import.html', T('Import', 'আমদানি')], ['about.html', T('About', 'আমাদের কথা')], ['calculator.html', T('Calculator', 'ক্যালকুলেটর')], ['guides.html', T('Guides', 'গাইড')], ['contact.html', T('Contact', 'যোগাযোগ')]];

  function page(file, title, desc, body, o = {}) {
    const deep = file.split('/').length - 1, h = '../'.repeat(deep), a = '../'.repeat(deep + lang), other = lang ? a + file : h + 'bn/' + file;
    const href = p => h + p;
    const html = `<!doctype html>
<html lang="${lang ? 'bn' : 'en'}" class="${o.dark ? 'top-dark' : ''}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="description" content="${desc}">
<meta name="theme-color" content="${o.dark ? '#031a1c' : '#f3f6f4'}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${a}assets/shots/og.webp"><meta property="og:type" content="website">
<link rel="alternate" hreflang="${lang ? 'en' : 'bn'}" href="${other}">
<link rel="icon" href="${a}assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="${a}assets/fonts/anek-${lang ? 'bangla' : 'latin'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${a}assets/css/site.css">
<script>document.documentElement.classList.add('js')</script>
${o.ld ? `<script type="application/ld+json">${JSON.stringify(o.ld)}</script>` : ''}
</head>
<body data-a="${a}" data-lang="${lang}" data-page="${file.replace('.html', '')}">
<a class="skip" href="#main">${T('Skip to content', 'মূল লেখায় যান')}</a>
${o.loader ? `<div class="loader" id="loader" aria-hidden="true"><picture class="ld-g"><source media="(max-aspect-ratio:9/10)" srcset="${a}assets/film/intro-p-a.webp"><img src="${a}assets/film/intro-l-a.webp" alt="" fetchpriority="high"></picture>
<div class="ld-c"><i class="ld-v"></i><i class="ld-v r"></i><i class="ld-b"></i>${iconOnly.replace('logo-icon', 'ld-l').replace(/<(path|rect) /g, '<$1 pathLength="1" ')}<span class="ld-f"><span>${iconOnly}</span></span></div>
<div class="ld-n"><svg viewBox="58 455 758 192"><g class="ld-t">${TEXT}</g></svg></div><b class="ld-p"><span id="ldp">${num(0)}</span>%</b></div>` : ''}
<header class="hd" id="hd"><a class="hd-logo" href="${href('index.html')}" aria-label="${T('Home', 'হোম')}">${lockup}</a>
<nav class="hd-nav" aria-label="${T('Main', 'প্রধান')}">${NAV.map(([u, t]) => `<a href="${href(u)}"${file === u || (u === 'projects.html' && file.startsWith('projects/')) || (u === 'guides.html' && file.startsWith('guides/')) ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
<div class="hd-r"><a class="lang" href="${other}" lang="${lang ? 'en' : 'bn'}">${lang ? 'English' : 'বাংলা'}</a><a class="btn sm" href="${href('contact.html')}#visit">${T('Book a visit', 'ভিজিট বুক করুন')}</a><button class="burger" id="burger" aria-expanded="false" aria-controls="menu" aria-label="${T('Menu', 'মেনু')}"><i></i><i></i></button></div></header>
<div class="menu" id="menu" inert><nav>${NAV.map(([u, t]) => `<a href="${href(u)}">${t}</a>`).join('')}</nav><div class="menu-f"><a href="tel:+88${CO.phones[0].replace('-', '')}">${CO.phones[0]}</a><a href="mailto:${CO.email}">${CO.email}</a><a href="${other}">${lang ? 'English' : 'বাংলা'}</a></div></div>
<main id="main">${body({ a, href })}</main>
<footer class="ft${file === 'index.html' ? ' has-mm' : ''}"><div class="wrap ft-g"><div class="ft-b">${lockup}<p>${T('Land shares and flats in Uttara, Abdullahpur and Tongi.', 'উত্তরা, আব্দুল্লাহপুর ও টঙ্গীতে জমির শেয়ার ও ফ্ল্যাট।')}</p></div>
<div><h3>${T('Pages', 'পাতা')}</h3>${NAV.map(([u, t]) => `<a href="${href(u)}">${t}</a>`).join('')}<a href="${href('career.html')}">${T('Careers', 'ক্যারিয়ার')}</a></div>
<div><h3>${T('For clients', 'গ্রাহকদের জন্য')}</h3><a href="${href('calculator.html')}">${T('Instalment calculator', 'কিস্তি ক্যালকুলেটর')}</a><a href="${href('land-share.html')}#steps">${T('How buying works', 'কেনার ধাপ')}</a><a href="${a}office.html">${T('Office login', 'অফিস লগইন')}</a></div>
<div><h3>${T('Talk to us', 'কথা বলুন')}</h3>${CO.phones.map(tel).join('')}<a href="mailto:${CO.email}" class="brk">${CO.email}</a></div>${file === 'index.html' ? mini(a, href) : ''}</div>
<div class="wrap ft-l"><span>© 2026 ${L(CO.name)}</span><span>${T('Building pictures are 3D artist impressions based on the project artwork. The finished building may differ.', 'ভবনের ছবিগুলো প্রকল্পের নকশাচিত্র অনুসারে তৈরি থ্রিডি কল্পচিত্র। বাস্তব ভবনে পার্থক্য থাকতে পারে।')}</span></div></footer>
<div class="dock" id="dock"><a href="tel:+88${CO.phones[0].replace('-', '')}">${I.tel}<span>${T('Call', 'কল')}</span></a><a href="https://wa.me/${CO.wa}" target="_blank" rel="noopener">${I.wa}<span>WhatsApp</span></a><a href="${href('contact.html')}#visit" class="m">${I.cal}<span>${T('Visit', 'ভিজিট')}</span></a></div>
<script src="${a}assets/js/app.js" defer></script>${o.js ? `<script src="${a}assets/js/${o.js}.js" defer></script>` : ''}
</body></html>`;
    list.push({ file, html });
  }

  /* shared pieces */
  const btn = (u, t, c = '') => `<a class="btn ${c}" href="${u}">${t}${I.go}</a>`;
  const img = (a, p, alt, sz = '(max-width:760px) 94vw, 34vw', o = '') => `<img src="${a}assets/${p}.webp" srcset="${a}assets/${p}-s.webp 720w, ${a}assets/${p}.webp ${/^proj\/[a-z]+$/.test(p) ? 1200 : 1600}w" sizes="${sz}" alt="${alt}" loading="lazy" decoding="async" ${o}>`;
  const form = (id, proj = '') => `<form class="frm" id="${id}" data-lead novalidate>
<div class="f2"><label>${T('Your name', 'আপনার নাম')}<input name="name" id="${id}-n" autocomplete="name" required></label><label>${T('Mobile number', 'মোবাইল নম্বর')}<input name="phone" id="${id}-p" type="tel" inputmode="tel" autocomplete="tel" placeholder="01XXX-XXXXXX" required></label></div>
<div class="f2"><label>${T('Project', 'প্রকল্প')}<select name="project" id="${id}-j"><option value="">${T('Not sure yet', 'এখনো ঠিক করিনি')}</option>${PROJECTS.map(p => `<option value="${p.n[0]}"${p.id === proj ? ' selected' : ''}>${L(p.n)}</option>`).join('')}</select></label><label>${T('I want to', 'আমি চাই')}<select name="want" id="${id}-w"><option value="Land share">${T('Buy a land share', 'জমির শেয়ার কিনতে')}</option><option value="Flat"${proj === 'momela-tower' ? ' selected' : ''}>${T('Buy a flat', 'ফ্ল্যাট কিনতে')}</option><option value="Develop my land">${T('Develop my land', 'আমার জমিতে ভবন করতে')}</option></select></label></div>
<div class="f2"><label>${T('Visit date', 'ভিজিটের তারিখ')}<input name="date" id="${id}-d" type="date"></label><label>${T('Time', 'সময়')}<select name="time" id="${id}-t"><option value="Morning">${T('Morning', 'সকাল')}</option><option value="Afternoon">${T('Afternoon', 'বিকেল')}</option><option value="Evening">${T('Evening', 'সন্ধ্যা')}</option></select></label></div>
<label>${T('Message (optional)', 'বার্তা (ঐচ্ছিক)')}<textarea name="msg" id="${id}-m" rows="3"></textarea></label>
<button class="btn" type="submit">${T('Request a visit', 'ভিজিটের অনুরোধ পাঠান')}${I.go}</button><p class="err" role="alert" hidden></p></form>
<div class="done" data-done hidden tabindex="-1"><h3>${T('Request ready', 'অনুরোধ তৈরি')}</h3><p>${T('This demo has saved it in the office screen on this device. Send it to the sales team with one tap:', 'এই ডেমো অনুরোধটি এই ডিভাইসের অফিস স্ক্রিনে রেখেছে। এক ক্লিকে সেলস টিমকে পাঠান:')}</p><div class="row"><a class="btn" data-wa target="_blank" rel="noopener">WhatsApp ${I.wa}</a><a class="btn line" data-mail>${T('Email', 'ইমেইল')} ${I.mail}</a></div></div>`;
  const visit = (id, h, p, proj) => `<section class="visit on-dark" id="visit"><div class="wrap visit-g"><div><h2 class="h2" data-split>${h}</h2><p class="lead">${p}</p><ul class="off">${CO.offices.map(o => `<li>${I.pin}<div><b>${L(o.t)}</b><span>${L(o.a)}</span></div></li>`).join('')}</ul></div><div class="card">${form(id, proj)}</div></div></section>`;
  const { vid, mini, map, pic, duo, reel, site, towers, housing, imports, cards, calc } = parts({ lang, L, T, num, sft, I, btn, img, iconOnly });
  const hour = a => `<section class="hour" id="hour"><div class="hour-pics">${['dawn', 'day', 'dusk', 'night'].map((k, i) => `<picture><source media="(max-aspect-ratio:9/10)" srcset="${a}assets/time/${k}-p.webp"><img src="${a}assets/time/${k}-l.webp" alt="${i ? '' : T('Concept tower shown from dawn to night', 'ভোর থেকে রাত পর্যন্ত টাওয়ারের ধারণাচিত্র')}" loading="lazy" decoding="async" style="opacity:${i === 2 ? 1 : 0}"></picture>`).join('')}</div>
<div class="wrap hour-t on-dark"><h2 class="h2" data-split>${T('See it at any hour', 'যেকোনো সময়ে দেখুন')}</h2><div class="hour-c"><label for="hr">${T('Time of day', 'দিনের সময়')} <output id="hro">${T('6:20 pm', 'সন্ধ্যা ৬:২০')}</output></label><input type="range" id="hr" min="0" max="300" value="200" step="1"></div></div></section>`;

  /* ---------- HOME ---------- */
  page('index.html', T('Bismillah Golden Homes: land shares and flats in Uttara and Tongi', 'বিসমিল্লাহ গোল্ডেন হোমস: উত্তরা ও টঙ্গীতে জমির শেয়ার ও ফ্ল্যাট'), T('Buy a registered land share or a ready flat in Uttara, Abdullahpur and Tongi. More than 40 projects built. Book a site visit.', 'উত্তরা, আব্দুল্লাহপুর ও টঙ্গীতে রেজিস্ট্রিকৃত জমির শেয়ার বা ফ্ল্যাট কিনুন। ৪০টির বেশি প্রকল্প সম্পন্ন। সাইট ভিজিট বুক করুন।'), ({ a, href }) => `
<section class="hero on-dark" id="hero"><div class="stage"><canvas id="heroC" role="img" aria-label="${T('3D concept: a plot outline becomes a wireframe, then a finished tower at dusk', 'থ্রিডি ধারণা: প্লটের সীমানা থেকে ওয়্যারফ্রেম, তারপর সন্ধ্যার আলোয় সম্পূর্ণ টাওয়ার')}"></canvas>${vid('intro-l', 'intro-p')}
<picture class="hero-still"><source media="(max-aspect-ratio:9/10)" srcset="${a}assets/hero/p/080.webp"><img src="${a}assets/hero/l/110.webp" alt=""></picture><div class="shade"></div>
<div class="wrap hero-t"><h1><span class="beat" data-b="0">${T('First,<br>the land.', 'প্রথমে<br>জমি।')}</span> <span class="beat" data-b="1">${T('Then,<br>the building.', 'তারপর<br>ভবন।')}</span> <span class="beat" data-b="2">${T('Then,<br>your address.', 'তারপর<br>আপনার ঠিকানা।')}</span></h1>
<div class="hero-b"><p>${T('Buy a share of the plot, or buy the finished flat. In Uttara, Abdullahpur and Tongi.', 'প্লটের শেয়ার কিনুন, অথবা তৈরি ফ্ল্যাট। উত্তরা, আব্দুল্লাহপুর ও টঙ্গীতে।')}</p><div class="row">${btn(href('projects.html'), T('See projects', 'প্রকল্প দেখুন'))}<a class="btn line" href="${href('land-share.html')}">${T('About land shares', 'জমির শেয়ার কী')}</a></div></div></div>
<ol class="rail" id="rail"><li class="on">${T('Land', 'জমি')}</li><li>${T('Structure', 'কাঠামো')}</li><li>${T('Home', 'বাড়ি')}</li></ol></div></section>

<section class="say"><div class="wrap"><p class="big" data-words>${T('Families in Dhaka often want the same plot and cannot buy it alone. We bring them together, register each share, and build the tower that turns every share into a home.', 'ঢাকায় অনেক পরিবার একই প্লট চায়, কিন্তু একা কিনতে পারে না। আমরা তাদের এক করি, প্রতিটি শেয়ার রেজিস্ট্রি করি, আর সেই জমিতে ভবন তুলে প্রতিটি শেয়ারকে বাড়িতে পরিণত করি।')}</p>
<dl class="nums"><div><dt>${T('projects built', 'প্রকল্প সম্পন্ন')}</dt><dd><span data-count="40">${num(40)}</span>+</dd></div><div><dt>${T('projects open now', 'প্রকল্পে বিক্রি চলছে')}</dt><dd><span data-count="4">${num(4)}</span></dd></div><div><dt>${T('offices: Uttara and Tongi', 'অফিস: উত্তরা ও টঙ্গী')}</dt><dd><span data-count="2">${num(2)}</span></dd></div></dl></div></section>

${duo(a, href)}

${reel(a, href)}

<section class="room" id="flat"><div class="room-in"><div class="room-c"><img class="still" src="${a}assets/film/flat-z.webp" alt="" loading="lazy" decoding="async">${vid('flat', '', T('A furnished 3 bedroom flat assembling from its floor plan', 'ফ্লোর প্ল্যান থেকে সাজানো ৩ বেডরুমের ফ্ল্যাট তৈরি হচ্ছে'))}</div><div class="wrap room-t"><h2 class="h2">${T('Inside, floor plan to furniture', 'ভেতরে, নকশা থেকে সাজানো ঘর')}</h2><ul id="rooms">${PROJECTS[0].f.map(([n, t]) => `<li><b>${num(n)}</b>${L(t)}</li>`).join('')}</ul><p class="note">${T('Illustrative layout. Each project has its own drawings, so ask us for the plan of your flat.', 'নমুনা বিন্যাস। প্রতিটি প্রকল্পের নকশা আলাদা, আপনার ফ্ল্যাটের প্ল্যান চেয়ে নিন।')}</p></div></div></section>

${hour(a)}

${site(a)}
${towers(a)}

${calc()}
${visit('home', T('Come and stand on the land', 'আসুন, জমিতে দাঁড়িয়ে দেখুন'), T('Pick a project and a day. We will call to confirm and meet you at the site or at either office.', 'প্রকল্প ও দিন বেছে নিন। আমরা ফোনে নিশ্চিত করব, সাইটে বা অফিসে দেখা হবে।'))}`, { dark: 1, loader: 1, ld: { '@context': 'https://schema.org', '@type': 'RealEstateAgent', name: 'Bismillah Golden Homes Ltd.', email: CO.email, telephone: CO.phones.map(p => '+88' + p.replace('-', '')), address: CO.offices.map(o => ({ '@type': 'PostalAddress', streetAddress: o.a[0], addressCountry: 'BD' })), areaServed: ['Uttara', 'Abdullahpur', 'Tongi'] } });

  /* ---------- PROJECTS ---------- */
  page('projects.html', T('Projects: Bismillah Golden Homes', 'প্রকল্প: বিসমিল্লাহ গোল্ডেন হোমস'), T('Open, ongoing and handed-over projects in Uttara, Abdullahpur, Tongi and Mirpur.', 'উত্তরা, আব্দুল্লাহপুর, টঙ্গী ও মিরপুরে চলমান ও হস্তান্তরিত প্রকল্প।'), ({ a, href }) => `
<section class="ph1"><div class="wrap"><h1 class="h1" data-split>${T('Find your floor', 'আপনার তলাটি খুঁজে নিন')}</h1>
<div class="filt" id="filt" role="group" aria-label="${T('Filter projects', 'প্রকল্প বাছাই')}">${[['all', T('All', 'সব')], ['share', T('Land shares', 'জমির শেয়ার')], ['flat', T('Flats', 'ফ্ল্যাট')], ['ongoing', T('Under construction', 'নির্মাণাধীন')], ['done', T('Handed over', 'হস্তান্তরিত')]].map(([k, t], i) => `<button data-f="${k}" aria-pressed="${!i}">${t}</button>`).join('')}<label class="rng" for="sz">${T('Up to', 'সর্বোচ্চ')} <output id="szo">${sft(1700)}</output><input id="sz" type="range" min="1200" max="1700" step="10" value="1700"></label></div></div></section>
<section class="wrap grid" id="grid">${PROJECTS.map(p => `<a class="pr" data-k="${p.type} open" data-s="${p.sft}" href="${href(`projects/${p.id}.html`)}"><figure>${img(a, 'proj/' + p.k, L(p.n), '(max-width:760px) 94vw, 46vw')}</figure><div><span class="tag ${p.type}">${L(p.tag)}</span><h2>${L(p.n)}</h2><p>${L(p.loc)}</p><ul><li><b>${sft(p.sft)}</b></li><li>${num(3)} ${T('bed', 'বেড')}</li><li>${num(3)} ${T('toilet', 'টয়লেট')}</li><li>${num(2)} ${T('balcony', 'বারান্দা')}</li></ul></div></a>`).join('')}
${PAST.map(p => `<div class="pr sm" data-k="${p.s}"><figure>${img(a, 'proj/' + p.img, L(p.n), '(max-width:760px) 46vw, 18vw')}</figure><div><span class="tag ${p.s}">${p.s === 'done' ? T('Handed over', 'হস্তান্তরিত') : T('Under construction', 'নির্মাণাধীন')}</span><h2>${L(p.n)}</h2><p>${L(p.loc)}</p></div></div>`).join('')}<p class="none" id="none" hidden>${T('Nothing matches. Try a larger size or another filter.', 'কিছু মেলেনি। মাপ বাড়ান বা অন্য ফিল্টার দিন।')}</p></section>
<section class="wrap past-note"><p>${T('These are some of more than 40 projects. Ask the office for the full list and for addresses you can visit.', 'এগুলো ৪০টির বেশি প্রকল্পের কয়েকটি। পুরো তালিকা ও ঘুরে দেখার ঠিকানার জন্য অফিসে যোগাযোগ করুন।')}</p></section>
${visit('prj', T('Want to see one in person?', 'সামনাসামনি দেখতে চান?'), T('Ask us to show you the site and a finished building.', 'সাইট ও একটি সম্পন্ন ভবন দেখতে চাইলে আমাদের বলুন।'))}`);

  /* ---------- PROJECT PAGES ---------- */
  for (const [pi, p] of PROJECTS.entries()) page(`projects/${p.id}.html`, `${L(p.n)}: ${sft(p.sft)}, ${L(p.loc)}`.slice(0, 110), L(p.d), ({ a, href }) => {
    const nx = PROJECTS[(pi + 1) % PROJECTS.length];
    return `
<section class="pj on-dark"><div class="wrap pj-g"><div class="pj-t"><span class="tag ${p.type}">${L(p.tag)}</span><h1 class="h1" data-split>${L(p.n)}</h1><p class="lead">${I.pin}${L(p.loc)}</p><dl><div><dt>${T('Flat size (approx.)', 'ফ্ল্যাট সাইজ (কমবেশি)')}</dt><dd>${sft(p.sft)}</dd></div><div><dt>${T('Price', 'মূল্য')}</dt><dd>${T('On request', 'জানতে যোগাযোগ করুন')}</dd></div></dl><div class="row">${btn('#visit', T('Book a site visit', 'সাইট ভিজিট বুক করুন'))}<a class="btn line" href="tel:+88${CO.phones[0].replace('-', '')}">${CO.phones[0]}</a></div></div><figure class="pj-i">${`<img src="${a}assets/proj/${p.k}.webp" alt="${L(p.n)}" width="1200" height="1500" fetchpriority="high">`}</figure></div></section>
<section class="wrap pj-d"><p class="big" data-words>${L(p.d)}</p><ul class="spec">${p.f.map(([n, t]) => `<li><b>${num(n)}</b><span>${L(t)}</span></li>`).join('')}</ul></section>
<section class="pick" id="pick" data-id="${p.id}" data-floors="${p.floors}" data-sft="${p.sft}"><div class="wrap pick-g"><div><h2 class="h2" data-split>${T('Choose a floor', 'তলা বেছে নিন')}</h2><p class="lead">${T('Tap a window to see that flat and ask about it.', 'জানালায় ট্যাপ করে ফ্ল্যাটটি দেখুন ও জেনে নিন।')}</p><ul class="key"><li class="a">${T('Available', 'খালি')}</li><li class="b">${T('Booked', 'বুকড')}</li><li class="s">${T('Sold', 'বিক্রিত')}</li></ul><div class="unit" id="unit" aria-live="polite"></div><p class="note">${T('Sample availability for this demo. The office updates it from the management screen.', 'ডেমোর জন্য নমুনা তথ্য। অফিস ম্যানেজমেন্ট স্ক্রিন থেকে এটি হালনাগাদ করে।')}</p></div><div class="elev" id="elev"></div></div></section>
<section class="dtl">${[1, 2, 3].map(i => `<figure>${img(a, `proj/${p.k}-d${i}`, L(p.n) + ', ' + L(p.v[i - 1]))}<figcaption>${L(p.v[i - 1])}</figcaption></figure>`).join('')}</section>
<section class="wrap feat"><h2 class="h2" data-split>${T('On the site', 'যা থাকছে')}</h2><ul>${p.x.map(x => `<li>${L(x)}</li>`).join('')}</ul></section>
<section class="spin on-dark" id="spin"><div class="wrap spin-g"><div><h2 class="h2" data-split>${T('Walk around it', 'চারপাশ ঘুরে দেখুন')}</h2><p class="lead">${T(`Drag to turn ${p.n[0]}. The 3D model follows the project artwork.`, `টেনে ${p.n[1]} ঘোরান। থ্রিডি মডেলটি মূল নকশার ছবি অনুসারে তৈরি।`)}</p></div><canvas id="spinC" data-k="${p.k}" width="900" height="900" tabindex="0" role="img" aria-label="${T('Rotating 3D model. Use left and right arrow keys.', 'ঘূর্ণায়মান থ্রিডি মডেল। বাম ও ডান তীর চিহ্ন ব্যবহার করুন।')}"></canvas></div></section>
${calc({ sft0: p.sft, pid: p.id })}
${visit('pj', T(`Ask about ${p.n[0]}`, `${p.n[1]} সম্পর্কে জানুন`), T('Tell us when you can come. We will call you back to confirm.', 'কখন আসতে পারবেন জানান। আমরা ফোন করে নিশ্চিত করব।'), p.id)}
<a class="next on-dark" href="${href(`projects/${nx.id}.html`)}"><img src="${a}assets/proj/${nx.k}-d1.webp" alt="" loading="lazy"><span class="wrap"><small>${T('Next project', 'পরের প্রকল্প')}</small><b>${L(nx.n)}</b></span></a>`;
  }, { dark: 1 });

  /* ---------- LAND SHARE ---------- */
  page('land-share.html', T('Land shares: how to own part of the plot', 'জমির শেয়ার: প্লটের অংশীদার হোন'), T('What a land share is, the six steps from visit to keys, an instalment calculator and the papers to check.', 'জমির শেয়ার কী, ভিজিট থেকে চাবি পর্যন্ত ছয় ধাপ, কিস্তি ক্যালকুলেটর ও যাচাইয়ের কাগজপত্র।'), ({ a, href }) => `
<section class="cover lsc on-dark">${pic(a, 'shots/land-l', 'shots/land-p', T('An irregular plot divided into shares, seen from above', 'উপর থেকে শেয়ারে ভাগ করা অসমান প্লট'), 'fetchpriority="high"')}<div class="wrap"><h1 class="h1" data-split>${T('One plot.<br>Many owners.<br>A home each.', 'এক প্লট।<br>অনেক মালিক।<br>সবার একটি বাড়ি।')}</h1><p class="lead">${T('You buy a registered share of the land with other families. The tower is built on it. Your share becomes your flat.', 'অন্য পরিবারের সাথে জমির রেজিস্ট্রিকৃত শেয়ার কিনুন। সেই জমিতে টাওয়ার উঠবে। আপনার শেয়ার হবে আপনার ফ্ল্যাট।')}</p>${btn('#planner', T('Work out my instalments', 'কিস্তির হিসাব করুন'))}</div></section>
<section class="steps" id="steps"><div class="wrap"><h2 class="h2" data-split>${T('From first visit to your keys', 'প্রথম ভিজিট থেকে আপনার চাবি')}</h2><ol>${STEPS.map(([t, d], i) => `<li><div class="st-n">${num(i + 1)}</div><div><h3>${L(t)}</h3><p>${L(d)}</p></div></li>`).join('')}</ol></div></section>
${calc({ pid: 'rose-tower', sft0: 1279 })}
<section class="wrap open"><h2 class="h2" data-split>${T('Shares open now', 'এখন যে শেয়ার আছে')}</h2><div class="open-g">${PROJECTS.filter(p => p.type === 'share').map(p => `<a href="${href(`projects/${p.id}.html`)}"><figure>${img(a, `proj/${p.k}-d1`, L(p.n))}</figure><h3>${L(p.n)}</h3><p>${L(p.loc)}</p><b>${sft(p.sft)}</b></a>`).join('')}</div></section>
<section class="faq"><div class="wrap faq-g"><h2 class="h2" data-split>${T('Questions people ask us', 'যা সবাই জানতে চান')}</h2><div>${FAQ.map(([q, r], i) => `<details${i ? '' : ' open'}><summary>${L(q)}</summary><p>${L(r)}</p></details>`).join('')}</div></div></section>
${visit('ls', T('See the land first', 'আগে জমি দেখুন'), T('Bring your family and your questions.', 'পরিবার ও প্রশ্ন, দুটোই সাথে আনুন।'))}`, { dark: 1 });

  /* ---------- DEVELOPMENT ---------- */
  page('development.html', T('Property development: we build on your land', 'প্রপার্টি ডেভেলপমেন্ট: আপনার জমিতে আমরা গড়ি'), T('For landowners in Dhaka and Gazipur: design, approval, construction and handover by one team.', 'ঢাকা ও গাজীপুরের জমির মালিকদের জন্য: নকশা, অনুমোদন, নির্মাণ ও হস্তান্তর এক টিমে।'), ({ a, href }) => `
<section class="cover on-dark"><img src="${a}assets/shots/site-aerial.webp" alt="${T('A tower under construction, seen from above', 'উপর থেকে নির্মাণাধীন একটি টাওয়ার')}" fetchpriority="high"><div class="wrap"><h1 class="h1" data-split>${T('You own the land.<br>We raise the tower.', 'জমি আপনার।<br>ভবন গড়ব আমরা।')}</h1>${btn('#visit', T('Talk about my land', 'আমার জমি নিয়ে কথা বলি'))}</div></section>
<section class="morph" id="morph"><div class="morph-in"><div class="wrap morph-g"><div class="cmp" id="cmp" style="--x:50%"><img src="${a}assets/shots/cmp-b.webp" alt="${T('Finished tower', 'সম্পন্ন টাওয়ার')}" loading="lazy"><div class="cmp-a"><img src="${a}assets/shots/cmp-a.webp" alt="${T('Wireframe of the same tower', 'একই টাওয়ারের ওয়্যারফ্রেম')}" loading="lazy"></div><input type="range" min="0" max="100" value="50" aria-label="${T('Compare drawing and building', 'নকশা ও ভবন তুলনা')}"></div><div><h2 class="h2" data-split>${T('From drawing to building', 'নকশা থেকে ভবন')}</h2><p class="lead">${T('Drag across the picture. You see the whole design in 3D and agree on it before work starts on your land.', 'ছবির উপর টেনে দেখুন। আপনার জমিতে কাজ শুরুর আগে পুরো নকশা থ্রিডিতে দেখে চূড়ান্ত করবেন।')}</p></div></div></div></section>
<section class="work"><div class="wrap"><h2 class="h2" data-split>${T('What one team handles', 'এক টিম যা যা করে')}</h2><div class="work-g">${[['wire', T('Design', 'নকশা'), T('Soil test, architecture and structural drawings that fit your plot and road width.', 'মাটি পরীক্ষা, আর্কিটেকচার ও স্ট্রাকচার ডিজাইন, আপনার প্লট ও রাস্তার মাপে।')], ['land-low', T('Approval', 'অনুমোদন'), T('Plan submission and the paperwork that goes with it.', 'নকশা জমা ও সংশ্লিষ্ট কাগজপত্রের কাজ।')], ['site-scaffold', T('Construction', 'নির্মাণ'), T('Site management, materials and progress photos for each floor.', 'সাইট ব্যবস্থাপনা, মালামাল ও প্রতি তলার অগ্রগতির ছবি।')], ['site-done', T('Handover', 'হস্তান্তর'), T('Final checks, utilities and the keys for every owner.', 'চূড়ান্ত পরীক্ষা, ইউটিলিটি সংযোগ ও প্রত্যেক মালিকের চাবি।')]].map(([s, t, d]) => `<article><figure>${img(a, 'shots/' + s, '')}</figure><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></div></section>
<section class="strip">${['site-deck', 'site-brick', 'site-yard'].map((s, i) => `<figure>${img(a, 'shots/' + s, [T('The roof slab, ready for the next columns', 'ছাদের ঢালাই, পরের কলামের অপেক্ষায়'), T('Brickwork behind bamboo scaffolding', 'বাঁশের ভারার আড়ালে গাঁথুনি'), T('The site yard and street front', 'সাইটের আঙিনা ও রাস্তার দিক')][i])}</figure>`).join('')}</section>
${visit('dev', T('Tell us about your plot', 'আপনার প্লট সম্পর্কে বলুন'), T('Location, size and road width are enough to start. We will visit and come back with a proposal.', 'ঠিকানা, মাপ ও রাস্তার প্রস্থ জানালেই শুরু করা যায়। আমরা দেখে একটি প্রস্তাব দেব।'))}`, { dark: 1 });

  /* ---------- ABOUT ---------- */
  page('about.html', T('About Bismillah Golden Homes', 'বিসমিল্লাহ গোল্ডেন হোমস সম্পর্কে'), T('A Dhaka developer with more than 40 projects and offices in Uttara and Tongi.', '৪০টির বেশি প্রকল্প এবং উত্তরা ও টঙ্গীতে অফিসসহ ঢাকার একটি ডেভেলপার।'), ({ a, href }) => `
<section class="ab"><div class="wrap ab-g"><h1 class="h1" data-split>${T('We build where we live and work', 'যেখানে আমাদের বাস, সেখানেই আমাদের কাজ')}</h1><p class="lead">${T('Bismillah Golden Homes is a property developer with offices in Uttara and Tongi. We have completed more than 40 projects across Uttara, Tongi, Gazipur and Mirpur.', 'বিসমিল্লাহ গোল্ডেন হোমস উত্তরা ও টঙ্গীর একটি প্রপার্টি ডেভেলপার। উত্তরা, টঙ্গী, গাজীপুর ও মিরপুরে আমরা ৪০টির বেশি প্রকল্প সম্পন্ন করেছি।')}</p></div><figure class="ab-i">${img(a, 'shots/street', T('Apon Tower from the street at dusk', 'সন্ধ্যায় রাস্তা থেকে আপন টাওয়ার'))}</figure></section>
<section class="md on-dark" id="md"><div class="wrap md-g"><div class="md-k">${iconOnly}</div><div><h2 class="h2" data-split>${T('From the Managing Director’s office', 'ব্যবস্থাপনা পরিচালকের দপ্তর থেকে')}</h2><p class="big2">${T('A home is the largest thing most families will ever buy. Our job is to make every step of it visible: the land, the papers, the payments and the building itself. If something is not clear, come to the office and ask. The door is open.', 'বেশিরভাগ পরিবারের জীবনের সবচেয়ে বড় কেনাকাটা একটি বাড়ি। আমাদের কাজ প্রতিটি ধাপ স্পষ্ট রাখা: জমি, কাগজপত্র, টাকা এবং ভবন। কিছু পরিষ্কার না হলে অফিসে এসে জিজ্ঞেস করুন। দরজা খোলা।')}</p><p><b>${T('Md. Omar Faruk Sarkar', 'মোঃ ওমর ফারুক সরকার')}</b><br>${T('Managing Director', 'ব্যবস্থাপনা পরিচালক')}</p><p class="note">${T('Draft text for the demo, to be approved by the Managing Director.', 'ডেমোর খসড়া লেখা, ব্যবস্থাপনা পরিচালকের অনুমোদন সাপেক্ষে।')}</p></div></div></section>
<section class="vals"><div class="wrap"><h2 class="h2" data-split>${T('What you can hold us to', 'যে কথাগুলো আমরা রাখি')}</h2><ul>${[[T('Papers on the table', 'কাগজ সবার সামনে'), T('You see the land documents before you pay, and you can take copies to your lawyer.', 'টাকা দেওয়ার আগে জমির কাগজ দেখবেন, কপি নিয়ে উকিলকে দেখাতে পারবেন।')], [T('A receipt for every taka', 'প্রতিটি টাকার রসিদ'), T('Booking, down payment or instalment, each one gets a numbered receipt.', 'বুকিং, ডাউন পেমেন্ট বা কিস্তি, সবকিছুর নম্বরযুক্ত রসিদ।')], [T('Visit any day of the build', 'নির্মাণ চলাকালে যেকোনো দিন আসুন'), T('Call ahead, wear a helmet, and look at your own floor.', 'ফোন করে আসুন, হেলমেট পরুন, নিজের তলা দেখুন।')]].map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul></div></section>
<section class="strip">${['portholes', 'lookup', 'pergola'].map(s => `<figure>${img(a, 'shots/' + s, T('Detail of Momela Tower', 'মোমেলা টাওয়ারের অংশ'))}</figure>`).join('')}</section>
<section class="past"><div class="wrap"><h2 class="h2" data-split>${T('Some of our buildings', 'আমাদের কিছু ভবন')}</h2>${cards(a)}</div></section>
${visit('abt', T('Meet us in Uttara or Tongi', 'উত্তরা বা টঙ্গীতে দেখা করুন'), T('Tea is on us.', 'চা আমাদের পক্ষ থেকে।'))}`);

  /* ---------- GUIDES ---------- */
  page('guides.html', T('Guides for home buyers', 'বাড়ি কেনার গাইড'), T('Short, plain guides to land shares, papers and floor plans.', 'জমির শেয়ার, কাগজপত্র ও ফ্লোর প্ল্যান নিয়ে সহজ গাইড।'), ({ a, href }) => `<section class="ph1"><div class="wrap"><h1 class="h1" data-split>${T('Read before you sign', 'সই করার আগে পড়ুন')}</h1></div></section><section class="wrap gd">${NEWS.map(n => `<a href="${href(`guides/${n.id}.html`)}"><figure>${img(a, 'shots/' + n.shot, '', '(max-width:760px) 94vw, 54vw')}</figure><div><h2>${L(n.t)}</h2><p>${L(n.s)}</p><span class="more">${T('Read', 'পড়ুন')}${I.go}</span></div></a>`).join('')}</section>`);
  for (const n of NEWS) page(`guides/${n.id}.html`, L(n.t), L(n.s), ({ a, href }) => `<article class="art1"><div class="wrap nar"><h1 class="h1" data-split>${L(n.t)}</h1><p class="lead">${L(n.s)}</p></div><figure class="wrap"><img src="${a}assets/shots/${n.shot}.webp" alt=""></figure><div class="wrap nar prose">${n.b.map(([h, t]) => `<h2>${L(h)}</h2><p>${L(t)}</p>`).join('')}<div class="row">${btn(href('contact.html') + '#visit', T('Ask us a question', 'আমাদের জিজ্ঞেস করুন'))}<a class="btn line" href="${href('guides.html')}">${T('All guides', 'সব গাইড')}</a></div></div></article>`);

  /* ---------- CALCULATOR ---------- */
  page('calculator.html', T('Instalment calculator: booking, down payment and monthly cost', 'কিস্তি ক্যালকুলেটর: বুকিং, ডাউন পেমেন্ট ও মাসিক খরচ'), T('Work out booking money, down payment and monthly instalments for a flat or land share.', 'ফ্ল্যাট বা জমির শেয়ারের বুকিং, ডাউন পেমেন্ট ও মাসিক কিস্তির হিসাব করুন।'), ({ a, href }) => `<div class="calc-p">${calc({ h: 'h1' })}</div>
<section class="wrap terms"><h2 class="h2" data-split>${T('What each payment is for', 'কোন পেমেন্ট কীসের')}</h2><dl>${[[T('Booking money', 'বুকিং মানি'), T('Holds your flat or share. You get a printed receipt the same day.', 'আপনার ফ্ল্যাট বা শেয়ার ধরে রাখে। একই দিনে ছাপা রসিদ পাবেন।')], [T('Down payment', 'ডাউন পেমেন্ট'), T('The larger first payment, normally made when the agreement is signed.', 'প্রথম বড় পেমেন্ট, সাধারণত চুক্তি সইয়ের সময়।')], [T('Monthly instalments', 'মাসিক কিস্তি'), T('The rest of the price in equal parts. This calculator adds no interest.', 'বাকি টাকা সমান ভাগে। এই হিসাবে কোনো সুদ ধরা হয়নি।')], [T('Paid at handover', 'হস্তান্তরের সময়'), T('An amount you can leave until you collect the keys, if your agreement allows it.', 'চুক্তিতে থাকলে কিছু টাকা চাবি নেওয়ার সময় দিতে পারেন।')]].map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></section>
${visit('cal', T('Get the real figures', 'প্রকৃত হিসাব জেনে নিন'), T('Tell us which project you like. We will send its price and payment schedule.', 'কোন প্রকল্প পছন্দ জানান। আমরা মূল্য ও পেমেন্টের সূচি পাঠাব।'))}`);

  /* ---------- CAREER ---------- */
  page('housing.html', T('Housing: Bismillah Golden Homes', 'হাউজিং: বিসমিল্লাহ গোল্ডেন হোমস'), T('Housing by Bismillah Golden Homes. Coming soon.', 'বিসমিল্লাহ গোল্ডেন হোমসের হাউজিং। শিগগির আসছে।'), ({ a }) => housing(a), { dark: 1 });
  page('import.html', T('Import: lifts, electronics and hardware items', 'আমদানি: লিফট, ইলেকট্রনিকস ও হার্ডওয়্যার সামগ্রী'), T('Bismillah Golden Homes imports lifts, electronics and hardware items. Ask on WhatsApp.', 'বিসমিল্লাহ গোল্ডেন হোমস লিফট, ইলেকট্রনিকস ও হার্ডওয়্যার সামগ্রী আমদানি করে। হোয়াটসঅ্যাপে জানান।'), ({ a }) => imports(a));

  page('career.html', T('Careers at Bismillah Golden Homes', 'বিসমিল্লাহ গোল্ডেন হোমসে ক্যারিয়ার'), T('Send your CV to the Uttara office.', 'উত্তরা অফিসে আপনার সিভি পাঠান।'), ({ a }) => `<section class="cover on-dark"><img src="${a}assets/shots/aerial.webp" alt=""><div class="wrap"><h1 class="h1" data-split>${T('Build the next forty with us', 'পরের চল্লিশটি ভবন গড়ুন আমাদের সাথে')}</h1></div></section><section class="wrap nar prose car"><p class="lead">${T('We keep CVs for sales, site engineering, accounts and customer care. There is no open position listed today, but we call when one fits.', 'সেলস, সাইট ইঞ্জিনিয়ারিং, অ্যাকাউন্টস ও কাস্টমার কেয়ারের সিভি আমরা সংরক্ষণ করি। আজ কোনো নির্দিষ্ট পদ খালি নেই, উপযুক্ত সুযোগ হলে আমরা ফোন করব।')}</p><a class="btn" href="mailto:${CO.email}?subject=CV">${T('Email your CV', 'সিভি ইমেইল করুন')}${I.mail}</a></section>`, { dark: 1 });

  /* ---------- CONTACT ---------- */
  page('contact.html', T('Contact and site visits', 'যোগাযোগ ও সাইট ভিজিট'), T('Offices in Uttara Sector 11 and Auchpara, Tongi. Book a visit, call or WhatsApp.', 'উত্তরা সেক্টর ১১ ও আউচপাড়া, টঙ্গীতে অফিস। ভিজিট বুক করুন, কল বা হোয়াটসঅ্যাপ করুন।'), ({ a }) => `
<section class="ct on-dark" id="visit"><div class="wrap ct-g"><div><h1 class="h1" data-split>${T('Come and see us', 'আসুন, দেখা করি')}</h1><ul class="ways">${CO.phones.map(p => `<li>${I.tel}${tel(p)}</li>`).join('')}<li>${I.tel}${tel(CO.land)}</li><li>${I.wa}<a href="https://wa.me/${CO.wa}" target="_blank" rel="noopener">WhatsApp</a></li><li>${I.mail}<a class="brk" href="mailto:${CO.email}">${CO.email}</a></li></ul></div><div class="card"><h2>${T('Book a site visit', 'সাইট ভিজিট বুক করুন')}</h2>${form('ct')}</div></div></section>
${map(a)}`, { dark: 1 });

  /* ---------- OFFICE ---------- */
  const shell = (file, title, mode) => {
    const deep = lang ? '../' : '';
    list.push({ file, html: `<!doctype html><html lang="${lang ? 'bn' : 'en'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><title>${title}</title><link rel="icon" href="${deep}assets/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="${deep}assets/css/office.css"></head><body data-mode="${mode}" data-lang="${lang}" data-a="${deep}"><template id="logo">${lockup}</template><template id="icon">${iconOnly}</template><div id="app"><noscript>This screen needs JavaScript.</noscript></div><script src="${deep}assets/js/office.js"></script></body></html>` });
  };
  if (!lang) shell('office.html', 'Office', 'office');
  return list;
}
export { ICON, TEXT };
