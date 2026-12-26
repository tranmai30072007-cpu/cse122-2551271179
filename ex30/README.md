# Bài tập 30: Bảng điều khiển quản trị CSE.TLU Admin

## 1. Giới thiệu
Xây dựng giao diện bảng điều khiển quản trị học phần Web bằng HTML, CSS và Bootstrap 6. Trang cung cấp khu vực điều hướng, các thẻ thống kê và danh sách tiến độ học tập theo chương.

## 2. Ảnh giới thiệu
![Giao diện bảng điều khiển CSE.TLU Admin](images/giao-dien-ex30.png)

*Hình 1. Giao diện bảng điều khiển quản trị.*

## 3. Chức năng và thành phần giao diện
### Thanh điều hướng bên
- Hiển thị thương hiệu CSE.TLU Admin.
- Có các mục Tổng quan, Sinh viên, Bài tập và Báo cáo.
- Khi nhấn một mục, mục đó được tô sáng để thể hiện trạng thái đang chọn.

### Các thẻ thống kê
Hiển thị bốn chỉ số mẫu:
- Sinh viên: 128.
- Đã nộp: 96.
- Chưa nộp: 32.
- Điểm trung bình: 7.8.

Mỗi thẻ có thanh tiến độ minh họa.

### Tiến độ theo chương
- Chương 1: HTML5 Cơ bản.
- Chương 2: JavaScript DOM.
- Chương 3: CSS3 Hiện đại.
- Chương 4: Bootstrap 6.
- Mỗi chương có nhãn trạng thái và phần trăm tiến độ.

## 4. Yêu cầu giao diện
- Sử dụng bố cục Sidebar kết hợp khu vực nội dung chính.
- Các thẻ thống kê được sắp xếp theo Grid.
- Sử dụng Progress Bar để minh họa tỷ lệ.
- Sử dụng List Group để trình bày tiến độ theo chương.
- Giao diện có khoảng cách và màu sắc phân biệt các trạng thái.

## 5. Công nghệ sử dụng
- **HTML5:** Xây dựng cấu trúc bảng điều khiển và điều hướng.
- **CSS3:** Tùy chỉnh giao diện trong `css/style.css`.
- **Bootstrap 6:** Sử dụng Grid, Card, Progress và List Group.
- **JavaScript:** Xử lý trạng thái chọn mục trong Sidebar.

## 6. Cấu trúc thư mục
```text
ex30/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── giao-dien-ex30.png
└── README.md
```

## 7. Cách chạy
1. Mở thư mục `ex30` bằng Visual Studio Code.
2. Mở `index.html` bằng Live Server hoặc trình duyệt.
3. Chọn các mục trên Sidebar để kiểm tra trạng thái điều hướng.

## 8. Kết quả mong đợi
Trang hiển thị bảng điều khiển quản trị gồm Sidebar, bốn thẻ thống kê có thanh tiến độ và danh sách tiến độ theo chương. Các mục Sidebar thay đổi trạng thái nổi bật khi được chọn. Các số liệu đang sử dụng là dữ liệu mẫu phục vụ minh họa giao diện.

## 9. Tác giả
- **Họ và tên:** Trần Thị Mai
- **Mã sinh viên:** 2551271179
- **Lớp:** 67ANM1
