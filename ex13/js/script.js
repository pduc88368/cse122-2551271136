// Đặt ảnh chữ số cho một thẻ <img>
function datSo(id, so) {
    var anh = document.getElementById(id);
    anh.src = "images/0" + so + ".gif";
    anh.alt = so;
}

// Hiển thị một giá trị 2 chữ số (giờ/phút/giây) lên 2 ảnh
function hienThi(idChuc, idDonVi, n) {
    datSo(idChuc, Math.floor(n / 10)); // chữ số hàng chục
    datSo(idDonVi, n % 10);            // chữ số hàng đơn vị
}

// Lời chào theo giờ hệ thống
function layLoiChao(gio) {
    if (gio >= 5 && gio < 11) return "Chào buổi sáng";
    if (gio >= 11 && gio < 13) return "Chào buổi trưa";
    if (gio >= 13 && gio < 18) return "Chào buổi chiều";
    if (gio >= 18 && gio < 22) return "Chào buổi tối";
    return "Chúc ngủ ngon";
}

function capNhat() {
    var bayGio = new Date();
    var gio = bayGio.getHours();
    var phut = bayGio.getMinutes();
    var giay = bayGio.getSeconds();

    hienThi("h1", "h2", gio);
    hienThi("m1", "m2", phut);
    hienThi("s1", "s2", giay);

    document.getElementById("loiChao").innerHTML = layLoiChao(gio);
}

capNhat();                  // hiển thị ngay khi mở trang
setInterval(capNhat, 1000); // cập nhật mỗi giây
