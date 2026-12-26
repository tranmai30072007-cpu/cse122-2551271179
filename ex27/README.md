# Bài tập 27: Danh lam thắng cảnh

## 1. Giới thiệu
Xây dựng trang giới thiệu các danh lam thắng cảnh Việt Nam bằng HTML, CSS và Bootstrap 6. Trang trình bày các địa điểm bằng thẻ Card, kết hợp hộp thoại chi tiết và phần thông tin dạng Accordion.

## 2. Ảnh giới thiệu
![Giao diện danh lam thắng cảnh](images/giao-dien-ex27.png)

*Hình 1. Giao diện giới thiệu các danh lam thắng cảnh.*

## 3. Chức năng
- Hiển thị các địa điểm: Hang Sơn Đoòng, Đồng bằng sông Cửu Long và Động Phong Nha.
- Mỗi địa điểm có hình ảnh, tiêu đề, mô tả và nút Chi tiết.
- Nhấn Chi tiết để mở hộp thoại hiển thị lịch trình và giá vé tham khảo.
- Hiển thị nội dung Kinh nghiệm du lịch và Chi phí dự kiến bằng Accordion.
- Hộp thoại có nút đóng.

## 4. Yêu cầu giao diện
- Sử dụng Bootstrap Grid để bố trí ba Card.
- Card có hình ảnh, nội dung và nút thao tác.
- Sử dụng Dialog để trình bày thông tin chi tiết.
- Sử dụng Accordion cho nội dung có thể mở rộng/thu gọn.
- Bố cục có khả năng thích ứng với kích thước màn hình.

## 5. Tài nguyên hình ảnh
- `2-son-doong.jpg`: Hang Sơn Đoòng.
- `5-mekong.jpg`: Đồng bằng sông Cửu Long.
- `6-phong-nha.jpg`: Động Phong Nha.

## 6. Công nghệ sử dụng
- **HTML5:** Xây dựng cấu trúc trang và nội dung.
- **CSS3:** Tùy chỉnh giao diện trong `css/style.css`.
- **Bootstrap 6:** Sử dụng Grid, Card, Dialog và Accordion.
- **JavaScript:** Cập nhật nội dung hộp thoại theo địa điểm được chọn.

## 7. Cấu trúc thư mục
```text
ex27/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   ├── 6-phong-nha.jpg
│   └── giao-dien-ex27.png
└── README.md
```

## 8. Cách chạy
1. Mở thư mục `ex27` trong Visual Studio Code.
2. Mở `index.html` bằng Live Server hoặc trình duyệt.
3. Nhấn Chi tiết trên từng Card để xem thông tin.
4. Thử mở và thu gọn các mục Accordion.

## 9. Kết quả mong đợi
Trang web hiển thị ba địa điểm du lịch cùng hình ảnh và mô tả. Người dùng có thể mở hộp thoại để xem lịch trình, giá vé tham khảo và xem các thông tin bổ sung trong Accordion.

## 10. Tác giả
- **Họ và tên:** Trần Thị Mai
- **Mã sinh viên:** 2551271179
- **Lớp:** 67ANM1
