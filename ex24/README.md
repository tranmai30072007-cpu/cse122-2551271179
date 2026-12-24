# Bài 24: Bảng giá khóa học

## 1. Giới thiệu
Xây dựng trang web hiển thị bảng giá các gói khóa học. Giao diện gồm ba thẻ gói dịch vụ Starter, Pro và Team, được trình bày cạnh nhau bằng CSS Grid. Gói Pro được làm nổi bật để thu hút sự chú ý của người xem.

## 2. Nội dung và thành phần giao diện

- Tiêu đề chính: “Bảng giá khóa học”.
- Đoạn mô tả ngắn: “Chọn gói phù hợp — hiệu ứng chuyển động và làm nổi bật gói phổ biến”.
- **Gói Starter – Cơ bản:** Miễn phí, gồm 12 bài HTML/CSS, video hướng dẫn và hỗ trợ qua email.
- **Gói Pro – Phổ biến nhất:** 499k/tháng, gồm 30 bài HTML/CSS/JS, Bootstrap 6, chấm bài và phản hồi, hỗ trợ 1-1.
- **Gói Team – Nâng cao:** 1.2 triệu/tháng, gồm quyền lợi gói Pro, dự án nhóm và mentor riêng.
- Mỗi thẻ có nhãn gói, tên, giá, danh sách quyền lợi và nút thao tác.
- Thẻ Pro được nhấn mạnh bằng viền tím, bóng đổ và vị trí nâng cao hơn hai thẻ còn lại.
- Các thẻ có hiệu ứng chuyển động khi tương tác; nút có hiệu ứng hover.

## 3. Công nghệ sử dụng

- **HTML5:** Xây dựng cấu trúc trang, tiêu đề, các thẻ gói khóa học, danh sách quyền lợi và nút thao tác.
- **CSS3:** Thiết kế giao diện, màu nền gradient, CSS Grid, Flexbox, bo góc, đổ bóng, transition và hiệu ứng hover.
- **Responsive Design:** Sử dụng media query để chuyển bố cục từ 3 cột sang 1 cột khi màn hình có chiều rộng không quá 768px.

## 4. Cấu trúc thư mục

    ex24/
    ├── index.html
    ├── css/
    │   └── style.css
    └── README.md

## 5. Hướng dẫn chạy

1. Mở thư mục `ex24` bằng VS Code.
2. Mở file `index.html`.
3. Chạy trực tiếp bằng trình duyệt hoặc sử dụng tiện ích Live Server.
4. Quan sát ba gói khóa học và thay đổi kích thước cửa sổ trình duyệt để kiểm tra giao diện responsive.

Không cần cài đặt thư viện hoặc máy chủ riêng để chạy trang web.

## 6. Kết quả mong đợi

- Hiển thị đầy đủ ba thẻ giá Starter, Pro và Team.
- Các thẻ được sắp xếp thành 3 cột trên màn hình rộng.
- Gói Pro được làm nổi bật bằng viền, bóng đổ và hiệu ứng nâng thẻ.
- Các nút có hiệu ứng hover.
- Trên màn hình nhỏ, các thẻ chuyển thành bố cục một cột và thẻ Pro không còn bị nâng lên.

## 7. Ảnh chụp giao diện

Có thể bổ sung ảnh chụp giao diện thực tế của bài làm tại mục này sau khi hoàn thành.

## 8. Tác giả và liên hệ

- Họ và tên: Trần Thị Mai
- Mã số sinh viên: 2551271179
- Lớp: 67ANM1
- GitHub: https://github.com/tranmai30072007-cpu/cse122-2551271179.git
