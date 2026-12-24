let congViec = [
  { ten: "Đọc chương HTML5 cơ bản", done: true },
  { ten: "Làm bài tập CSS Grid", done: false },
  { ten: "Quay video OBS nộp bài", done: false }
];

const form = document.getElementById("thanh-nhap");
const oNhap = document.getElementById("o-nhap");
const danhSach = document.getElementById("danh-sach");
const chanTrang = document.getElementById("chan-trang");

// Vẽ lại danh sách từ mảng congViec
function hienThi() {
  danhSach.innerHTML = "";

  congViec.forEach((viec, viTri) => {
    const li = document.createElement("li");
    li.className = viec.done ? "done" : "";

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const ten = document.createElement("span");
    ten.className = "ten-viec";
    ten.textContent = viec.ten; // dùng textContent để không bị chèn mã HTML

    const nutXoa = document.createElement("button");
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    // Bấm vào dòng: đổi trạng thái hoàn thành
    li.addEventListener("click", () => {
      viec.done = !viec.done;
      hienThi();
    });

    // Bấm nút Xoá: không làm đổi trạng thái của dòng
    nutXoa.addEventListener("click", (e) => {
      e.stopPropagation();
      congViec.splice(viTri, 1);
      hienThi();
    });

    li.append(oKiem, ten, nutXoa);
    danhSach.appendChild(li);
  });

  const conLai = congViec.filter((viec) => !viec.done).length;
  chanTrang.textContent = `Còn ${conLai} việc chưa hoàn thành`;
}

// Thêm việc mới (bấm nút Thêm hoặc nhấn Enter)
form.addEventListener("submit", (e) => {
  e.preventDefault(); // không tải lại trang
  const ten = oNhap.value.trim();
  if (ten === "") return;
  congViec.push({ ten: ten, done: false });
  oNhap.value = "";
  hienThi();
});

hienThi();