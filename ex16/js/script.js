// ===== Bài 16: Danh sách việc cần làm =====

const form = document.getElementById("form-them");
const oViec = document.getElementById("o-viec");
const danhSach = document.getElementById("danh-sach");
const demViec = document.getElementById("dem-viec");

// Dữ liệu ban đầu (giống hình minh hoạ)
let cacViec = [
    { id: 1, ten: "Đọc chương HTML5 cơ bản", xong: true },
    { id: 2, ten: "Làm bài tập CSS Grid", xong: false },
    { id: 3, ten: "Quay video OBS nộp bài", xong: false }
];
let idTiepTheo = 4;

// Vẽ lại toàn bộ danh sách từ mảng cacViec
function veDanhSach() {
    danhSach.innerHTML = "";

    if (cacViec.length === 0) {
        const li = document.createElement("li");
        li.className = "trong";
        li.textContent = "Chưa có việc nào. Hãy thêm việc mới!";
        danhSach.appendChild(li);
    }

    cacViec.forEach(function (viec) {
        const li = document.createElement("li");
        li.className = "viec" + (viec.xong ? " xong" : "");

        const oDanhDau = document.createElement("input");
        oDanhDau.type = "checkbox";
        oDanhDau.id = "viec-" + viec.id;
        oDanhDau.checked = viec.xong;
        oDanhDau.addEventListener("change", function () {
            doiTrangThai(viec.id);
        });

        // Bấm vào tên việc cũng đổi trạng thái (nhờ label for=...)
        const nhan = document.createElement("label");
        nhan.htmlFor = oDanhDau.id;
        nhan.textContent = viec.ten; // textContent: không chèn HTML lạ

        const nutXoa = document.createElement("button");
        nutXoa.type = "button";
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";
        nutXoa.setAttribute("aria-label", "Xoá việc: " + viec.ten);
        nutXoa.addEventListener("click", function () {
            xoaViec(viec.id);
        });

        li.append(oDanhDau, nhan, nutXoa);
        danhSach.appendChild(li);
    });

    capNhatSoDem();
}

function capNhatSoDem() {
    const conLai = cacViec.filter(function (viec) {
        return !viec.xong;
    }).length;

    if (cacViec.length === 0) {
        demViec.textContent = "";
    } else if (conLai === 0) {
        demViec.textContent = "Tuyệt vời! Đã hoàn thành tất cả công việc.";
    } else {
        demViec.textContent = "Còn " + conLai + " việc chưa hoàn thành";
    }
}

function themViec(ten) {
    cacViec.push({ id: idTiepTheo++, ten: ten, xong: false });
    veDanhSach();
}

function doiTrangThai(id) {
    const viec = cacViec.find(function (v) {
        return v.id === id;
    });
    viec.xong = !viec.xong;
    veDanhSach();
    document.getElementById("viec-" + id).focus();
}

function xoaViec(id) {
    cacViec = cacViec.filter(function (v) {
        return v.id !== id;
    });
    veDanhSach();
    oViec.focus();
}

form.addEventListener("submit", function (event) {
    event.preventDefault(); // không tải lại trang
    const ten = oViec.value.trim();
    if (ten === "") {
        oViec.focus();
        return;
    }
    themViec(ten);
    oViec.value = "";
    oViec.focus();
});

veDanhSach();
