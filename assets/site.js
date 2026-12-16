(() => {
  // Preserve the supplied desktop composition while fitting smaller laptop windows.
  const fit = () => { document.body.style.zoom = String(Math.min(1, innerWidth / 1600)); };
  fit(); addEventListener('resize', fit);
  let toastTimer;
  const toast = message => {
    let el = document.getElementById('nodi-toast');
    if (!el) {el = document.createElement('div'); el.id = 'nodi-toast'; el.setAttribute('role','status'); document.body.append(el);}
    el.textContent = message; clearTimeout(toastTimer); toastTimer = setTimeout(() => el.remove(), 3500);
  };
  document.addEventListener('click', event => {
    const link = event.target.closest('a'); const button = event.target.closest('button');
    if (link && link.getAttribute('href') === '#') {
      event.preventDefault();
      if (link.textContent.includes('회원가입')) location.href = 'onboarding-apps.html';
      else if (link.textContent.includes('비밀번호')) toast('체험용 사이트예요. 로그인 정보 없이 로그인 버튼으로 시작할 수 있어요.');
    }
    if (button && button.textContent.includes('학교 계정으로 로그인')) location.href = 'onboarding-apps.html';
  });
  // Keep the pause note on this device without saving any login credentials.
  const restoreNotes = () => {
    const field = document.querySelector('textarea');
    if (!field || !location.pathname.endsWith('/pause.html')) return;
    const saved = localStorage.getItem('nodi.pause-note');
    if (saved !== null) { const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set; setter.call(field,saved); field.dispatchEvent(new Event('input',{bubbles:true})); }
    field.addEventListener('input', () => localStorage.setItem('nodi.pause-note',field.value));
  };
  const observer = new MutationObserver(() => {if(document.getElementById('dc-root')?.querySelector('textarea')){observer.disconnect();restoreNotes();}});
  observer.observe(document.body,{childList:true,subtree:true});
})();
