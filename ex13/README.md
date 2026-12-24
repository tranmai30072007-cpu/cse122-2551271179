# Bài 13: Đồng hồ điện tử LED 7 thanh

## 1. Giới thiệu
Xây dựng trang web hiển thị đồng hồ điện tử thời gian thực theo định dạng giờ:phút:giây (HH:MM:SS). Đồng hồ sử dụng các tệp ảnh GIF chữ số LED từ 00 đến 09 và ảnh dấu hai chấm nhấp nháy. Trang web đồng thời hiển thị lời chào theo giờ hiện tại của máy tính.

## 2. Chức năng
- Hiển thị đầy đủ 6 chữ số gồm giờ, phút và giây.
- Sử dụng ảnh `00.gif` đến `09.gif` để hiển thị các chữ số.
- Sử dụng ảnh `haicham.gif` làm dấu hai chấm phân cách giờ, phút và giây.
- Tự động hiển thị thời gian ngay khi mở trang.
- Tự động cập nhật đồng hồ sau mỗi giây bằng `setInterval()`.
- Hiển thị lời chào theo thời gian hệ thống:
  - Trước 12 giờ: “Chào buổi sáng!”
  - Từ 12 giờ đến trước 18 giờ: “Chào buổi chiều!”
  - Từ 18 giờ trở đi: “Chào buổi tối!”

## 3. Công nghệ sử dụng
- HTML5: Xây dựng cấu trúc trang và các vùng hiển thị đồng hồ, lời chào.
- CSS3: Định dạng khung đồng hồ nền đen, ảnh chữ số và khung lời chào.
- JavaScript: Lấy thời gian hệ thống, tạo chuỗi ảnh chữ số và cập nhật đồng hồ mỗi giây.
- GIF: Hiển thị các chữ số LED và dấu hai chấm nhấp nháy.

## 4. Cấu trúc thư mục
    ex13/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── images/
    │   ├── 00.gif
    │   ├── 01.gif
    │   ├── 02.gif
    │   ├── 03.gif
    │   ├── 04.gif
    │   ├── 05.gif
    │   ├── 06.gif
    │   ├── 07.gif
    │   ├── 08.gif
    │   ├── 09.gif
    │   └── haicham.gif
    └── README.md

## 5. Hướng dẫn chạy
1. Tải thư mục `ex13` từ GitHub về máy tính.
2. Mở thư mục `ex13` bằng VS Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng Live Server.
4. Quan sát đồng hồ và lời chào được hiển thị tự động.

Không cần cài đặt thư viện hoặc máy chủ riêng để chạy ứng dụng.

## 6. Kết quả mong đợi
- Đồng hồ hiển thị đúng giờ, phút và giây theo thời gian hệ thống.
- Các chữ số được hiển thị bằng ảnh GIF LED.
- Dấu hai chấm nhấp nháy theo ảnh GIF được cung cấp.
- Thời gian tự động cập nhật mỗi giây.
- Lời chào phù hợp với giờ hiện tại.

## 7. Ảnh chụp giao diện
Có thể bổ sung ảnh chụp giao diện thực tế của bài làm tại mục này sau khi hoàn thành và lưu ảnh vào thư mục `images`.

## 8. Tác giả và liên hệ
- Họ và tên: Trần Thị Mai
- Mã số sinh viên: 2551271179
- Lớp: 67ANM1
- GitHub: https://github.com/tranmai30072007-cpu/cse122-2551271179.git
