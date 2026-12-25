const anh = document.querySelector('#anh');
const cacNut = document.querySelectorAll('.thanh-nut button');
const thayDoiHieuUng = (effect) => {
  cacNut.forEach((n) => {
    n.classList.remove('active');
    n.setAttribute('aria-pressed', 'false');
  });

  const nutActive = document.querySelector('.thanh-nut button.active');
  if (nutActive) {
    nutActive.classList.add('active');
    nutActive.setAttribute('aria-pressed', 'true');
  }

  anh.dataset.effect = effect;
};

cacNut.forEach((nut) => {
  nut.addEventListener('click', () => {
    const effect = nut.dataset.effect;
    thayDoiHieuUng(effect);

    const thongBao = document.querySelector('p.sr-only');
    if (thongBao) {
      thongBao.textContent = 'Hiệu ứng: ' + nut.textContent;
    }
  });
});
