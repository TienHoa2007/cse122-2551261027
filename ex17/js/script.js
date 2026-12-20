(() => {
    const form = document.getElementById("formDk");
    const hoten = document.getElementById("hoten");
    const email = document.getElementById("email");
    const matkhau = document.getElementById("matkhau");
    const xacnhan = document.getElementById("xacnhan");

    if (!form || !hoten || !email || !matkhau || !xacnhan) return;

    const regexEmail = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;

    function kiemTraHoTen(giaTri) {
        if (giaTri.trim() === "") return "Họ và tên không được để trống";
        if (giaTri.trim().length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
        return "";
    }

    function kiemTraEmail(giaTri) {
        const gt = giaTri.trim();
        if (gt === "") return "Email không được để trống";
        if (!gt.includes("@")) return "Email không hợp lệ (thiếu @)";
        if (!regexEmail.test(gt)) return "Email không hợp lệ (thiếu tên miền)";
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

    hoten.addEventListener("input", () => hienThiKetQua(hoten, kiemTraHoTen));
    email.addEventListener("input", () => hienThiKetQua(email, kiemTraEmail));
    matkhau.addEventListener("input", () => {
        hienThiKetQua(matkhau, kiemTraMatKhau);
        if (xacnhan.value !== "") hienThiKetQua(xacnhan, kiemTraXacNhan);
    });
    xacnhan.addEventListener("input", () => hienThiKetQua(xacnhan, kiemTraXacNhan));

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const ketQua = [
            hienThiKetQua(hoten, kiemTraHoTen),
            hienThiKetQua(email, kiemTraEmail),
            hienThiKetQua(matkhau, kiemTraMatKhau),
            hienThiKetQua(xacnhan, kiemTraXacNhan),
        ];

        if (ketQua.every((x) => x === true)) {
            alert("Đăng ký thành công!");
        } else {
            const oLoi = [hoten, email, matkhau, xacnhan].find((o) =>
                o.classList.contains("loi")
            );
            if (oLoi) oLoi.focus();
        }
    });
})();
