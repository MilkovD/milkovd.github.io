(() => {
  let deferred;
  const button = document.querySelector('[data-sport-install]');
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferred = event;
    if (button) button.hidden = false;
  });
  button?.addEventListener('click', async () => {
    if (!deferred) return;
    const prompt = deferred;
    deferred = null;
    button.hidden = true;
    await prompt.prompt();
    await prompt.userChoice;
  });
  window.addEventListener('appinstalled', () => {
    deferred = null;
    if (button) button.hidden = true;
  });
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js', {scope: './'}).catch(console.error);
  }
})();
