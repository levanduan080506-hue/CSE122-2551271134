const nutLenDau = document.createElement("button");
nutLenDau.type = "button";
nutLenDau.className = "nut-len-dau";
nutLenDau.textContent = "↑ Đầu trang";
nutLenDau.hidden = true;
document.body.append(nutLenDau);

const giamChuyenDong = window.matchMedia("(prefers-reduced-motion: reduce)");

const anHienNut = () => {
    nutLenDau.hidden = window.scrollY < 80;
};

const veDauTrang = () => {
    window.scrollTo({ top: 0, behavior: giamChuyenDong.matches ? "auto" : "smooth" });
};

window.addEventListener("scroll", anHienNut);
nutLenDau.addEventListener("click", veDauTrang);
