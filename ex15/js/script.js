const phepTinhEl = document.querySelector('.phep-tinh');
const ketQuaEl = document.querySelector('.ket-qua');
const banPhim = document.querySelector('.ban-phim');

let bieuThuc = '';
let daTinh = false;

const TOAN_TU = ['+', '−', '×', '÷'];

function tinh(chuoi) {
  const soMo = (chuoi.match(/\(/g) || []).length;
  const soDong = (chuoi.match(/\)/g) || []).length;
  chuoi += ')'.repeat(Math.max(0, soMo - soDong));

  const tokens = chuoi.match(/\d+\.?\d*|\.\d+|[+−×÷%()]/g);
  if (!tokens || tokens.join('') !== chuoi) throw new Error('Biểu thức sai');

  let i = 0;

  function congTru() {
    let v = nhanChia();
    while (tokens[i] === '+' || tokens[i] === '−') {
      const op = tokens[i++];
      const r = nhanChia();
      v = op === '+' ? v + r : v - r;
    }
    return v;
  }
  function nhanChia() {
    let v = dau();
    while (tokens[i] === '×' || tokens[i] === '÷') {
      const op = tokens[i++];
      const r = dau();
      if (op === '÷' && r === 0) throw new Error('Chia cho 0');
      v = op === '×' ? v * r : v / r;
    }
    return v;
  }

  function dau() {
    if (tokens[i] === '−') {
      i++;
      return -dau();
    }
    if (tokens[i] === '+') {
      i++;
      return dau();
    }
    let v = nguyenTo();
    while (tokens[i] === '%') {
      i++;
      v /= 100;
    }
    return v;
  }

  function nguyenTo() {
    const t = tokens[i++];
    if (t === '(') {
      const v = congTru();
      if (tokens[i++] !== ')') throw new Error('Thiếu ngoặc');
      return v;
    }
    const n = parseFloat(t);
    if (isNaN(n)) throw new Error('Không phải số');
    return n;
  }

  const kq = congTru();
  if (i !== tokens.length) throw new Error('Biểu thức sai');
  if (!isFinite(kq)) throw new Error('Kết quả vô cực');

  return Number(kq.toFixed(10));
}

