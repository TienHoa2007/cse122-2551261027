(() => {
    const form = document.getElementById("formDk");
    const hoten = document.getElementById("hoten");
    const email = document.getElementById("email");
    const matkhau = document.getElementById("matkhau");
    const xacnhan = document.getElementById("xacnhan");
    const thongBao = document.getElementById("tb-thanh-cong");

    if (!form || !hoten || !email || !matkhau || !xacnhan) return;

    const regexEmail =
        /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;

    const daCham = {
        hoten: false,
        email: false,
        matkhau: false,
        xacnhan: false,
    };
    let daGui = false;

    function kiemTraHoTen(giaTri) {
        if (giaTri.trim() === "") return "Họ và tên không được để trống";
        if (giaTri.trim().length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
        return "";
    }

    function kiemTraEmail(giaTri) {
        const gt = giaTri.trim();
        if (gt === "") return "Email không được để trống";
        if (gt.length > 254) return "Email quá dài (tối đa 254 ký tự)";
        const viTriAt = gt.indexOf("@");
        if (viTriAt === -1) return "Email không hợp lệ (thiếu @)";
        if (viTriAt > 64) return "Email không hợp lệ (phần trước @ quá dài)";
        if (!regexEmail.test(gt)) return "Email không hợp lệ (kiểm tra lại tên miền)";
        return "";
    }

    function kiemTraMatKhau(giaTri) {
        if (giaTri === "") return "Mật khẩu không được để trống";
        if (giaTri.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự";
        return "";
    }

    function kiemTraXacNhan(giaTri) {
        if (giaTri === "") return "Vui lòng nhập lại mật khẩu";
        if (giaTri !== matkhau.value) return "Mật khẩu xác nhận không khớp";
        return "";
    }

    function datTrungTinh(input) {
        const tb = document.getElementById("tb-" + input.id);
        input.classList.remove("loi", "ok");
        input.removeAttribute("aria-invalid");
        if (tb) {
            tb.className = "tb";
            tb.textContent = "";
        }
    }

    function hienThiKetQua(input, hamKiemTra) {
        const tb = document.getElementById("tb-" + input.id);
        if (!tb) return false;

        const loi = hamKiemTra(input.value);

        if (loi) {
            input.classList.add("loi");
            input.classList.remove("ok");
            input.setAttribute("aria-invalid", "true");
            tb.className = "tb loi";
            tb.textContent = "✗ " + loi;
            return false;
        }

        input.classList.add("ok");
        input.classList.remove("loi");
        input.setAttribute("aria-invalid", "false");
        tb.className = "tb ok";
        tb.textContent = "✓ Hợp lệ";
        return true;
    }

    function anThongBao() {
        if (!thongBao) return;
        thongBao.hidden = true;
        thongBao.textContent = "";
    }

    function xuLyNhap(input, hamKiemTra) {
        anThongBao();
        if (daGui || daCham[input.id]) {
            hienThiKetQua(input, hamKiemTra);
        } else {
            datTrungTinh(input);
        }
    }

    hoten.addEventListener("input", () => xuLyNhap(hoten, kiemTraHoTen));
    email.addEventListener("input", () => xuLyNhap(email, kiemTraEmail));
    matkhau.addEventListener("input", () => {
        xuLyNhap(matkhau, kiemTraMatKhau);
        if (daGui || daCham.xacnhan) {
            hienThiKetQua(xacnhan, kiemTraXacNhan);
        } else {
            datTrungTinh(xacnhan);
        }
    });
    xacnhan.addEventListener("input", () => xuLyNhap(xacnhan, kiemTraXacNhan));

    const cacTruong = [
        { input: hoten, kiemTra: kiemTraHoTen },
        { input: email, kiemTra: kiemTraEmail },
        { input: matkhau, kiemTra: kiemTraMatKhau },
        { input: xacnhan, kiemTra: kiemTraXacNhan },
    ];

    cacTruong.forEach(({ input, kiemTra }) => {
        input.addEventListener("blur", () => {
            daCham[input.id] = true;
            hienThiKetQua(input, kiemTra);
        });
    });

    function datLaiForm() {
        form.reset();
        cacTruong.forEach(({ input }) => datTrungTinh(input));
        daGui = false;
        daCham.hoten = false;
        daCham.email = false;
        daCham.matkhau = false;
        daCham.xacnhan = false;
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        daGui = true;
        anThongBao();

        const ketQua = cacTruong.map(({ input, kiemTra }) =>
            hienThiKetQua(input, kiemTra)
        );

        if (ketQua.every((x) => x === true)) {
            if (thongBao) {
                thongBao.textContent = "✓ Đăng ký thành công!";
                thongBao.hidden = false;
            }
            datLaiForm();
        } else {
            const oLoi = cacTruong
                .map(({ input }) => input)
                .find((o) => o.classList.contains("loi"));
            if (oLoi) oLoi.focus();
        }
    });
})();
