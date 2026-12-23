const nutGat = document.getElementById("nutGat");
const ghiChu = document.getElementById("ghiChu");

function apDungGiaoDien(laToi) {
    document.body.classList.toggle("toi", laToi);
    nutGat.setAttribute("aria-checked", laToi);
    ghiChu.textContent = laToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

const daLuu = localStorage.getItem("giaoDien");
const maySuDungToi = window.matchMedia("(prefers-color-scheme: dark)").matches;
apDungGiaoDien(daLuu ? daLuu === "toi" : maySuDungToi);

nutGat.addEventListener("click", function () {
    const laToi = !document.body.classList.contains("toi");
    apDungGiaoDien(laToi);
    localStorage.setItem("giaoDien", laToi ? "toi" : "sang");
});
