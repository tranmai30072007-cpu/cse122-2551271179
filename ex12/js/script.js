const oNgay = document.getElementById("ngay");
const oThang = document.getElementById("thang");
const oNam = document.getElementById("nam");

function inLich(ngay, thang, nam) {
  const date = new Date(nam, thang - 1, ngay); // tháng đếm từ 0

  // Ngày không tồn tại (ví dụ 31/02) sẽ bị Date đẩy sang tháng sau
  if (date.getDate() !== ngay || date.getMonth() !== thang - 1) {
    alert("Ngày này không tồn tại, bạn kiểm tra lại nhé.");
    return;
  }

  const thu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(date);

  document.querySelector(".nam").textContent = nam;
  document.querySelector(".thang").textContent = "Tháng " + thang;
  document.querySelector(".ngay").textContent = ngay;
  document.querySelector(".thu").textContent = thu;
}

function chaoTheoGio() {
  const gio = new Date().getHours();
  let loiChao = "Chào buổi tối!";
  if (gio < 12) loiChao = "Chào buổi sáng!";
  else if (gio < 18) loiChao = "Chào buổi chiều!";
  document.getElementById("loi-chao").textContent = loiChao;
}

document.getElementById("form-lich").addEventListener("submit", function (event) {
  event.preventDefault(); // không tải lại trang
  inLich(Number(oNgay.value), Number(oThang.value), Number(oNam.value));
});

// Khi mở trang: hiển thị ngày hôm nay
const homNay = new Date();
oNgay.value = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value = homNay.getFullYear();
inLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
chaoTheoGio();