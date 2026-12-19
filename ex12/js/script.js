const calendarForm = document.getElementById("form-lich");
const dayInput = document.getElementById("nhap-ngay");
const monthInput = document.getElementById("nhap-thang");
const yearInput = document.getElementById("nhap-nam");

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
