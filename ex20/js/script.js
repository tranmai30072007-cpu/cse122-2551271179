const anh = document.getElementById("anh");
const thanhNut = document.getElementById("thanh-nut");

thanhNut.addEventListener("click", (e) => {
  const nut = e.target.closest("button");
  if (!nut) return;

  // Chuyển màu xanh sang nút vừa bấm
  thanhNut.querySelector(".chon").classList.remove("chon");
  nut.classList.add("chon");

  // Đổi hiệu ứng cho ảnh
  anh.className = nut.dataset.hieuUng;
});