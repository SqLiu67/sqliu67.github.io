const root = document.documentElement;
try {
  if (localStorage.getItem('shuqi-theme') === 'dark') root.dataset.theme = 'dark';
} catch { /* Local file previews may have storage disabled. */ }

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.theme');
  function updateLabel() {
    toggle.title = root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    toggle.setAttribute('aria-label', toggle.title);
  }
  updateLabel();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    updateLabel();
    try { localStorage.setItem('shuqi-theme', root.dataset.theme); } catch {}
  });

  for (const button of document.querySelectorAll('.actions button')) {
    const citation = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => {
      citation.hidden = !citation.hidden;
      button.setAttribute('aria-expanded', String(!citation.hidden));
    });
  }

  const dialog = document.querySelector('dialog');
  if (dialog?.showModal) {
    const enlarged = dialog.querySelector('img');
    for (const link of document.querySelectorAll('.figure')) {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        enlarged.src = link.href;
        enlarged.alt = link.querySelector('img').alt;
        dialog.showModal();
      });
    }
    dialog.addEventListener('click', event => {
      if (event.target !== enlarged) dialog.close();
    });
  }

  const search = document.querySelector('.filter input');
  if (search) {
    const years = Array.from(document.querySelectorAll('.year'));
    search.addEventListener('input', () => {
      const terms = search.value.toLowerCase().trim().split(/\s+/);
      for (const year of years) {
        const text = year.textContent.toLowerCase();
        year.hidden = !terms.every(term => text.includes(term));
      }
      document.querySelector('#empty').hidden = years.some(year => !year.hidden);
    });
  }
});
