# Bài 22: Chuyển đổi giao diện Sáng / Tối

## 1. Giới thiệu
Xây dựng trang web minh họa chức năng chuyển đổi giữa chế độ giao diện Sáng và Tối. Màu sắc được quản lý bằng CSS Variables và được thay đổi thông qua class `.toi` trên phần tử `body`.

## 2. Chức năng
- Hiển thị giao diện ở chế độ Sáng khi mở trang.
- Cung cấp nút gạt để chuyển đổi giữa chế độ Sáng và Tối.
- Khi bật chế độ Tối, màu nền, màu chữ, màu thẻ và màu nhấn được thay đổi.
- Cập nhật nội dung thông báo trạng thái theo chế độ đang sử dụng.
- Cập nhật thuộc tính `aria-pressed` của nút gạt.
- Sử dụng hiệu ứng `transition` để màu sắc chuyển đổi mượt mà.

## 3. Công nghệ sử dụng
- HTML5: Xây dựng thanh tiêu đề, nút gạt, các thẻ nội dung và thông báo trạng thái.
- CSS3: Khai báo CSS Variables trong `:root`, ghi đè biến màu khi `body.toi`, tạo nút gạt và hiệu ứng chuyển màu.
- JavaScript: Lắng nghe sự kiện click, bật/tắt class `.toi` và cập nhật trạng thái giao diện.

## 4. Cấu trúc thư mục
    ex22/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── README.md

## 5. Hướng dẫn chạy
1. Mở thư mục `ex22` bằng VS Code.
2. Mở file `index.html` bằng trình duyệt hoặc Live Server.
3. Nhấn nút gạt ở thanh tiêu đề để chuyển đổi chế độ Sáng / Tối.
4. Quan sát màu sắc và thông báo trạng thái thay đổi.

## 6. Kết quả mong đợi
Giao diện có thể chuyển đổi qua lại giữa chế độ Sáng và Tối. Các thành phần thay đổi màu theo CSS Variables và có hiệu ứng chuyển đổi mượt.

## 7. Ảnh chụp giao diện
Có thể bổ sung ảnh chụp giao diện ở cả hai chế độ Sáng và Tối tại mục này sau khi hoàn thành.

## 8. Tác giả và liên hệ

- Họ và tên: Trần Thị Mai
- Mã số sinh viên: 2551271179
- Lớp: 67ANM1
- GitHub: https://github.com/tranmai30072007-cpu/cse122-2551271179
