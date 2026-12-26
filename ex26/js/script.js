const form = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");
const hoTen = document.getElementById("hoTen");
const maSv = document.getElementById("maSv");
const lop = document.getElementById("lop");

function anKetQua() {
  ketQua.classList.add("d-none");
  ketQua.textContent = "";
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Ô chỉ có khoảng trắng cũng tính là chưa nhập
  [hoTen, maSv].forEach(function (o) {
    o.value = o.value.trim();
  });

  // Báo cho trình đọc màn hình ô nào đang sai
  form.querySelectorAll("[required]").forEach(function (o) {
    o.setAttribute("aria-invalid", !o.validity.valid);
  });

  if (!form.checkValidity()) {
    anKetQua();
    form.reportValidity(); // hiện gợi ý ở ô sai đầu tiên
    return;
  }

  const kyNang = form.querySelector('input[name="kn"]:checked').value;
  ketQua.textContent =
    `Đăng ký thành công: ${hoTen.value} (${maSv.value} - ${lop.value}) | Kỹ năng: ${kyNang}`;
  ketQua.classList.remove("d-none");
});

// Sửa dữ liệu thì ẩn thông báo cũ
form.addEventListener("input", function (e) {
  if (e.target.required) {
    e.target.setAttribute("aria-invalid", !e.target.validity.valid);
  }
  anKetQua();
});

// Bấm "Nhập lại"
form.addEventListener("reset", function () {
  anKetQua();
  form.querySelectorAll("[aria-invalid]").forEach(function (o) {
    o.removeAttribute("aria-invalid");
  });
});