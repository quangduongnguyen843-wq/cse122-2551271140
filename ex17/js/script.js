document.addEventListener("DOMContentLoaded", function () {
    const formDangKy = document.getElementById("form-dang-ky");
    const inputHoTen = document.getElementById("ho-ten");
    const inputEmail = document.getElementById("email");
    const inputMatKhau = document.getElementById("mat-khau");
    const inputXacNhan = document.getElementById("xac-nhan");

    const tbHoTen = document.getElementById("tb-ho-ten");
    const tbEmail = document.getElementById("tb-email");
    const tbMatKhau = document.getElementById("tb-mat-khau");
    const tbXacNhan = document.getElementById("tb-xac-nhan");
    const ketQuaGui = document.getElementById("ket-qua-gui");

    // Biểu thức chính quy kiểm tra định dạng Email chuẩn
    const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    /**
     * Hiển thị trạng thái hợp lệ hoặc lỗi trực tiếp dưới ô nhập
     */
    function datTrangThai(inputEl, tbEl, hopLe, thongBao) {
        inputEl.classList.remove("ok", "loi");
        tbEl.classList.remove("ok", "loi");

        if (hopLe) {
            inputEl.classList.add("ok");
            tbEl.classList.add("ok");
            tbEl.textContent = "✓ Hợp lệ";
        } else {
            inputEl.classList.add("loi");
            tbEl.classList.add("loi");
            tbEl.textContent = "✗ " + thongBao;
        }
    }

    function kiemTraHoTen() {
        const giaTri = inputHoTen.value.trim();

        if (giaTri === "") {
            datTrangThai(inputHoTen, tbHoTen, false, "Họ và tên không được để trống");
            return false;
        }
        if (giaTri.length < 2) {
            datTrangThai(inputHoTen, tbHoTen, false, "Họ và tên phải có tối thiểu 2 ký tự");
            return false;
        }

        datTrangThai(inputHoTen, tbHoTen, true);
        return true;
    }

    function kiemTraEmail() {
        const giaTri = inputEmail.value.trim();

        if (giaTri === "") {
            datTrangThai(inputEmail, tbEmail, false, "Email không được để trống");
            return false;
        }
        if (!giaTri.includes("@")) {
            datTrangThai(inputEmail, tbEmail, false, "Email không hợp lệ (thiếu ký tự @)");
            return false;
        }
        const phanSauAt = giaTri.split("@")[1];
        if (!phanSauAt || !phanSauAt.includes(".")) {
            datTrangThai(inputEmail, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
            return false;
        }
        if (!REGEX_EMAIL.test(giaTri)) {
            datTrangThai(inputEmail, tbEmail, false, "Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)");
            return false;
        }

        datTrangThai(inputEmail, tbEmail, true);
        return true;
    }

    function kiemTraMatKhau() {
        const giaTri = inputMatKhau.value;

        if (giaTri.length < 6) {
            datTrangThai(inputMatKhau, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
            return false;
        }

        datTrangThai(inputMatKhau, tbMatKhau, true);
        return true;
    }

    function kiemTraXacNhan() {
        const giaTri = inputXacNhan.value;

        if (giaTri === "") {
            datTrangThai(inputXacNhan, tbXacNhan, false, "Vui lòng nhập lại mật khẩu");
            return false;
        }
        if (giaTri !== inputMatKhau.value) {
            datTrangThai(inputXacNhan, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
            return false;
        }

        datTrangThai(inputXacNhan, tbXacNhan, true);
        return true;
    }

    // Kiểm tra trực tiếp khi người dùng gõ sửa (input event)
    inputHoTen.addEventListener("input", function () {
        ketQuaGui.textContent = "";
        kiemTraHoTen();
    });

    inputEmail.addEventListener("input", function () {
        ketQuaGui.textContent = "";
        kiemTraEmail();
    });

    inputMatKhau.addEventListener("input", function () {
        ketQuaGui.textContent = "";
        kiemTraMatKhau();
        // Nếu người dùng đã nhập ô Xác nhận mật khẩu thì kiểm tra lại độ khớp ngay
        if (inputXacNhan.value !== "" || inputXacNhan.classList.contains("loi") || inputXacNhan.classList.contains("ok")) {
            kiemTraXacNhan();
        }
    });

    inputXacNhan.addEventListener("input", function () {
        ketQuaGui.textContent = "";
        kiemTraXacNhan();
    });

    // Kiểm tra toàn bộ khi bấm nút Đăng ký
    formDangKy.addEventListener("submit", function (event) {
        event.preventDefault();

        const hopLeHoTen = kiemTraHoTen();
        const hopLeEmail = kiemTraEmail();
        const hopLeMatKhau = kiemTraMatKhau();
        const hopLeXacNhan = kiemTraXacNhan();

        if (hopLeHoTen && hopLeEmail && hopLeMatKhau && hopLeXacNhan) {
            ketQuaGui.textContent = "✓ Đăng ký tài khoản thành công!";
        } else {
            ketQuaGui.textContent = "";
        }
    });
});
