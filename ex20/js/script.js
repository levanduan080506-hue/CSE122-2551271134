// ===== Bài 20: Hiệu ứng ảnh với CSS Filter =====

const anh = document.getElementById("anh-hoa");
const thanhNut = document.getElementById("thanh-nut");
const tenHieuUng = document.getElementById("ten-hieu-ung");

// Mô tả CSS của từng hiệu ứng để hiện bên dưới (giúp giải thích khi demo)
const MO_TA = {
    "gray": "filter: grayscale(1)",
    "xray": "filter: grayscale(1) invert(1)",
    "invert": "filter: invert(1)",
    "fliph": "transform: scaleX(-1)",
    "flipv": "transform: scaleY(-1)",
    "glow": "filter: drop-shadow(0 0 8px #ffd700) drop-shadow(0 0 18px #ff9800)",
    "shadow": "filter: drop-shadow(6px 6px 3px …)",
    "bold-shadow": "filter: drop-shadow(12px 12px 0 #6b7280)",
    "dropshadow": "filter: drop-shadow(10px 14px 10px …)",
    "blur": "filter: blur(3px)",
    "wave": "filter: url(#loc-gon-song) — feTurbulence + feDisplacementMap",
    "mask": "mask-image: radial-gradient(…)",
    "alpha": "filter: opacity(0.4)"
};

function apHieuUng(ten) {
    // Bỏ mọi lớp hiệu ứng cũ (hu-*) rồi gắn lớp mới
    anh.classList.forEach(function (lop) {
        if (lop.startsWith("hu-")) {
            anh.classList.remove(lop);
        }
    });
    anh.classList.add("hu-" + ten);

    // Tô nổi bật nút đang chọn
    thanhNut.querySelectorAll("button").forEach(function (nut) {
        nut.setAttribute("aria-pressed", nut.dataset.hieuUng === ten ? "true" : "false");
    });

    tenHieuUng.textContent = MO_TA[ten];
}

thanhNut.addEventListener("click", function (event) {
    const nut = event.target.closest("button");
    if (nut) {
        apHieuUng(nut.dataset.hieuUng);
    }
});
