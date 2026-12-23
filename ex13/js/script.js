document.addEventListener("DOMContentLoaded", function () {
    const gioChuc = document.getElementById("gio-chuc");
    const gioDonVi = document.getElementById("gio-don-vi");
    const phutChuc = document.getElementById("phut-chuc");
    const phutDonVi = document.getElementById("phut-don-vi");
    const giayChuc = document.getElementById("giay-chuc");
    const giayDonVi = document.getElementById("giay-don-vi");
    const loiChao = document.getElementById("loi-chao");

    /**
     * Trả về đường dẫn tệp ảnh số dạng images/0X.gif
     * @param {number} chuSo - Chữ số từ 0 đến 9
     */
    function layDuongDanSo(chuSo) {
        return "images/0" + chuSo + ".gif";
    }

    /**
     * Cập nhật 2 thẻ img (hàng chục và hàng đơn vị) cho một giá trị (giờ/phút/giây)
     */
    function capNhatCapSo(giaTri, imgHangChuc, imgHangDonVi) {
        const hangChuc = Math.floor(giaTri / 10);
        const hangDonVi = giaTri % 10;

        imgHangChuc.src = layDuongDanSo(hangChuc);
        imgHangDonVi.src = layDuongDanSo(hangDonVi);
    }

    /**
     * Cập nhật lời chào theo giờ hiện tại của hệ thống
     */
    function capNhatLoiChao(gio) {
        if (gio < 12) {
            loiChao.textContent = "Chào buổi sáng";
        } else if (gio <= 17) {
            loiChao.textContent = "Chào buổi chiều";
        } else {
            loiChao.textContent = "Chào buổi tối";
        }
    }

    /**
     * Hàm cập nhật đồng hồ thời gian thực và lời chào
     */
    function capNhat() {
        const bayGio = new Date();
        const gio = bayGio.getHours();
        const phut = bayGio.getMinutes();
        const giay = bayGio.getSeconds();

        capNhatCapSo(gio, gioChuc, gioDonVi);
        capNhatCapSo(phut, phutChuc, phutDonVi);
        capNhatCapSo(giay, giayChuc, giayDonVi);
        capNhatLoiChao(gio);
    }

    // Chạy ngay lần đầu khi trang vừa tải xong (không phải chờ 1 giây đầu tiên)
    capNhat();

    // Tự động cập nhật đồng hồ mỗi giây (1000ms)
    setInterval(capNhat, 1000);
});
