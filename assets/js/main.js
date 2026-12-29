(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }

  const tocLinks = document.querySelectorAll('.toc a');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const byId = new Map([...tocLinks].map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          tocLinks.forEach(a => a.classList.remove('active'));
          byId.get(e.target.id)?.classList.add('active');
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    byId.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  // Enquiry form: builds a mailto link so no personal data passes through the website.
  const form = document.getElementById('enquiry');
  if (form) {
    const topics = JSON.parse(form.dataset.topics || '{}');
    const topic = new URLSearchParams(location.search).get('topic');
    if (topic && topics[topic]) form.category.value = topics[topic];

    const err = form.querySelector('.form-error');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const f = form.elements;
      const missing = [];
      if (!f.name.value.trim()) missing.push('name');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim())) missing.push('a valid email');
      if (!f.message.value.trim()) missing.push('message');
      if (!f.consent.checked) missing.push('your consent');
      if (missing.length) { err.textContent = 'Please provide ' + missing.join(', ') + '.'; err.hidden = false; return; }
      err.hidden = true;

      const to = f.type.value === 'info' ? 'info@genzsolutions.com' : 'sales@genzsolutions.com';
      const subject = (f.type.value === 'info' ? 'General enquiry' : 'Quotation request') +
        (f.category.value ? ' - ' + f.category.value : '') + ' - ' + f.name.value.trim();
      const body = [
        'Name: ' + f.name.value.trim(),
        'Company: ' + f.company.value.trim(),
        'Email: ' + f.email.value.trim(),
        'Phone: ' + f.phone.value.trim(),
        'Category: ' + (f.category.value || '-'),
        '',
        f.message.value.trim()
      ].join('\n');
      location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
