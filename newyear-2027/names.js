(() => {
  'use strict';
  const publicKey = 'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE7k88Y6g58be0k+yY/h+MkjCai4PO4MdBSfiJGN3Jm5TeJNCmnp91zMbclCQfzPxgyn/X2jm+AG72x2/IFvdQjA==';
  const keyParams = {name:'ECDSA',namedCurve:'P-256'};
  const verifyParams = {name:'ECDSA',hash:'SHA-256'};
  const greeting = $('#greeting'), who = $('#who'), salute = $('#salute');
  const cover = box.querySelector('img'), originalAlt = cover.alt;
  const welcome = box.getAttribute('aria-label');
  const defaultHint = note.textContent;
  let revision = 0;
  let verificationKey;

  function fit() {
    if (greeting.hidden) return;
    const width = box.getBoundingClientRect().width;
    if (!width) return;
    for (const [line, size] of [[who, .081], [salute, .084]]) {
      line.style.fontSize = width * size + 'px';
      const ratio = Math.min(1, width * .88 / line.getBoundingClientRect().width);
      line.style.fontSize = width * size * ratio + 'px';
    }
  }

  function display(name) {
    const title = name ? name + ', с Новым Годом!' : 'С Новым Годом!';
    document.title = title + ' · 2027';
    cover.alt = name ? '2027' : originalAlt;
    box.setAttribute('aria-label', welcome.replace('С Новым Годом!', title));
    who.textContent = name ? name + ',' : '';
    box.classList.toggle('personal',!!name);
    greeting.hidden = !name;
    fit();
  }
  function decode(value) {
    return Uint8Array.from(atob(value.replace(/-/g,'+').replace(/_/g,'/')), c=>c.charCodeAt(0));
  }
  async function getName(fragment) {
    const match = /^#gift=([A-Za-z0-9_-]{1,180})\.([A-Za-z0-9_-]{86})\.2$/.exec(fragment);
    if (!match) return '';
    const [, encoded, token] = match;
    const bytes = decode(token);
    const canonical = btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/g,'');
    if (canonical !== token) return '';
    if (!verificationKey) verificationKey = crypto.subtle.importKey('spki',decode(publicKey),keyParams,false,['verify']);
    const message = new TextEncoder().encode('ice-2027/v2/' + encoded);
    const verified = await crypto.subtle.verify(verifyParams,await verificationKey,bytes,message);
    if (!verified) return '';
    return new TextDecoder('utf-8',{fatal:true}).decode(decode(encoded));
  }
  async function loadCard() {
    const seq = ++revision;
    const fragment = location.hash;
    if (dialog.open) dialog.close();
    display('');
    if (!fragment.startsWith('#gift=')) {
      say(defaultHint);
      return;
    }
    try {
      const name = await getName(fragment);
      if (seq!==revision) return;
      display(name);
      say(name ? defaultHint : 'Проверь, полностью ли скопирована ссылка');
    } catch {
      if (seq===revision) say('Открой ссылку в обычном браузере');
    }
  }
  window.addEventListener('hashchange',loadCard);
  if (window.ResizeObserver) new ResizeObserver(fit).observe(box);
  else window.addEventListener('resize', fit);
  if (document.fonts) document.fonts.ready.then(fit);
  loadCard();
})();
