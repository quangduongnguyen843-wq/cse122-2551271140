document.addEventListener("DOMContentLoaded", function () {
    // Mảng dữ liệu đối tượng 6 kỳ quan thiên nhiên Việt Nam
    const danhSachKyQuan = [
        {
            soThuTu: 1,
            ten: "Vịnh Hạ Long",
            hinhAnh: "images/1-vinh-ha-long.jpg",
            moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
        },
        {
            soThuTu: 2,
            ten: "Hang Sơn Đoòng",
            hinhAnh: "images/2-son-doong.jpg",
            moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
        },
        {
            soThuTu: 3,
            ten: "Thác Bản Giốc",
            hinhAnh: "images/3-thac-ban-gioc.jpg",
            moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
        },
        {
            soThuTu: 4,
            ten: "Fansipan",
            hinhAnh: "images/4-fansipan.jpg",
            moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
        },
        {
            soThuTu: 5,
            ten: "Đồng bằng sông Cửu Long",
            hinhAnh: "images/5-mekong.jpg",
            moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
        },
        {
            soThuTu: 6,
            ten: "Động Phong Nha",
            hinhAnh: "images/6-phong-nha.jpg",
            moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
        }
    ];

    const luoiKyQuan = document.getElementById("danh-sach-ky-quan");

    /**
     * Kết xuất danh sách thẻ kỳ quan ra giao diện từ mảng dữ liệu
     */
    function ketXuatKyQuan() {
        const html = danhSachKyQuan
            .map(function (kyQuan) {
                return `
                    <article class="the">
                        <img src="${kyQuan.hinhAnh}" alt="${kyQuan.ten}">
                        <div class="noi-dung-the">
                            <h2>${kyQuan.soThuTu}. ${kyQuan.ten}</h2>
                            <p>${kyQuan.moTa}</p>
                        </div>
                    </article>
                `;
            })
            .join("");

        luoiKyQuan.innerHTML = html;
    }

    ketXuatKyQuan();
});
