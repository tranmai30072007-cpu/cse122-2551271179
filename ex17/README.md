# Bài 17: Form đăng ký tài khoản và kiểm tra dữ liệu

## 1. Giới thiệu
Xây dựng biểu mẫu đăng ký tài khoản bằng HTML, CSS và JavaScript. Dữ liệu được kiểm tra ngay trên trình duyệt trước khi hiển thị thông báo đăng ký thành công.

## 2. Chức năng
- Nhập họ và tên.
- Nhập địa chỉ email và kiểm tra định dạng email.
- Nhập mật khẩu với độ dài tối thiểu 6 ký tự.
- Nhập lại mật khẩu và kiểm tra hai mật khẩu có khớp nhau hay không.
- Kiểm tra dữ liệu khi người dùng nhập và khi nhấn nút “Đăng ký”.
- Hiển thị thông báo lỗi hoặc trạng thái hợp lệ bên dưới từng trường.
- Chỉ hiển thị thông báo “Đăng ký thành công!” khi cả bốn trường đều hợp lệ.

## 3. Công nghệ sử dụng
- HTML5: Xây dựng form, nhãn, ô nhập và nút đăng ký.
- CSS3: Thiết kế biểu mẫu và phân biệt trạng thái hợp lệ, không hợp lệ bằng màu sắc.
- JavaScript: Lắng nghe sự kiện nhập và gửi form, kiểm tra họ tên, email, mật khẩu và xác nhận mật khẩu.

## 4. Cấu trúc thư mục
    ex17/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── README.md

## 5. Hướng dẫn chạy
1. Mở thư mục `ex17` bằng VS Code.
2. Mở file `index.html` bằng trình duyệt hoặc Live Server.
3. Nhập thông tin vào các trường của biểu mẫu.
4. Quan sát thông báo kiểm tra xuất hiện bên dưới từng trường.
5. Nhấn “Đăng ký” để kiểm tra toàn bộ dữ liệu.

## 6. Kết quả mong đợi
Biểu mẫu có thể phát hiện các trường bỏ trống, email không hợp lệ, mật khẩu quá ngắn và mật khẩu xác nhận không trùng khớp. Khi tất cả dữ liệu hợp lệ, trang hiển thị thông báo đăng ký thành công.

## 7. Ảnh chụp giao diện
Có thể bổ sung ảnh chụp giao diện thực tế tại mục này sau khi hoàn thành.

## 8. Tác giả và liên hệ

- Họ và tên: Trần Thị Mai
- Mã số sinh viên: 2551271179
- Lớp: 67ANM1
- GitHub: https://github.com/tranmai30072007-cpu/cse122-2551271179
