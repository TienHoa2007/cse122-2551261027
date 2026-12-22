(() => {
  const form = document.getElementById('form-them');
  const oNhap = document.getElementById('o-nhap');
  const danhSach = document.getElementById('danh-sach');
  const chanTrang = document.getElementById('chan-trang');

  if (!form || !oNhap || !danhSach || !chanTrang) return;

  let congViec = [
    { id: 1, ten: 'Đọc chương HTML5 cơ bản', done: true },
    { id: 2, ten: 'Làm bài tập CSS Grid', done: false },
    { id: 3, ten: 'Quay video OBS nộp bài', done: false },
  ];

  function render() {
    const frag = document.createDocumentFragment();

    congViec.forEach(function (viec) {
      const li = document.createElement('li');
      li.dataset.id = viec.id;
      if (viec.done) li.classList.add('done');

      const oKiem = document.createElement('span');
      oKiem.className = 'o-kiem';
      oKiem.setAttribute('role', 'checkbox');
      oKiem.setAttribute('tabindex', '0');
      oKiem.setAttribute('aria-checked', String(viec.done));
      oKiem.setAttribute('aria-label', 'Hoàn thành: ' + viec.ten);

      const tenViec = document.createElement('span');
      tenViec.className = 'ten-viec';
      tenViec.textContent = viec.ten;

      const nutXoa = document.createElement('button');
      nutXoa.className = 'nut-xoa';
      nutXoa.type = 'button';
      nutXoa.textContent = 'Xoá';
      nutXoa.setAttribute('aria-label', 'Xoá: ' + viec.ten);

      li.append(oKiem, tenViec, nutXoa);
      frag.appendChild(li);
    });

    danhSach.innerHTML = '';
    danhSach.appendChild(frag);

    const conLai = congViec.filter(function (v) {
      return !v.done;
    }).length;
    chanTrang.textContent = 'Còn ' + conLai + ' việc chưa hoàn thành';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const ten = oNhap.value.trim();
    if (ten === '') return;

    congViec.push({ id: Date.now(), ten: ten, done: false });

    oNhap.value = '';
    oNhap.focus();
    render();
  });

  function doiTrangThai(li) {
    const id = Number(li.dataset.id);
    const viec = congViec.find(function (v) {
      return v.id === id;
    });
    if (!viec) return;
    viec.done = !viec.done;
  }

  function xoaViec(li) {
    const id = Number(li.dataset.id);
    congViec = congViec.filter(function (v) {
      return v.id !== id;
    });
  }

  danhSach.addEventListener('click', function (e) {
    const li = e.target.closest('li');
    if (!li) return;

    if (e.target.closest('.nut-xoa')) {
      xoaViec(li);
    } else {
      doiTrangThai(li);
    }

    render();
  });

  danhSach.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const oKiem = e.target.closest('.o-kiem');
    if (!oKiem) return;
    e.preventDefault();

    const li = oKiem.closest('li');
    if (!li) return;
    doiTrangThai(li);
    render();
  });

  render();
})();
