const gioChuc = document.getElementById('gio-chuc');
const gioDonVi = document.getElementById('gio-donvi');
const phutChuc = document.getElementById('phut-chuc');
const phutDonVi = document.getElementById('phut-donvi');
const giayChuc = document.getElementById('giay-chuc');
const giayDonVi = document.getElementById('giay-donvi');

const dsHaiCham = document.querySelectorAll('.hai-cham');
const loiChao = document.getElementById('loi-chao');

const hienSo = (the, so) => {
  the.src = `images/0${so}.gif`;
};

const hienCapSo = (theChuc, theDonVi, n) => {
  const chuoi = String(n).padStart(2, '0');
  hienSo(theChuc, chuoi[0]);
  hienSo(theDonVi, chuoi[1]);
};

const layLoiChao = (gio) => {
  if (gio >= 5 && gio < 11) return 'Chào buổi sáng!';
  if (gio >= 11 && gio < 18) return 'Chào buổi chiều!';
  return 'Chào buổi tối!';
};

const capNhat = () => {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  hienCapSo(gioChuc, gioDonVi, gio);
  hienCapSo(phutChuc, phutDonVi, phut);
  hienCapSo(giayChuc, giayDonVi, giay);

  dsHaiCham.forEach((dau) => {
    dau.classList.toggle('an', giay % 2 === 1);
  });

  loiChao.textContent = layLoiChao(gio);
};

const lenLich = () => {
  capNhat();
  setTimeout(lenLich, 1000 - (Date.now() % 1000));
};

document.addEventListener('visibilitychange', capNhat);
lenLich();
