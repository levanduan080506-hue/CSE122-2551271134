// ===== Bài 26: Kiểm tra hợp lệ theo kiểu Bootstrap =====
// Trình duyệt kiểm tra các thuộc tính required / pattern / type="email";
// Bootstrap tô đỏ/xanh các ô khi form có class .was-validated.

const form = document.getElementById("form-dang-ky");
const thanhCong = document.getElementById("thanh-cong");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // bài tập không có máy chủ nhận dữ liệu

    if (!form.checkValidity()) {
        form.classList.add("was-validated");
        thanhCong.hidden = true;
        // Đưa con trỏ tới ô sai đầu tiên
        form.querySelector(":invalid").focus();
        return;
    }

    form.classList.add("was-validated");
    const hoTen = document.getElementById("ho-ten").value.trim();
    const lop = document.getElementById("lop").value;
    thanhCong.textContent = "Đăng ký thành công! Chào mừng " + hoTen + " (lớp " + lop + ") đến với CLB.";
    thanhCong.hidden = false;
});

// Bấm "Nhập lại": xoá cả trạng thái tô màu kiểm tra
form.addEventListener("reset", function () {
    form.classList.remove("was-validated");
    thanhCong.hidden = true;
});
