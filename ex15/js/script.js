document.addEventListener("DOMContentLoaded", function () {
    const manHinhPhepTinh = document.getElementById("phep-tinh");
    const manHinhKetQua = document.getElementById("ket-qua");
    const banPhim = document.getElementById("ban-phim");

    let bieuThuc = "";
    let vuaTinhXong = false;

    const TOAN_TU = ["+", "-", "×", "÷", "%"];

    /**
     * Định dạng biểu thức có khoảng trắng quanh toán tử cho dễ đọc
     */
    function dinhDangHienThi(chuoi) {
        return chuoi
            .replace(/([+×÷%])/g, " $1 ")
            .replace(/(^|[( ])-/g, "$1−")
            .replace(/([0-9)])−/g, "$1 − ")
            .replace(/\s+/g, " ")
            .trim();
    }

    function capNhatManHinh(ketQuaTam) {
        manHinhPhepTinh.textContent = dinhDangHienThi(bieuThuc);
        if (ketQuaTam !== undefined) {
            manHinhKetQua.textContent = ketQuaTam;
        }
    }

    /**
     * Chuyển chuỗi biểu thức thành danh sách token (số, toán tử, ngoặc)
     */
    function tachToken(chuoi) {
        const tokens = [];
        let i = 0;

        while (i < chuoi.length) {
            const kyTu = chuoi[i];

            if (kyTu === " ") {
                i++;
                continue;
            }

            // Số (hoặc dấu '-' âm đứng đầu / sau '(' / sau toán tử)
            const laDauAm =
                kyTu === "-" &&
                (tokens.length === 0 ||
                    tokens[tokens.length - 1] === "(" ||
                    TOAN_TU.includes(tokens[tokens.length - 1]));

            if ((kyTu >= "0" && kyTu <= "9") || kyTu === "." || laDauAm) {
                let so = kyTu;
                i++;
                while (
                    i < chuoi.length &&
                    ((chuoi[i] >= "0" && chuoi[i] <= "9") || chuoi[i] === ".")
                ) {
                    so += chuoi[i];
                    i++;
                }
                const giaTriSo = Number(so);
                if (isNaN(giaTriSo)) {
                    throw new Error("Biểu thức không hợp lệ");
                }
                tokens.push(giaTriSo);
                continue;
            }

            if (TOAN_TU.includes(kyTu) || kyTu === "(" || kyTu === ")") {
                tokens.push(kyTu);
                i++;
                continue;
            }

            throw new Error("Ký tự không hợp lệ");
        }

        return tokens;
    }

    /**
     * Tính giá trị biểu thức an toàn bằng thuật toán Shunting-yard (không dùng eval)
     */
    function tinhBieuThucAnToan(chuoi) {
        if (!chuoi) return 0;

        const tokens = tachToken(chuoi);
        const uuTien = { "+": 1, "-": 1, "×": 2, "÷": 2, "%": 2 };
        const hangDoiHauTo = [];
        const nganXepToanTu = [];

        for (const token of tokens) {
            if (typeof token === "number") {
                hangDoiHauTo.push(token);
            } else if (token === "(") {
                nganXepToanTu.push(token);
            } else if (token === ")") {
                while (
                    nganXepToanTu.length > 0 &&
                    nganXepToanTu[nganXepToanTu.length - 1] !== "("
                ) {
                    hangDoiHauTo.push(nganXepToanTu.pop());
                }
                if (nganXepToanTu.length === 0) {
                    throw new Error("Thiếu ngoặc mở");
                }
                nganXepToanTu.pop();
            } else if (TOAN_TU.includes(token)) {
                while (
                    nganXepToanTu.length > 0 &&
                    nganXepToanTu[nganXepToanTu.length - 1] !== "(" &&
                    uuTien[nganXepToanTu[nganXepToanTu.length - 1]] >= uuTien[token]
                ) {
                    hangDoiHauTo.push(nganXepToanTu.pop());
                }
                nganXepToanTu.push(token);
            }
        }

        while (nganXepToanTu.length > 0) {
            const top = nganXepToanTu.pop();
            if (top === "(") {
                throw new Error("Thiếu ngoặc đóng");
            }
            hangDoiHauTo.push(top);
        }

        const nganXepGiaTri = [];
        for (const item of hangDoiHauTo) {
            if (typeof item === "number") {
                nganXepGiaTri.push(item);
            } else {
                if (nganXepGiaTri.length < 2) {
                    throw new Error("Biểu thức thiếu toán hạng");
                }
                const b = nganXepGiaTri.pop();
                const a = nganXepGiaTri.pop();

                switch (item) {
                    case "+":
                        nganXepGiaTri.push(a + b);
                        break;
                    case "-":
                        nganXepGiaTri.push(a - b);
                        break;
                    case "×":
                        nganXepGiaTri.push(a * b);
                        break;
                    case "÷":
                        if (b === 0) throw new Error("Lỗi chia 0");
                        nganXepGiaTri.push(a / b);
                        break;
                    case "%":
                        if (b === 0) throw new Error("Lỗi chia 0");
                        nganXepGiaTri.push(a % b);
                        break;
                }
            }
        }

        if (nganXepGiaTri.length !== 1) {
            throw new Error("Biểu thức không hợp lệ");
        }

        // Làm tròn sai số dấu phẩy động (ví dụ 0.1 + 0.2)
        return Math.round(nganXepGiaTri[0] * 1e10) / 1e10;
    }

    /**
     * Xử lý thêm ký tự số, dấu chấm hoặc toán tử vào biểu thức
     */
    function themGiaTri(giaTri) {
        const laToanTu = TOAN_TU.includes(giaTri);

        if (vuaTinhXong) {
            if (laToanTu) {
                // Nếu vừa bấm '=' và tiếp tục bấm toán tử thì lấy kết quả cũ tính tiếp
                const ketQuaCu = manHinhKetQua.textContent;
                bieuThuc = ketQuaCu.startsWith("Lỗi") ? "" : ketQuaCu;
            } else {
                bieuThuc = "";
            }
            vuaTinhXong = false;
        }

        const kyTuCuoi = bieuThuc.slice(-1);

        // Ngăn nhập 2 dấu '.' trong cùng một số
        if (giaTri === ".") {
            const phanSoHienTai = bieuThuc.split(/[+\-×÷%()]/).pop();
            if (phanSoHienTai.includes(".")) return;
            if (bieuThuc === "" || TOAN_TU.includes(kyTuCuoi) || kyTuCuoi === "(") {
                bieuThuc += "0.";
                capNhatManHinh();
                return;
            }
        }

        // Xử lý khi nhập toán tử liên tiếp
        if (laToanTu) {
            if (bieuThuc === "" && giaTri !== "-") return;
            if (TOAN_TU.includes(kyTuCuoi)) {
                bieuThuc = bieuThuc.slice(0, -1) + giaTri;
                capNhatManHinh();
                return;
            }
            if (kyTuCuoi === "(" && giaTri !== "-") return;
        }

        // Nếu đứng sau ')' mà bấm số thì tự chèn dấu nhân '×'
        if (kyTuCuoi === ")" && !laToanTu && giaTri !== ")") {
            bieuThuc += "×";
        }

        bieuThuc += giaTri;
        capNhatManHinh();
    }

    /**
     * Xử lý nút ngoặc thông minh ( )
     */
    function xuLyNgoac() {
        if (vuaTinhXong) {
            bieuThuc = "";
            vuaTinhXong = false;
        }

        const soNgoacMo = (bieuThuc.match(/\(/g) || []).length;
        const soNgoacDong = (bieuThuc.match(/\)/g) || []).length;
        const kyTuCuoi = bieuThuc.slice(-1);

        if (
            soNgoacMo > soNgoacDong &&
            kyTuCuoi !== "(" &&
            !TOAN_TU.includes(kyTuCuoi) &&
            kyTuCuoi !== ""
        ) {
            bieuThuc += ")";
        } else {
            if (kyTuCuoi !== "" && !TOAN_TU.includes(kyTuCuoi) && kyTuCuoi !== "(") {
                bieuThuc += "×(";
            } else {
                bieuThuc += "(";
            }
        }
        capNhatManHinh();
    }

    function xoaTatCa() {
        bieuThuc = "";
        vuaTinhXong = false;
        capNhatManHinh("0");
    }

    function tinhKetQua() {
        if (!bieuThuc) return;
        try {
            const ketQua = tinhBieuThucAnToan(bieuThuc);
            capNhatManHinh(String(ketQua));
        } catch (err) {
            capNhatManHinh(err.message || "Lỗi");
        }
        vuaTinhXong = true;
    }

    // Lắng nghe sự kiện click trên bàn phím máy tính
    banPhim.addEventListener("click", function (event) {
        const nut = event.target.closest("button");
        if (!nut) return;

        const hanhDong = nut.dataset.hanhDong;
        const giaTri = nut.dataset.giaTri;

        if (hanhDong === "xoa") {
            xoaTatCa();
        } else if (hanhDong === "ngoac") {
            xuLyNgoac();
        } else if (hanhDong === "bang") {
            tinhKetQua();
        } else if (giaTri !== undefined) {
            themGiaTri(giaTri);
        }
    });

    // Hỗ trợ nhập liệu trực tiếp từ bàn phím vật lý
    document.addEventListener("keydown", function (event) {
        const phim = event.key;

        if ((phim >= "0" && phim <= "9") || phim === "." || phim === "+" || phim === "-" || phim === "%" || phim === "(" || phim === ")") {
            themGiaTri(phim);
        } else if (phim === "*") {
            themGiaTri("×");
        } else if (phim === "/") {
            event.preventDefault();
            themGiaTri("÷");
        } else if (phim === "Enter" || phim === "=") {
            event.preventDefault();
            tinhKetQua();
        } else if (phim === "Backspace") {
            if (!vuaTinhXong && bieuThuc.length > 0) {
                bieuThuc = bieuThuc.slice(0, -1);
                capNhatManHinh();
            }
        } else if (phim === "Escape" || phim.toLowerCase() === "c") {
            xoaTatCa();
        }
    });
});
