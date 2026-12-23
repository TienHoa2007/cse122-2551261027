const nutGat = document.getElementById("nutGat");
const ghiChu = document.getElementById("ghiChu");

function apDungGiaoDien(laToi) {
    document.body.classList.toggle("toi", laToi);
    nutGat.setAttribute("aria-checked", laToi);
    ghiChu.textContent = laToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

nutGat.addEventListener("click", function () {
    apDungGiaoDien(!document.body.classList.contains("toi"));
});
