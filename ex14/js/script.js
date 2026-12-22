(() => {
  const kyQuan = [
    {
      ten: 'Vịnh Hạ Long',
      moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.',
      anh: 'images/1-vinh-ha-long.jpg',
      alt: 'Vịnh Hạ Long với bãi cát và hàng dừa',
    },
    {
      ten: 'Hang Sơn Đoòng',
      moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.',
      anh: 'images/2-son-doong.jpg',
      alt: 'Cửa hang Sơn Đoòng phủ cây xanh',
    },
    {
      ten: 'Thác Bản Giốc',
      moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.',
      anh: 'images/3-thac-ban-gioc.jpg',
      alt: 'Thác Bản Giốc giữa rừng núi',
    },
    {
      ten: 'Fansipan',
      moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.',
      anh: 'images/4-fansipan.jpg',
      alt: 'Đỉnh Fansipan trong biển mây',
    },
    {
      ten: 'Đồng bằng sông Cửu Long',
      moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.',
      anh: 'images/5-mekong.jpg',
      alt: 'Thuyền chở nông sản trên sông Cửu Long',
    },
    {
      ten: 'Động Phong Nha',
      moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.',
      anh: 'images/6-phong-nha.jpg',
      alt: 'Thạch nhũ bên trong động Phong Nha',
    },
  ];

  function hienThiKyQuan() {
    const luoi = document.getElementById('luoi-ky-quan');
    if (!luoi) return;

    const frag = document.createDocumentFragment();

    kyQuan.forEach((kq, index) => {
      const the = document.createElement('article');
      the.className = 'the';
      the.setAttribute('role', 'listitem');

      the.innerHTML = `
        <img src="${kq.anh}" alt="${kq.alt}" width="400" height="150" loading="lazy" decoding="async" />
        <div class="noi-dung">
            <h2>${index + 1}. ${kq.ten}</h2>
            <p>${kq.moTa}</p>
        </div>
    `;

      frag.appendChild(the);
    });

    luoi.appendChild(frag);
  }

  hienThiKyQuan();
})();
