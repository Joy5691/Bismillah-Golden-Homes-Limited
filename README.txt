BISMILLAH GOLDEN HOMES - DEMO WEBSITE

See it:        open site/index.html (double click)
               or run "node serve.mjs" in this folder and open http://localhost:4173
Bangla:        site/bn/index.html
Calculator:    site/calculator.html
Office:        site/office.html      (change "Signed in as" to see each role; "Reset demo data" starts again)

Change text, projects, phones: edit src/data.mjs, then run "node build.mjs"
Put online:    upload everything inside the "site" folder to any web hosting

The office screen is a demo. Data is stored only in the browser you use.

Map:           contact page, from OpenStreetMap / OpenFreeMap (free, no key, needs internet). Office pins: "at" in src/data.mjs
Checks:        "node build.mjs" lists any picture, film or link that is missing

3D pictures:   the "render" folder holds the 3D models and cameras. "node render/render.mjs stills" (or hero, films, rise, turn)
               draws them again into site/assets. It needs Chrome, ffmpeg and the packages three, sharp and playwright-core (set RENDER_MODULES to their node_modules folder).

Import page:   "node render/goods.mjs" draws the lift, electronics and hardware pictures into site/assets/goods (also needs three-gpu-pathtracer; about 15 minutes; keep the laptop plugged in and awake).

New pictures:  after putting a new picture in site/assets/proj, shots or stage, run "node render/small.mjs". It makes the small copy (-s.webp)
               that small places on a page load, which keeps scrolling smooth. Films are 60 frames per second.
               The ".reel" files are the hero and the 360 views (made by "node render/render.mjs hero" and "turn").

Copy guard:    on a live address the right click menu, the inspector and save shortcuts, and dragging pictures are blocked (src/guard.js).
               It is off on this computer. Add ?lock to an address to try it: http://localhost:4173/?lock
               hosting.mjs writes site/.htaccess (cPanel hosting) and vercel.json (Vercel, in the top folder), which refuse direct picture and film downloads.
