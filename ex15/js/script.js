(() => {
  const phepTinhEl = document.querySelector('.phep-tinh');
  const ketQuaEl = document.querySelector('.ket-qua');
  const banPhim = document.querySelector('.ban-phim');

  const nutNgoac = banPhim ? banPhim.querySelector('[data-hanh-dong="ngoac"]') : null;
  if (!phepTinhEl || !ketQuaEl || !banPhim) return;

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

  function ngoacTiepTheo() {
    if (daTinh) return '';
    const soMo = (bieuThuc.match(/\(/g) || []).length;
    const soDong = (bieuThuc.match(/\)/g) || []).length;
    const cuoi = bieuThuc.slice(-1);
    const cuoiLaSo = /[\d)%]/.test(cuoi);
    const sauToanTu = cuoi === '' || TOAN_TU.includes(cuoi) || cuoi === '(';
    if (soMo > soDong && cuoiLaSo) return ')';
    if (sauToanTu) return '(';
    return '';
  }

  function capNhatNutNgoac() {
    if (!nutNgoac) return;
    const tiep = ngoacTiepTheo();
    nutNgoac.textContent = tiep || '( )';
    nutNgoac.setAttribute('aria-label', tiep ? 'Thêm dấu ' + tiep : 'Dấu ngoặc');
  }

  function capNhat() {
    phepTinhEl.textContent = bieuThuc;
    capNhatNutNgoac();
    if (bieuThuc === '') {
      ketQuaEl.textContent = '0';
      return;
    }
    try {
      ketQuaEl.textContent = tinh(bieuThuc);
    } catch {
      ketQuaEl.textContent = '';
    }
  }

  function themKyTu(ky) {
    const cuoi = bieuThuc.slice(-1);
    const laToanTu = TOAN_TU.includes(ky);

    if (daTinh) {
      if (!laToanTu && ky !== '%') bieuThuc = '';
      daTinh = false;
    }

    const sauKetQua = /[)%]/.test(bieuThuc.slice(-1));

    if (laToanTu && TOAN_TU.includes(cuoi)) {
      bieuThuc = bieuThuc.slice(0, -1) + ky;
    } else if (laToanTu && bieuThuc === '') {
      if (ky === '−') bieuThuc = ky;
    } else if (sauKetQua && !laToanTu) {
      // Không cho thêm số, dấu chấm hoặc "(" ngay sau ")" hoặc "%".
      return;
    } else if (ky === '%' && (cuoi === '' || TOAN_TU.includes(cuoi) || cuoi === '(')) {
      return;
    } else if (ky === '.') {
      const soHienTai = bieuThuc.match(/[\d.]*$/)[0];
      if (!soHienTai.includes('.')) bieuThuc += soHienTai === '' ? '0.' : '.';
    } else {
      bieuThuc += ky;
    }
    capNhat();
  }

  function themNgoac(ky) {
    const soMo = (bieuThuc.match(/\(/g) || []).length;
    const soDong = (bieuThuc.match(/\)/g) || []).length;
    const cuoi = bieuThuc.slice(-1);
    const cuoiLaSo = /[\d)%]/.test(cuoi);
    const sauToanTu = cuoi === '' || TOAN_TU.includes(cuoi) || cuoi === '(';

    if (daTinh) {
      if (ky === '(') {
        bieuThuc = '';
        daTinh = false;
      } else {
        return;
      }
    }

    const mo = soMo > soDong;

    if (ky === '(') {
      if (!sauToanTu) return;
      bieuThuc += '(';
    } else if (ky === ')') {
      if (!mo || !cuoiLaSo) return;
      bieuThuc += ')';
    } else if (mo && cuoiLaSo) {
      bieuThuc += ')';
    } else if (sauToanTu) {
      bieuThuc += '(';
    } else {
      return;
    }
    capNhat();
  }

  function xoaHet() {
    bieuThuc = '';
    daTinh = false;
    capNhat();
  }

  function xoaMotKyTu() {
    bieuThuc = bieuThuc.slice(0, -1);
    daTinh = false;
    capNhat();
  }

  function bang() {
    if (bieuThuc === '') return;
    try {
      const kq = String(tinh(bieuThuc));
      phepTinhEl.textContent = bieuThuc + ' =';
      ketQuaEl.textContent = kq;
      bieuThuc = kq;
      daTinh = true;
      capNhatNutNgoac();
    } catch {
      phepTinhEl.textContent = bieuThuc + ' =';
      ketQuaEl.textContent = 'Lỗi';
      bieuThuc = '';
      daTinh = false;
      capNhatNutNgoac();
    }
  }

  banPhim.addEventListener('click', (e) => {
    const nut = e.target.closest('button');
    if (!nut) return;

    const { phim, hanhDong } = nut.dataset;
    if (phim) themKyTu(phim);
    else if (hanhDong === 'xoa') xoaHet();
    else if (hanhDong === 'ngoac') themNgoac();
    else if (hanhDong === 'bang') bang();
  });

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const k = e.key;
    const doiToanTu = { '*': '×', '/': '÷', '-': '−' };

    if (/^[0-9.]$/.test(k) || k === '+' || k === '%') {
      themKyTu(k);
    } else if (doiToanTu[k]) {
      e.preventDefault();
      themKyTu(doiToanTu[k]);
    } else if (k === '(' || k === ')') {
      themNgoac(k);
    } else if (k === 'Enter' || k === '=') {
      e.preventDefault();
      bang();
    } else if (k === 'Backspace') {
      e.preventDefault();
      xoaMotKyTu();
    } else if (k === 'Escape' || k.toLowerCase() === 'c') {
      xoaHet();
    }
  });

  capNhat();
})();
