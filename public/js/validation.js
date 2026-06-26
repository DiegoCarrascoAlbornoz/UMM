

(function () {
  const forms = document.querySelectorAll('#loginForm, #gameForm');

  forms.forEach(form => {
    form.addEventListener('submit', function (e) {
      let valid = true;

      
      form.querySelectorAll('input[required], textarea[required]').forEach(input => {
        const value = input.value.trim();
        const min = parseInt(input.getAttribute('minlength'), 10) || 0;

        if (!value || value.length < min) {
          input.classList.add('is-invalid');
          input.classList.remove('is-valid');
          valid = false;
        } else {
          input.classList.add('is-valid');
          input.classList.remove('is-invalid');
        }
      });

      if (!valid) {
        e.preventDefault();
        
        let alert = form.querySelector('.js-alert');
        if (!alert) {
          alert = document.createElement('div');
          alert.className = 'alert alert-warning js-alert';
          alert.textContent = '⚠️ Por favor completa los campos resaltados.';
          form.prepend(alert);
        }
      }
    });

    
    form.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('input', () => {
        input.classList.remove('is-invalid');
      });
    });
  });
})();
