// Hiển thị thông báo sau khi gửi biểu mẫu (bài tập không có máy chủ nhận dữ liệu)
const form = document.querySelector(".contact-form");
const statusBox = document.getElementById("form-status");

form.addEventListener("submit", function (event) {
    // Trình duyệt đã kiểm tra required/pattern trước khi sự kiện submit chạy
    event.preventDefault();
    const name = form.elements["full-name"].value.trim();
    form.reset();                // xoá dữ liệu đã nhập (sự kiện reset bên dưới sẽ ẩn thông báo cũ)
    statusBox.textContent = "Cảm ơn " + name + "! Chúng tôi đã nhận được liên hệ và sẽ phản hồi trong 24 giờ.";
    statusBox.hidden = false;
});

// Bấm "Nhập lại" thì ẩn thông báo
form.addEventListener("reset", function () {
    statusBox.hidden = true;
});