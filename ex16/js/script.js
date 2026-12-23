document.addEventListener("DOMContentLoaded", function () {
    const formThemViec = document.getElementById("form-them-viec");
    const inputNhapViec = document.getElementById("nhap-viec");
    const danhSachEl = document.getElementById("danh-sach-viec");
    const thongKeEl = document.getElementById("thong-ke");

    // Mảng trạng thái công việc khởi tạo theo giao diện mẫu
    let danhSachCongViec = [
        { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
        { id: 2, ten: "Làm bài tập CSS Grid", done: false },
        { id: 3, ten: "Quay video OBS nộp bài", done: false }
    ];

    let maTiepTheo = 4;

    /**
     * Tự động đếm số việc chưa hoàn thành và cập nhật chân danh sách
     */
    function capNhatThongKe() {
        const soViecChuaXong = danhSachCongViec.filter(function (viec) {
            return !viec.done;
        }).length;

        thongKeEl.textContent = "Còn " + soViecChuaXong + " việc chưa hoàn thành";
    }

    /**
     * Kết xuất toàn bộ danh sách công việc ra thẻ <ul>
     */
    function hienThiDanhSach() {
        danhSachEl.innerHTML = "";

        danhSachCongViec.forEach(function (viec) {
            const li = document.createElement("li");
            if (viec.done) {
                li.classList.add("done");
            }
            li.dataset.id = viec.id;

            const oKiem = document.createElement("span");
            oKiem.className = "o-kiem";
            oKiem.setAttribute("aria-hidden", "true");

            const tenViec = document.createElement("span");
            tenViec.className = "ten-viec";
            tenViec.textContent = viec.ten;

            const nutXoa = document.createElement("button");
            nutXoa.type = "button";
            nutXoa.className = "nut-xoa";
            nutXoa.textContent = "Xoá";

            li.appendChild(oKiem);
            li.appendChild(tenViec);
            li.appendChild(nutXoa);
            danhSachEl.appendChild(li);
        });

        capNhatThongKe();
    }

    /**
     * Thêm một công việc mới vào danh sách
     */
    function themCongViec(ten) {
        const tenSach = ten.trim();
        if (!tenSach) {
            inputNhapViec.focus();
            return;
        }

        danhSachCongViec.push({
            id: maTiepTheo++,
            ten: tenSach,
            done: false
        });

        inputNhapViec.value = "";
        inputNhapViec.focus();
        hienThiDanhSach();
    }

    /**
     * Bật / tắt trạng thái hoàn thành của công việc theo id
     */
    function daoTrangThai(id) {
        danhSachCongViec = danhSachCongViec.map(function (viec) {
            if (viec.id === id) {
                return { id: viec.id, ten: viec.ten, done: !viec.done };
            }
            return viec;
        });
        hienThiDanhSach();
    }

    /**
     * Xoá công việc khỏi danh sách theo id
     */
    function xoaCongViec(id) {
        danhSachCongViec = danhSachCongViec.filter(function (viec) {
            return viec.id !== id;
        });
        hienThiDanhSach();
    }

    // Lắng nghe sự kiện submit biểu mẫu (hỗ trợ cả bấm nút Thêm và phím Enter)
    formThemViec.addEventListener("submit", function (event) {
        event.preventDefault();
        themCongViec(inputNhapViec.value);
    });

    // Uỷ quyền sự kiện click trên <ul> để xử lý đánh dấu hoàn thành hoặc xoá
    danhSachEl.addEventListener("click", function (event) {
        const li = event.target.closest("li");
        if (!li) return;

        const id = Number(li.dataset.id);

        if (event.target.closest(".nut-xoa")) {
            xoaCongViec(id);
        } else {
            daoTrangThai(id);
        }
    });

    // Khởi tạo giao diện ban đầu
    hienThiDanhSach();
});
