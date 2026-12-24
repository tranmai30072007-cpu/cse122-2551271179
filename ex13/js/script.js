const dongHo = document.getElementById("dong-ho");
const loiChao = document.getElementById("loi-chao");

// Đổi một số (0-59) thành 2 thẻ <img>, ví dụ 7 -> 00.gif và 07.gif
function taoAnhSo(so) {
  const chuoi = String(so).padStart(2, "0");
  let html = "";
  for (const chuSo of chuoi) {
    html += `<img src="images/0${chuSo}.gif" alt="${chuSo}">`;
  }
  return html;
}

function layLoiChao(gio) {
  if (gio < 12) return "Chào buổi sáng!";
  if (gio < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const haiCham = '<img src="images/haicham.gif" alt=":">';

  dongHo.innerHTML =
    taoAnhSo(gio) + haiCham +
    taoAnhSo(bayGio.getMinutes()) + haiCham +
    taoAnhSo(bayGio.getSeconds());

  loiChao.textContent = layLoiChao(gio);
}

capNhat();                  // hiện ngay khi mở trang
setInterval(capNhat, 1000); // cập nhật mỗi giây