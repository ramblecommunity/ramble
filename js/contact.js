// Contact page: option buttons pre-select the enquiry type; form is wired for Formspree.
(function () {
  const form = document.getElementById('contact-form');
  const type = document.getElementById('type');
  const status = document.getElementById('form-status');
  const buttons = [...document.querySelectorAll('.options button[data-type]')];
  if (!form || !type) return;

  function sync() {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.type === type.value)));
    document.querySelectorAll('[data-show-for]').forEach(elm => {
      elm.hidden = elm.dataset.showFor !== type.value;
    });
  }
  buttons.forEach(b => b.addEventListener('click', () => {
    type.value = b.dataset.type; sync();
    if (window.matchMedia('(max-width: 900px)').matches) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  type.addEventListener('change', sync);

  const preset = new URLSearchParams(location.search).get('type');
  if (preset && [...type.options].some(o => o.value === preset)) type.value = preset;
  sync();

  const submitBtn = form.querySelector('button[type="submit"]');

  function setStatus(text, kind) {
    status.textContent = text;
    status.classList.toggle('is-success', kind === 'success');
    status.classList.toggle('is-error', kind === 'error');
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (submitBtn) submitBtn.disabled = true;
    setStatus('Sending…', 'pending');
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      let data = null;
      try { data = await res.json(); } catch (_) { data = null; }
      if (res.ok) {
        form.reset();
        sync();
        setStatus('Thanks! Your message has been sent to the Ramble organisers. We\'ll get back to you by email.', 'success');
      } else {
        const detail = data && Array.isArray(data.errors) ? data.errors.map(x => x.message).filter(Boolean).join(' ') : '';
        setStatus('Sorry, your message couldn\'t be sent' + (detail ? ': ' + detail : '') + '. Please try again, or message us on Instagram @ramble2300_.', 'error');
      }
    } catch (err) {
      setStatus('Sorry, your message couldn\'t be sent. Please check your connection and try again, or message us on Instagram @ramble2300_.', 'error');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
})();
