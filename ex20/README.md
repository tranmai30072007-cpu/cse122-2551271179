# Bài 20: Phòng thí nghiệm hiệu ứng ảnh

## 1. Giới thiệu
Xây dựng trang web thử nghiệm các hiệu ứng hình ảnh bằng CSS và SVG. Người dùng có thể chọn các nút hiệu ứng để thay đổi cách hiển thị ảnh hoa hồng ngay trên trang.

## 2. Chức năng
- Hiển thị ảnh hoa hồng từ file `images/hoahong.gif`.
- Cung cấp 13 lựa chọn hiệu ứng: Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask và Alpha.
- Khi nhấn một nút, hiệu ứng tương ứng được áp dụng lên ảnh.
- Nút đang được chọn được làm nổi bật.
- Sử dụng bộ lọc SVG `feTurbulence` và `feDisplacementMap` để tạo hiệu ứng gợn sóng.
- Có hiệu ứng chuyển đổi mượt khi thay đổi bộ lọc hoặc biến đổi ảnh.

## 3. Công nghệ sử dụng
- HTML5: Tạo vùng hiển thị ảnh và các nút lựa chọn hiệu ứng.
- CSS3: Sử dụng `filter`, `transform`, `transition` và các lớp CSS để tạo hiệu ứng.
- SVG: Định nghĩa bộ lọc gợn sóng bằng `feTurbulence` và `feDisplacementMap`.
- JavaScript: Bắt sự kiện nhấn nút, cập nhật nút đang chọn và thay đổi class của ảnh.

## 4. Cấu trúc thư mục
    ex20/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── images/
    │   └── hoahong.gif
    └── README.md

## 5. Hướng dẫn chạy
1. Mở thư mục `ex20` bằng VS Code.
2. Kiểm tra ảnh `hoahong.gif` nằm trong thư mục `images`.
3. Mở `index.html` bằng trình duyệt hoặc Live Server.
4. Nhấn lần lượt các nút hiệu ứng để xem ảnh thay đổi.

## 6. Kết quả mong đợi
Trang web hiển thị ảnh hoa hồng và các nút hiệu ứng. Khi chọn từng nút, ảnh thay đổi theo hiệu ứng tương ứng và nút đang chọn được đánh dấu.

## 7. Ảnh chụp giao diện
Có thể bổ sung ảnh chụp giao diện thực tế tại mục này sau khi hoàn thành.

## 8. Tác giả và liên hệ

- Họ và tên: Trần Thị Mai
- Mã số sinh viên: 2551271179
- Lớp: 67ANM1
- GitHub: https://github.com/tranmai30072007-cpu/cse122-2551271179
