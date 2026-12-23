document.addEventListener("DOMContentLoaded", function () {
    const formLich = document.getElementById("form-lich");
    const inputNgay = document.getElementById("ngay");
    const inputThang = document.getElementById("thang");
    const inputNam = document.getElementById("nam");

    const hienThiNam = document.getElementById("hien-thi-nam");
    const hienThiThang = document.getElementById("hien-thi-thang");
    const hienThiNgay = document.getElementById("hien-thi-ngay");
    const hienThiThu = document.getElementById("hien-thi-thu");
    const loiChao = document.getElementById("loi-chao");

    // Định dạng thứ trong tuần bằng tiếng Việt
    const dinhDangThu = new Intl.DateTimeFormat("vi-VN", {
        weekday: "long"
    });

    /**
     * Cập nhật lời chào dựa trên giờ thực tế của máy tính.
     */
    function capNhatLoiChao() {
        const gioHienTai = new Date().getHours();

        if (gioHienTai < 12) {
            loiChao.textContent = "Chào buổi sáng!";
        } else if (gioHienTai <= 17) {
            loiChao.textContent = "Chào buổi chiều!";
        } else {
            loiChao.textContent = "Chào buổi tối!";
        }
    }

    /**
     * Kiểm tra ngày/tháng/năm có tồn tại thực tế hay không
     * (tránh trường hợp JS tự cộng dồn như 31/02 -> 03/03).
     */
    function laNgayHopLe(ngay, thang, nam) {
        if (isNaN(ngay) || isNaN(thang) || isNaN(nam)) {
            return false;
        }
        const date = new Date(nam, thang - 1, ngay);
        return (
            date.getFullYear() === nam &&
            date.getMonth() === thang - 1 &&
            date.getDate() === ngay
        );
    }

    /**
     * Cập nhật nội dung tờ lịch bloc theo ngày, tháng, năm truyền vào.
     */
    function inToLich(ngay, thang, nam) {
        const date = new Date(nam, thang - 1, ngay);
        const thuTrongTuan = dinhDangThu.format(date);

        hienThiNam.textContent = nam;
        hienThiThang.textContent = "Tháng " + thang;
        hienThiNgay.textContent = ngay;
        hienThiThu.textContent = thuTrongTuan;
    }

    // Khởi tạo giao diện ban đầu khi mở trang
    capNhatLoiChao();
    inToLich(
        parseInt(inputNgay.value, 10),
        parseInt(inputThang.value, 10),
        parseInt(inputNam.value, 10)
    );

    // Xử lý sự kiện submit biểu mẫu
    formLich.addEventListener("submit", function (event) {
        // Chặn tải lại trang
        event.preventDefault();

        const ngay = parseInt(inputNgay.value, 10);
        const thang = parseInt(inputThang.value, 10);
        const nam = parseInt(inputNam.value, 10);

        if (!laNgayHopLe(ngay, thang, nam)) {
            alert("Ngày tháng năm không hợp lệ! Vui lòng kiểm tra lại.");
            return;
        }

        inToLich(ngay, thang, nam);
        capNhatLoiChao();
    });
});
