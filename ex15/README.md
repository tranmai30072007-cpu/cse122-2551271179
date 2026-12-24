# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## 1. Giới thiệu
Xây dựng ứng dụng máy tính bỏ túi đơn giản bằng HTML, CSS và JavaScript. Giao diện mô phỏng máy tính điện tử với màn hình hiển thị biểu thức và kết quả, cùng bàn phím gồm 4 cột. Người dùng có thể nhập biểu thức, thực hiện phép tính và xem kết quả trực tiếp.

## 2. Chức năng
- Hiển thị biểu thức toán học đang nhập trên dòng phía trên.
- Hiển thị kết quả tính toán trên dòng phía dưới.
- Hỗ trợ các chữ số từ 0 đến 9 và dấu thập phân.
- Hỗ trợ các phép toán cộng (+), trừ (−), nhân (×), chia (÷) và phần trăm (%).
- Hỗ trợ dấu ngoặc đơn để nhập biểu thức.
- Nút `C` xóa nội dung và đưa màn hình về trạng thái ban đầu.
- Nút `=` thực hiện tính toán và hiển thị kết quả.
- Nút số 0 được thiết kế chiếm 2 cột trên bàn phím.
- Hỗ trợ thao tác bằng cách nhấn nút trên giao diện hoặc sử dụng bàn phím máy tính.
- Xử lý biểu thức bằng hàm phân tích cú pháp JavaScript, không sử dụng trực tiếp `eval()`.

## 3. Công nghệ sử dụng
- HTML5: Xây dựng vỏ máy tính, màn hình hiển thị và các nút bấm.
- CSS3: Thiết kế giao diện, màu sắc, đổ bóng, bo góc và bố cục bàn phím bằng CSS Grid.
- JavaScript: Lắng nghe sự kiện bấm nút, xây dựng biểu thức, phân tích và tính toán kết quả.

## 4. Cấu trúc thư mục
    ex15/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── README.md

## 5. Hướng dẫn chạy
1. Tải thư mục `ex15` từ GitHub về máy tính.
2. Mở thư mục `ex15` bằng VS Code.
3. Mở file `index.html` bằng trình duyệt hoặc sử dụng Live Server.
4. Nhấn các nút trên máy tính hoặc sử dụng bàn phím để nhập biểu thức.
5. Nhấn `=` để tính kết quả hoặc `C` để xóa nội dung.

Không cần cài đặt thư viện hoặc máy chủ riêng để chạy ứng dụng.

## 6. Kết quả mong đợi
- Giao diện máy tính hiển thị đúng bố cục và màu sắc theo yêu cầu.
- Biểu thức đang nhập và kết quả được hiển thị riêng biệt.
- Các phép tính được thực hiện và trả về kết quả phù hợp.
- Người dùng có thể xóa nội dung và nhập phép tính mới.
- Các thao tác bằng chuột và bàn phím đều được hỗ trợ.

## 7. Ảnh chụp giao diện
Có thể bổ sung ảnh chụp giao diện thực tế của bài làm tại mục này sau khi hoàn thành.

## 8. Tác giả và liên hệ
- Họ và tên: Trần Thị Mai
- Mã số sinh viên: 2551271179
- Lớp: 67ANM1
- GitHub: https://github.com/tranmai30072007-cpu/cse122-2551271179.git
