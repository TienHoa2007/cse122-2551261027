const calendarForm = document.getElementById("form-lich");
const dayInput = document.getElementById("nhap-ngay");
const monthInput = document.getElementById("nhap-thang");
const yearInput = document.getElementById("nhap-nam");
const errorMessage = document.getElementById("thong-bao-loi");

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function showGreeting() {
    const hour = new Date().getHours();
    let greeting;
    if (hour < 12) greeting = "Chào buổi sáng!";
    else if (hour < 18) greeting = "Chào buổi chiều!";
    else greeting = "Chào buổi tối!";
    document.getElementById("loi-chao").textContent = greeting;
}

function printCalendar(day, month, year) {
    const date = new Date(year, month - 1, day);

    const isValidDate =
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day;

    if (!isValidDate) {
        errorMessage.textContent = "Ngày không tồn tại, nhập lại!";
        return;
    }
    errorMessage.textContent = "";

    document.querySelector(".nam").textContent = year;
    document.querySelector(".thang").textContent = "Tháng " + month;
    document.querySelector(".ngay").textContent = day;
    document.querySelector(".thu").textContent = weekdayFormatter.format(date);
}

calendarForm.addEventListener("submit", function (event) {
    event.preventDefault(); // chặn trang tải lại
    printCalendar(
        Number(dayInput.value),
        Number(monthInput.value),
        Number(yearInput.value)
    );
});

showGreeting();

const today = new Date();
dayInput.value = today.getDate();
monthInput.value = today.getMonth() + 1;
yearInput.value = today.getFullYear();
printCalendar(today.getDate(), today.getMonth() + 1, today.getFullYear());
