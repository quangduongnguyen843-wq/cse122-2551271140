document.addEventListener("DOMContentLoaded", function () {
    const congGat = document.getElementById("cong-gat");
    const trangThai = document.getElementById("trang-thai");
    const KHOA_LUU_TRU = "che-do-giao-dien";

    /**
     * Cập nhật nội dung thông báo trạng thái và thuộc tính aria-pressed
     */
    function capNhatTrangThai() {
        const dangToi = document.body.classList.contains("toi");
        congGat.setAttribute("aria-pressed", String(dangToi));

        if (dangToi) {
            trangThai.textContent = "Đây là giao diện ở chế độ TỐI (đang bật).";
        } else {
            trangThai.textContent = "Đây là giao diện ở chế độ SÁNG (đang bật).";
        }
    }

    // Khôi phục chế độ đã lưu (nếu có) hoặc theo cài đặt hệ thống
    const cheDoDaLuu = localStorage.getItem(KHOA_LUU_TRU);
    if (cheDoDaLuu === "toi") {
        document.body.classList.add("toi");
    } else if (
        cheDoDaLuu === null &&
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
        document.body.classList.add("toi");
    }
    capNhatTrangThai();

    // Lắng nghe sự kiện bấm nút gạt chuyển đổi Sáng / Tối
    congGat.addEventListener("click", function () {
        document.body.classList.toggle("toi");
        const dangToi = document.body.classList.contains("toi");
        localStorage.setItem(KHOA_LUU_TRU, dangToi ? "toi" : "sang");
        capNhatTrangThai();
    });
});
