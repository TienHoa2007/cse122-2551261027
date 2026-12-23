const dialog = document.querySelector('#md');
const dialogTitle = document.querySelector('#mdTitle');
const dialogBody = document.querySelector('#mdBody');

dialog.addEventListener('show.bs.dialog', (event) => {
  const button = event.relatedTarget;
  dialogTitle.textContent = button.dataset.title;
  dialogBody.textContent = button.dataset.info;
});
