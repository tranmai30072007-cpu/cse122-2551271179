const form = document.getElementById("form-dk");
const hoTen = document.getElementById("ho-ten");
const email = document.getElementById("email");
const matKhau = document.getElementById("mat-khau");
const xacNhan = document.getElementById("xac-nhan");

// Tô màu ô nhập và ghi thông báo; loi rỗng nghĩa là hợp lệ
function hienKetQua(input, loi) {
  const thongBao = input.nextElementSibling;
  const trangThai = loi ? "loi" : "ok";
  input.className = trangThai;
  thongBao.className = "tb " + trangThai;
  thongBao.textContent = loi ? "✗ " + loi : "✓ Hợp lệ";
  return !loi;
}

function kiemTraHoTen() {
  const giaTri = hoTen.value.trim();
  let loi = "";
  if (giaTri === "") loi = "Họ và tên không được để trống";
  else if (giaTri.length < 2) loi = "Họ và tên phải có ít nhất 2 ký tự";
  return hienKetQua(hoTen, loi);
}

function kiemTraEmail() {
  const giaTri = email.value.trim();
  const mau = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
  let loi = "";
  if (giaTri === "") loi = "Email không được để trống";
  else if (!giaTri.includes("@")) loi = "Email không hợp lệ (thiếu @)";
  else if (!mau.test(giaTri)) loi = "Email không hợp lệ (kiểm tra lại tên và tên miền)";
  return hienKetQua(email, loi);
}

function kiemTraMatKhau() {
  const loi = matKhau.value.length < 6 ? "Mật khẩu phải có ít nhất 6 ký tự" : "";
  return hienKetQua(matKhau, loi);
}

function kiemTraXacNhan() {
  let loi = "";
  if (xacNhan.value === "") loi = "Vui lòng nhập lại mật khẩu";
  else if (xacNhan.value !== matKhau.value) loi = "Mật khẩu nhập lại không khớp";
  return hienKetQua(xacNhan, loi);
}

hoTen.addEventListener("input", kiemTraHoTen);
email.addEventListener("input", kiemTraEmail);
xacNhan.addEventListener("input", kiemTraXacNhan);
matKhau.addEventListener("input", function () {
  kiemTraMatKhau();
  // Sửa mật khẩu thì so lại ô xác nhận
  if (xacNhan.value !== "") kiemTraXacNhan();
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  // Gọi đủ cả 4 hàm để ô nào sai cũng được báo
  const ketQua = [kiemTraHoTen(), kiemTraEmail(), kiemTraMatKhau(), kiemTraXacNhan()];
  if (ketQua.every(Boolean)) alert("Đăng ký thành công!");
});