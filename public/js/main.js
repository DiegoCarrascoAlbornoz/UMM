
document.querySelectorAll('form.confirm-delete').forEach(form => {
  form.addEventListener('submit', e => {
    const name = form.dataset.name || 'este registro';
    if (!confirm(`¿Seguro que deseas eliminar "${name}"? Esta accion no se puede deshacer.`)) {
      e.preventDefault();
    }
  });
});


document.querySelectorAll('a[href^="/#"], a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const hash = link.getAttribute('href').split('#')[1];
    const target = document.getElementById(hash);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
