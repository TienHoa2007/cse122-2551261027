const form = document.getElementById('frmClb');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  if (!form.checkValidity()) return;
});
