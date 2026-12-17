// ===== Bài 22: Chế độ Sáng / Tối =====

const goc = document.documentElement; // thẻ <html>
const nutGat = document.getElementById("nut-gat");
const trangThai = document.getElementById("trang-thai");

// Cập nhật nút gạt và dòng trạng thái theo class .toi hiện tại
function capNhatGiaoDien() {
    const dangToi = goc.classList.contains("toi");
    nutGat.setAttribute("aria-checked", dangToi ? "true" : "false");
    trangThai.textContent = dangToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG.";
}

nutGat.addEventListener("click", function () {
    // toggle: có thì bỏ, chưa có thì thêm; trả về true nếu vừa thêm
    const dangToi = goc.classList.toggle("toi");
    try {
        localStorage.setItem("che-do", dangToi ? "toi" : "sang");
    } catch (e) {
        // Không lưu được (chế độ riêng tư…) thì vẫn đổi giao diện bình thường
    }
    capNhatGiaoDien();
});

capNhatGiaoDien();
