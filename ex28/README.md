# Bài tập 28: Khám phá điểm đến

## 1. Giới thiệu
Xây dựng trang web giới thiệu các điểm đến du lịch Việt Nam bằng HTML, CSS và Bootstrap 6. Trang sử dụng Carousel để trình chiếu hình ảnh, kết hợp Tabs để phân chia thông tin giới thiệu, lịch trình và chi phí.

## 2. Ảnh giới thiệu
![Giao diện Khám phá điểm đến](images/giao-dien-ex28.png)

*Hình 1. Giao diện trình chiếu các điểm đến du lịch.*

## 3. Chức năng
- Trình chiếu hình ảnh Vịnh Hạ Long, Hang Sơn Đoòng và Thác Bản Giốc.
- Hiển thị tên địa điểm và chú thích trên từng ảnh.
- Có nút chuyển ảnh Trước và Tiếp.
- Có các nút chỉ báo để chọn ảnh trong Carousel.
- Tổ chức nội dung thành ba tab: Giới thiệu, Lịch trình và Chi phí.
- Hiển thị nội dung tương ứng khi người dùng chọn tab.

## 4. Yêu cầu giao diện
- Sử dụng Bootstrap Carousel để trình chiếu ảnh.
- Ảnh hiển thị theo chiều rộng khung, có chú thích phủ trên ảnh.
- Sử dụng Bootstrap Nav Pills và Tabs để chuyển nội dung.
- Bố cục có khoảng cách, bo góc và đổ bóng phù hợp.
- Hỗ trợ hiển thị trên các kích thước màn hình khác nhau.

## 5. Tài nguyên hình ảnh
- `1-vinh-ha-long.jpg`: Vịnh Hạ Long.
- `2-son-doong.jpg`: Hang Sơn Đoòng.
- `3-thac-ban-gioc.jpg`: Thác Bản Giốc.

## 6. Công nghệ sử dụng
- **HTML5:** Xây dựng cấu trúc trang.
- **CSS3:** Tùy chỉnh giao diện trong `css/style.css`.
- **Bootstrap 6:** Sử dụng Carousel, Nav Pills, Tabs và tiện ích bố cục.
- **JavaScript Bootstrap:** Hỗ trợ hoạt động của Carousel và Tabs.

## 7. Cấu trúc thư mục
```text
ex28/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── giao-dien-ex28.png
└── README.md
```

## 8. Cách chạy
1. Mở thư mục `ex28` bằng Visual Studio Code.
2. Mở `index.html` bằng Live Server hoặc trình duyệt.
3. Dùng nút Trước, Tiếp hoặc các chỉ báo để chuyển ảnh.
4. Chọn từng tab để xem giới thiệu, lịch trình và chi phí.

## 9. Kết quả mong đợi
Trang web trình chiếu được hình ảnh các điểm đến và cho phép người dùng chuyển đổi giữa các phần thông tin bằng Tabs.

## 10. Tác giả
- **Họ và tên:** Trần Thị Mai
- **Mã sinh viên:** 2551271179
- **Lớp:** 67ANM1
