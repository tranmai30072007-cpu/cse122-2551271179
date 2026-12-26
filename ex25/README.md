# Bài tập 25: Trang du lịch với Navbar & Grid (Bootstrap 6)

## 1. Giới thiệu

Xây dựng trang web giới thiệu các địa điểm du lịch Việt Nam cho CSE.TLU Travel bằng HTML, CSS và Bootstrap 6.

Trang web sử dụng thanh điều hướng Navbar, khối giới thiệu Hero và hệ thống thẻ Card để trình bày các địa điểm du lịch. Giao diện được thiết kế Responsive, hỗ trợ nhiều kích thước màn hình.

## 2. Ảnh giới thiệu

![Giao diện trang du lịch CSE.TLU Travel](images/demo.png)

*Hình 1. Giao diện trang du lịch với Bootstrap Navbar và Grid.*

## 3. Chức năng và thành phần giao diện

### Thanh điều hướng (Navbar)
- Hiển thị thương hiệu CSE.TLU Travel.
- Có các liên kết: Trang chủ, Điểm đến và Liên hệ.
- Sử dụng Bootstrap Navbar.
- Thanh điều hướng có khả năng thu gọn trên màn hình nhỏ.
- Sử dụng breakpoint `navbar-expand-lg`.

### Khối giới thiệu (Hero)
- Tiêu đề chính: "Khám phá Việt Nam".
- Nội dung phụ giới thiệu giao diện sử dụng Bootstrap Navbar và Grid 12 cột.

### Danh sách địa điểm du lịch

Giới thiệu 3 địa điểm:

1. **Vịnh Hạ Long:** Kỳ quan thiên nhiên thế giới với hàng nghìn đảo đá vôi.
2. **Thác Bản Giốc:** Thác nước hùng vĩ bậc nhất vùng biên giới phía Bắc.
3. **Đỉnh Fansipan:** Nóc nhà Đông Dương giữa biển mây Tây Bắc.

Mỗi Card gồm hình ảnh, tên địa điểm, mô tả và nút "Xem thêm".

### Chân trang (Footer)
- Hiển thị thông tin bản quyền.
- Nội dung: © 2026 CSE.TLU - Bootstrap 6.
- Nền đen, chữ sáng và căn giữa.

## 4. Yêu cầu kỹ thuật và thiết kế

- Sử dụng Bootstrap 6 phiên bản `6.0.0-alpha.2`.
- Nạp Bootstrap CSS và JavaScript Bundle thông qua CDN.
- Tệp JavaScript Bootstrap khai báo với `type="module"`.
- Thân trang sử dụng nền xám nhạt với class `bg-1`.
- Navbar sử dụng breakpoint `navbar-expand-lg`.
- Bố cục Card sử dụng Grid 12 cột.
- Sử dụng `row g-7` và `md:col-4` theo đặc tả đề bài.
- Các Card có chiều cao đồng đều.
- Giao diện mục tiêu có độ rộng 1280px.

## 5. Tài nguyên hình ảnh

| STT | Tên file | Nội dung |
|---|---|---|
| 1 | `1-vinh-ha-long.jpg` | Vịnh Hạ Long |
| 2 | `3-thac-ban-gioc.jpg` | Thác Bản Giốc |
| 3 | `4-fansipan.jpg` | Đỉnh Fansipan |
| 4 | `giao-dien-ex25.png` | Ảnh giới thiệu giao diện |

## 6. Công nghệ sử dụng

- **HTML5:** Xây dựng cấu trúc trang web.
- **CSS3:** Tùy chỉnh giao diện và bố cục.
- **Bootstrap 6:** Sử dụng Navbar, Grid, Card và Responsive.
- **JavaScript:** Hỗ trợ các thành phần tương tác của Bootstrap.

## 7. Cấu trúc thư mục

```text
ex25/
│
├── index.html
├── css/
│   └── style.css
│
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   └── giao-dien-ex25.png
│
└── README.md
```

## 8. Cách chạy chương trình

1. Mở thư mục `ex25` bằng Visual Studio Code.
2. Mở file `index.html`.
3. Chạy bằng trình duyệt hoặc tiện ích Live Server.
4. Kiểm tra Navbar, Hero và các Card địa điểm du lịch.
5. Thay đổi kích thước màn hình để kiểm tra Responsive.

## 9. Kết quả mong đợi

Trang web hiển thị giao diện giới thiệu du lịch Việt Nam với thương hiệu CSE.TLU Travel, thanh điều hướng Bootstrap, khối Hero, ba thẻ địa điểm du lịch và Footer. Các thành phần được bố trí hợp lý, hình ảnh hiển thị đầy đủ và giao diện hỗ trợ Responsive.

## 10. Tác giả

- **Họ và tên:** Trần Thị Mai
- **Mã sinh viên:** 2551271179
- **Lớp:** 67ANM1
