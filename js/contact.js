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

  form.addEventListener('submit', e => {
    if (!form.checkValidity()) { e.preventDefault(); form.reportValidity(); return; }
    if (form.dataset.endpointReady !== 'true') {
      e.preventDefault();
      status.textContent = 'Thanks! The submission form isn\'t connected yet (prototype). Once the Ramble email is set up, this will send straight to the organisers.';
    }
  });
})();
