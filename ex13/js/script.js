// ===== Bài 13: Đồng hồ số =====

// Đổi một số (0–59) thành 2 ảnh: hàng chục và hàng đơn vị
function hienSo(so, idChuc, idDonVi) {
    const chuc = Math.floor(so / 10);
    const donVi = so % 10;
    document.getElementById(idChuc).src = "images/0" + chuc + ".gif";
    document.getElementById(idDonVi).src = "images/0" + donVi + ".gif";
}

// Lời chào theo giờ hệ thống
function layLoiChao(gio) {
    if (gio < 12) {
        return "Chào buổi sáng";
    }
    if (gio < 18) {
        return "Chào buổi chiều";
    }
    return "Chào buổi tối";
}

// Thêm số 0 phía trước cho đủ 2 chữ số (dùng cho nhãn đọc màn hình)
function haiChuSo(so) {
    return String(so).padStart(2, "0");
}

function capNhatDongHo() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    hienSo(gio, "gio-chuc", "gio-donvi");
    hienSo(phut, "phut-chuc", "phut-donvi");
    hienSo(giay, "giay-chuc", "giay-donvi");

    document.getElementById("dong-ho").setAttribute(
        "aria-label",
        "Bây giờ là " + haiChuSo(gio) + ":" + haiChuSo(phut) + ":" + haiChuSo(giay)
    );
    document.getElementById("loi-chao").textContent = layLoiChao(gio);
}

// Chạy ngay khi mở trang, sau đó cập nhật mỗi giây
capNhatDongHo();
setInterval(capNhatDongHo, 1000);
