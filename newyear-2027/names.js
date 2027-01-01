(() => {
  'use strict';
  const editor = $('#editor'), input = $('#recipient'), form = $('#nameForm');
  const fallback = $('#fallback'), address = $('#address'), edit = $('#edit');
  const greeting = $('#greeting'), who = $('#who'), salute = $('#salute');
  const universal = 'С Новым Годом!', directionsText = note.textContent;
  const background = box.querySelector('img'), originalAlt = background.alt;
  const welcome = box.getAttribute('aria-label');
  const copy = $('#copyLink');
  let current = '';

  // A fragment stays in the browser. No list of names, storage or remote calls.
  function validate(raw) {
    const name = raw.normalize('NFC').trim().replace(/\s+/gu, ' ');
    if (!name) return { error: 'Введи имя получателя' };
    if (Array.from(name).length > 32) return { error: 'Сократи имя до 32 символов' };
    if (!/^\p{L}[\p{L}\p{M} .’'ʼ‐‑–-]*$/u.test(name) || /[-’'ʼ‐‑–]$/u.test(name)) {
      return { error: 'Введи имя без цифр и специальных символов' };
    }
    return { name };
  }
  function textFor(name) {
    return name ? name + ', с Новым Годом!' : universal;
  }
  function fragment(name) {
    return name ? '#to=' + encodeURIComponent(name).replace(/'/g, '%27') : '';
  }
  function shareUrl() {
    const url = new URL(location.href);
    url.search = '';
    url.hash = fragment(current);
    return url.href;
  }
  function show(modal) {
    if (modal.open) return;
    if (modal.showModal) modal.showModal();
    else modal.setAttribute('open', '');
  }
  function close(modal) {
    if (modal.close) modal.close();
    else modal.removeAttribute('open');
  }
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
  function display(name, preview = false) {
    current = name;
    document.title = textFor(name) + ' · 2027';
    background.alt = name ? '2027' : originalAlt;
    box.setAttribute('aria-label', welcome.replace(universal, textFor(name)));
    who.textContent = name ? name + ',' : '';
    box.classList.toggle('personal', !!name);
    greeting.hidden = !name;
    fit();
    copy.hidden = !(name && preview);
    $('#edit span').textContent = name ? (preview ? 'Изменить имя' : 'Создать свою') : 'Добавить имя';
    say(directionsText);
  }
  function updateSample(force = false) {
    const {name, error} = validate(input.value);
    const invalid = (force || input.value.trim()) && error;
    $('#error').textContent = invalid || '';
    input.setAttribute('aria-invalid', invalid ? 'true' : 'false');
    $('#sample').textContent = name ? name + ',\nс Новым Годом!' : universal;
    return name;
  }
  function openEditor() {
    input.value = current;
    $('#neutral').hidden = !current;
    updateSample();
    show(editor);
    input.focus();
    input.select();
  }
  function setRecipient(name) {
    close(editor);
    const url = new URL(location.href);
    url.hash = fragment(name);
    history.replaceState(null, '', url.href);
    display(name, true);
  }
  function loadRecipient() {
    for (const modal of [editor, fallback, dialog]) if (modal.open) close(modal);
    const data = new URLSearchParams(location.hash.slice(1));
    display(validate(data.get('to') || '').name || '');
    if (location.hash === '#edit') openEditor();
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = updateSample(true);
    if (!name) return input.focus();
    setRecipient(name);
  });
  input.oninput = () => updateSample();
  edit.onclick = openEditor;
  $('#neutral').onclick = () => setRecipient('');
  for (const modal of [editor, fallback]) {
    modal.querySelector('.dismiss').onclick = () => close(modal);
    modal.addEventListener('click', event => {
      if (event.target !== modal) return;
      const r = modal.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
        close(modal);
    });
  }
  editor.addEventListener('close', () => {
    if (location.hash === '#edit') history.replaceState(null, '', location.pathname + location.search);
  });
  async function copyUrl() {
    const url = shareUrl();
    try {
      await navigator.clipboard.writeText(url);
      say(current ? 'Ссылка с именем скопирована' : 'Ссылка на открытку скопирована');
    } catch {
      address.value = url;
      show(fallback);
      address.focus();
      address.select();
      address.setSelectionRange(0, url.length);
    }
  }
  address.onclick = () => address.select();
  copy.onclick = copyUrl;
  share.onclick = async () => {
    if (navigator.share) {
      try {
        await navigator.share({title: textFor(current), url: shareUrl()});
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    await copyUrl();
  };
  window.addEventListener('hashchange', loadRecipient);
  if (window.ResizeObserver) new ResizeObserver(fit).observe(box);
  else window.addEventListener('resize', fit);
  if (document.fonts) document.fonts.ready.then(fit);
  loadRecipient();
})();
