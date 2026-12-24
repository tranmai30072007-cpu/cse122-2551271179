# Bài 23: Thư viện ảnh – Hiệu ứng Hover

## 1. Giới thiệu
Xây dựng trang thư viện ảnh giới thiệu 6 địa danh nổi bật của Việt Nam. Các hình ảnh được sắp xếp theo dạng lưới 3 cột; khi rê chuột lên ảnh, hình được phóng to và phần chú thích hiển thị ở lớp phủ phía dưới.

## 2. Chức năng
- Hiển thị tiêu đề “Thư viện ảnh — Hiệu ứng Hover” và đoạn mô tả hướng dẫn.
- Trình bày 6 hình ảnh theo bố cục CSS Grid gồm 3 cột.
- Mỗi ảnh có chú thích tên địa danh.
- Khi rê chuột lên ảnh, ảnh được phóng to bằng hiệu ứng `transform: scale()`.
- Giữ ảnh phóng to bên trong khung nhờ `overflow: hidden`.
- Hiển thị lớp phủ chú thích với nền gradient tối ở cạnh dưới ảnh.
- Sử dụng `object-fit: cover` để ảnh vừa khung mà không méo tỷ lệ.

## 3. Công nghệ sử dụng
- HTML5: Sử dụng `main`, `figure`, `img` và `figcaption` để tạo thư viện ảnh có ngữ nghĩa.
- CSS3: Tạo bố cục Grid, hiệu ứng hover, transform, transition, gradient và đổ bóng.
- JPG: Sử dụng 6 ảnh địa danh Việt Nam làm nội dung thư viện.

## 4. Cấu trúc thư mục
    ex23/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   ├── 1-vinh-ha-long.jpg
    │   ├── 2-son-doong.jpg
    │   ├── 3-thac-ban-gioc.jpg
    │   ├── 4-fansipan.jpg
    │   ├── 5-mekong.jpg
    │   └── 6-phong-nha.jpg
    └── README.md

## 5. Hướng dẫn chạy
1. Mở thư mục `ex23` bằng VS Code.
2. Kiểm tra 6 ảnh JPG trong thư mục `images`.
3. Mở file `index.html` bằng trình duyệt hoặc Live Server.
4. Rê chuột lên từng ảnh để quan sát hiệu ứng phóng to và lớp phủ chú thích.

## 6. Kết quả mong đợi
Trang web hiển thị thư viện gồm 6 ảnh theo bố cục 3 cột. Khi rê chuột lên từng ảnh, ảnh phóng to mượt mà trong khung và chú thích địa danh vẫn hiển thị rõ ràng.

## 7. Ảnh chụp giao diện
Có thể bổ sung ảnh chụp giao diện thực tế tại mục này sau khi hoàn thành.

## 8. Tác giả và liên hệ

- Họ và tên: Trần Thị Mai
- Mã số sinh viên: 2551271179
- Lớp: 67ANM1
- GitHub: https://github.com/tranmai30072007-cpu/cse122-2551271179
