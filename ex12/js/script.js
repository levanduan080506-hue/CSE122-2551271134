// ===== Bài 12: In lịch tờ theo Ngày – Tháng – Năm =====

const form = document.getElementById("form-lich");
const oNgay = document.getElementById("ngay");
const oThang = document.getElementById("thang");
const oNam = document.getElementById("nam");
const thongBaoLoi = document.getElementById("thong-bao-loi");

// Bộ định dạng bản địa: trả về tên thứ tiếng Việt, ví dụ "Thứ Năm", "Chủ Nhật"
const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

// Tạo đối tượng Date từ ngày/tháng/năm người dùng nhập (tháng tính từ 1)
function taoNgay(ngay, thang, nam) {
    const d = new Date(nam, thang - 1, ngay);
    // new Date() hiểu năm 0–99 là 1900–1999, nên đặt lại năm cho đúng
    d.setFullYear(nam);
    return d;
}

// Cập nhật 4 dòng của tờ lịch
function inLich(d) {
    document.getElementById("lich-nam").textContent = d.getFullYear();
    document.getElementById("lich-thang").textContent = "Tháng " + (d.getMonth() + 1);
    document.getElementById("lich-ngay").textContent = d.getDate();
    document.getElementById("lich-thu").textContent = dinhDangThu.format(d);
}

// Lời chào theo giờ thực tế của máy tính
function capNhatLoiChao() {
    const gio = new Date().getHours();
    let loiChao;
    if (gio < 12) {
        loiChao = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChao = "Chào buổi chiều!";
    } else {
        loiChao = "Chào buổi tối!";
    }
    document.getElementById("loi-chao").textContent = loiChao;
}

function baoLoi(noiDung, oLoi) {
    thongBaoLoi.textContent = noiDung;
    thongBaoLoi.hidden = false;
    [oNgay, oThang, oNam].forEach(function (o) {
        o.removeAttribute("aria-invalid");
    });
    oLoi.setAttribute("aria-invalid", "true");
    oLoi.focus();
}

function xoaLoi() {
    thongBaoLoi.hidden = true;
    [oNgay, oThang, oNam].forEach(function (o) {
        o.removeAttribute("aria-invalid");
    });
}

form.addEventListener("submit", function (event) {
    // Chặn trình duyệt tải lại trang khi gửi biểu mẫu
    event.preventDefault();

    const ngay = Number(oNgay.value);
    const thang = Number(oThang.value);
    const nam = Number(oNam.value);

    if (!Number.isInteger(nam) || nam < 1 || nam > 9999) {
        baoLoi("Năm phải là số nguyên từ 1 đến 9999.", oNam);
        return;
    }
    if (!Number.isInteger(thang) || thang < 1 || thang > 12) {
        baoLoi("Tháng phải là số nguyên từ 1 đến 12.", oThang);
        return;
    }

    const d = taoNgay(ngay, thang, nam);
    // Ngày không tồn tại (vd 31/4, 29/2/2025) sẽ bị Date đẩy sang tháng sau
    if (!Number.isInteger(ngay) || ngay < 1 || d.getMonth() !== thang - 1) {
        baoLoi("Tháng " + thang + "/" + nam + " không có ngày " + oNgay.value + ".", oNgay);
        return;
    }

    xoaLoi();
    inLich(d);
    capNhatLoiChao();
});

// ===== Khi mở trang: hiển thị lịch hôm nay =====
const homNay = new Date();
oNgay.value = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value = homNay.getFullYear();
inLich(homNay);
capNhatLoiChao();
