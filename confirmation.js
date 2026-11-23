(() => {
  const dialog = document.querySelector('#purchase-confirmation');
  const trigger = document.querySelector('[data-open-confirmation]');
  const sms = document.querySelector('#open-confirmation-sms');
  if (!dialog || !trigger || !sms) return;

  const isApple = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  sms.setAttribute('href', 'sms:911' + (isApple ? '&' : '?') + 'body=MIND');
  if (typeof dialog.showModal !== 'function') return;

  const directEntry = document.body.dataset.confirmationEntry === 'true';
  // Direct entry pages also expose the instructions when JavaScript is unavailable.
  if (dialog.open) dialog.removeAttribute('open');
  let returnFocus = trigger;
  const updateHash = (hash, replace = false) => {
    const target = new URL(location.href);
    target.hash = hash;
    history[replace ? 'replaceState' : 'pushState'](null, '', target.href);
  };
  const show = () => {
    if (dialog.open) return;
    returnFocus = document.activeElement && document.activeElement !== document.body
      ? document.activeElement : trigger;
    dialog.showModal();
    document.documentElement.classList.add('confirmation-visible');
    if (location.hash !== '#confirm') updateHash('confirm');
  };
  const dismiss = () => { if (dialog.open) dialog.close(); };
  trigger.addEventListener('click', event => {
    // Preserve open-in-new-tab and other standard link actions.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) return;
    event.preventDefault();
    show();
  });
  dialog.querySelector('[data-close-confirmation]').addEventListener('click', event => {
    event.preventDefault();
    dismiss();
  });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('confirmation-visible');
    if (location.hash === '#confirm') updateHash(directEntry ? 'landing' : '', true);
    (returnFocus && returnFocus.isConnected ? returnFocus : trigger).focus({preventScroll: true});
  });
  window.addEventListener('hashchange', () => location.hash === '#confirm' ? show() : dismiss());
  if (location.hash === '#confirm' || (directEntry && location.hash !== '#landing')) show();
})();
