const anh = document.querySelector('#anh');
const cacNut = document.querySelectorAll('.thanh-nut button');

cacNut.forEach((nut) => {
  nut.addEventListener('click', () => {
    cacNut.forEach((n) => {
      n.classList.remove('active');
      n.setAttribute('aria-pressed', 'false');
    });

    nut.classList.add('active');
    nut.setAttribute('aria-pressed', 'true');

    anh.dataset.effect = nut.dataset.effect;
  });
});
