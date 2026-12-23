document.addEventListener("DOMContentLoaded", function () {
    const frmClb = document.getElementById("frmClb");
    const hoTenInput = document.getElementById("hoTen");
    const maSvInput = document.getElementById("maSv");
    const lopSelect = document.getElementById("lop");
    const ketQuaEl = document.getElementById("ketQua");

    // 4. Xử lý khi gửi biểu mẫu
    frmClb.addEventListener("submit", function (e) {
        e.preventDefault();

        if (!frmClb.checkValidity()) {
            frmClb.reportValidity();
            return;
        }

        const hoTen = hoTenInput.value.trim();
        const maSv = maSvInput.value.trim();
        const lop = lopSelect.value;
        const kyNangChon = frmClb.querySelector('input[name="kn"]:checked');
        const kyNang = kyNangChon ? kyNangChon.value : "";

        ketQuaEl.textContent =
            "Đăng ký thành công: " +
            hoTen +
            " (" +
            maSv +
            " - " +
            lop +
            ") | Kỹ năng: " +
            kyNang;

        ketQuaEl.classList.remove("d-none");
    });

    // Khi bấm "Nhập lại", ẩn lại hộp thông báo kết quả
    frmClb.addEventListener("reset", function () {
        ketQuaEl.classList.add("d-none");
        ketQuaEl.textContent = "";
    });
});
