const calendarForm = document.getElementById("form-lich");
const dayInput = document.getElementById("nhap-ngay");
const monthInput = document.getElementById("nhap-thang");
const yearInput = document.getElementById("nhap-nam");

function showGreeting() {
    const hour = new Date().getHours();
    let greeting;
    if (hour < 12) greeting = "Chào buổi sáng!";
    else if (hour < 18) greeting = "Chào buổi chiều!";
    else greeting = "Chào buổi tối!";
    document.getElementById("loi-chao").textContent = greeting;
}

showGreeting();
