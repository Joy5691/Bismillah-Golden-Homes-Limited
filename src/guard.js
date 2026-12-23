/* Makes it hard to open the inspector or save pictures and films. Off on this computer (add ?lock to an address to try it), on everywhere else.
   A browser must receive a picture to show it, so nothing can stop a determined expert; the server rules in hosting.mjs close the easy ways. */
const own = /^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname);
if (!own || /[?&]lock\b/.test(location.search)) {
  const no = e => { e.preventDefault(); e.stopPropagation(); }, media = e => e.target.closest?.('img,video,canvas,picture,svg,figure,.stage,.duo,.reel-s,.room,.hour,.lv-p');
  document.documentElement.classList.add('lock');
  // a mouse: no menu anywhere. A finger: only on pictures, so holding a word or a link still works
  addEventListener('contextmenu', e => { if (matchMedia('(hover:hover)').matches || media(e)) no(e); }, true);
  addEventListener('dragstart', e => { if (media(e)) no(e); }, true);
  addEventListener('keydown', e => {
    const k = e.code, main = e.ctrlKey || e.metaKey; // F12, inspector, console, page source, save page
    if (k === 'F12' || (main && (e.shiftKey || e.altKey) && ['KeyI', 'KeyJ', 'KeyC', 'KeyK', 'KeyE', 'KeyM', 'KeyU'].includes(k)) || (main && !e.altKey && ['KeyU', 'KeyS'].includes(k))) no(e);
  }, true);
}
