document.querySelectorAll('form[data-modal]').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var modal = document.getElementById(form.dataset.modal);
    bootstrap.Modal.getOrCreateInstance(modal).show();
    form.reset();
  });
});
