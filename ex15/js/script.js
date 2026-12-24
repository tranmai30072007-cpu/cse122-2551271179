const manPhepTinh = document.getElementById("phep-tinh");
const manKetQua = document.getElementById("ket-qua");

let bieuThuc = "";
let daTinh = false; // vừa bấm "=" hay chưa

// ===== Tính biểu thức mà không dùng eval() =====
function tinh(chuoi) {
  const token = chuoi.match(/\d+(\.\d*)?(e[+-]?\d+)?|\.\d+|[+−\-×÷%()]/g) || [];
  let i = 0;

  // Cộng, trừ
  function tong() {
    let kq = tich();
    while (["+", "−", "-"].includes(token[i])) {
      const dau = token[i++];
      const so = tich();
      kq = dau === "+" ? kq + so : kq - so;
    }
    return kq;
  }

  // Nhân, chia (ưu tiên hơn cộng, trừ)
  function tich() {
    let kq = giaTri();
    while (token[i] === "×" || token[i] === "÷") {
      const dau = token[i++];
      const so = giaTri();
      kq = dau === "×" ? kq * so : kq / so;
    }
    return kq;
  }

  // Một số, số âm, hoặc cụm trong ngoặc; kèm % nếu có
  function giaTri() {
    const t = token[i++];
    if (t === "−" || t === "-") return -giaTri();
    let kq;
    if (t === "(") {
      kq = tong();
      if (token[i] === ")") i++; // tự đóng ngoặc nếu thiếu
    } else {
      kq = Number(t);
    }
    while (token[i] === "%") {
      kq /= 100;
      i++;
    }
    return kq;
  }

  const ketQua = tong();
  if (i < token.length || !Number.isFinite(ketQua)) return "Lỗi";
  return String(parseFloat(ketQua.toPrecision(12)));
}

// ===== Xử lý khi bấm phím =====
function bamPhim(phim) {
  if (phim === "C") {
    bieuThuc = "";
    daTinh = false;
    manKetQua.textContent = "0";
  } else if (phim === "=") {
    if (bieuThuc === "") return;
    manKetQua.textContent = tinh(bieuThuc);
    daTinh = true;
    return;
  } else {
    if (daTinh) {
      // Bấm phép tính thì tính tiếp từ kết quả, bấm số thì làm phép mới
      const tiepTuc = "+−×÷%".includes(phim) && manKetQua.textContent !== "Lỗi";
      bieuThuc = tiepTuc ? manKetQua.textContent : "";
      daTinh = false;
    }
    themKyTu(phim);
  }
  hienThi();
}

function themKyTu(phim) {
  const cuoi = bieuThuc.slice(-1);
  const hetSo = /[\d.)%]/.test(cuoi); // đã gõ xong một giá trị

  if (phim === "()") {
    const soMo = bieuThuc.split("(").length;
    const soDong = bieuThuc.split(")").length;
    if (soMo > soDong && hetSo) bieuThuc += ")";
    else bieuThuc += hetSo ? "×(" : "(";
  } else if (/\d/.test(phim)) {
    bieuThuc += (cuoi === ")" || cuoi === "%" ? "×" : "") + phim;
  } else if (phim === ".") {
    const soDangGo = bieuThuc.match(/[\d.]*$/)[0];
    if (soDangGo.includes(".")) return;
    if (cuoi === ")" || cuoi === "%") bieuThuc += "×";
    bieuThuc += soDangGo === "" ? "0." : ".";
  } else if (phim === "%") {
    if (hetSo) bieuThuc += "%";
  } else { // + − × ÷
    const goc = bieuThuc.replace(/[+−×÷]+$/, ""); // thay phép tính vừa gõ
    if (goc === "" || goc.endsWith("(")) {
      if (phim === "−") bieuThuc = goc + "−"; // số âm
    } else {
      bieuThuc = goc + phim;
    }
  }
}

function hienThi() {
  // Thêm khoảng trắng quanh phép tính: 12 + 8 × 3
  manPhepTinh.textContent = bieuThuc.replace(/(?<=[\d.)%])[+−\-×÷]/g, " $& ");
}

// Bấm bằng chuột
document.getElementById("luoi-phim").addEventListener("click", (e) => {
  const nut = e.target.closest("button");
  if (nut) bamPhim(nut.dataset.phim);
});

// Bấm bằng bàn phím máy tính
const doiPhim = { "*": "×", "/": "÷", "-": "−", "Enter": "=", "Escape": "C", "(": "()", ")": "()" };

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const phim = doiPhim[e.key] || e.key;
  if (/^(\d|[.+−×÷%=C]|\(\))$/.test(phim)) {
    e.preventDefault();
    bamPhim(phim);
  }
});