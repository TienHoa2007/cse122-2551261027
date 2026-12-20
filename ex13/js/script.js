const gioChuc = document.getElementById('gio-chuc');
const gioDonVi = document.getElementById('gio-donvi');
const phutChuc = document.getElementById('phut-chuc');
const phutDonVi = document.getElementById('phut-donvi');
const giayChuc = document.getElementById('giay-chuc');
const giayDonVi = document.getElementById('giay-donvi');

const dsHaiCham = document.querySelectorAll('.hai-cham');
const loiChao = document.getElementById('loi-chao');

function hienSo(the, so) {
  the.src = 'images/0' + so + '.gif';
  the.alt = 'Số ' + so;
}

function hienCapSo(theChuc, theDonVi, n) {
  hienSo(theChuc, Math.floor(n / 10));
  hienSo(theDonVi, n % 10);
}

function layLoiChao(gio) {
  if (gio >= 5 && gio < 11) return 'Chào buổi sáng';
  if (gio >= 11 && gio < 13) return 'Chào buổi trưa';
  if (gio >= 13 && gio < 18) return 'Chào buổi chiều';
  return 'Chào buổi tối';
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  hienCapSo(gioChuc, gioDonVi, gio);
  hienCapSo(phutChuc, phutDonVi, phut);
  hienCapSo(giayChuc, giayDonVi, giay);

  dsHaiCham.forEach(function (dau) {
    dau.classList.toggle('an', giay % 2 === 1);
  });

  loiChao.textContent = layLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);
