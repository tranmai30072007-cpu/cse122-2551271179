# Bài tập 29: Bảng kết quả học tập

## 1. Giới thiệu
Xây dựng trang hiển thị bảng kết quả học tập bằng HTML, CSS và Bootstrap 6. Bảng trình bày thông tin sinh viên, điểm trung bình và trạng thái học tập, kết hợp thanh phân trang.

## 2. Ảnh giới thiệu
![Giao diện bảng kết quả học tập](images/giao-dien-ex29.png)

*Hình 1. Giao diện bảng kết quả học tập.*

## 3. Chức năng
- Hiển thị bảng kết quả học tập của sinh viên.
- Các cột gồm: số thứ tự, mã sinh viên, họ và tên, lớp, điểm trung bình và trạng thái.
- Phân biệt trạng thái Đạt và Thi lại bằng nhãn màu.
- Sử dụng hiệu ứng sọc và hover cho các hàng trong bảng.
- Có thanh phân trang với các lựa chọn trang 1, 2, 3, Trước và Sau.
- Cập nhật trạng thái trang đang chọn và khóa nút điều hướng ở giới hạn đầu/cuối.

## 4. Yêu cầu giao diện
- Sử dụng bảng Bootstrap có khả năng cuộn ngang khi cần.
- Tiêu đề bảng và thông tin học kỳ được trình bày rõ ràng.
- Sử dụng Badge để thể hiện trạng thái.
- Thanh phân trang được căn giữa.
- Bố cục sử dụng Card để bao quanh nội dung.

## 5. Công nghệ sử dụng
- **HTML5:** Xây dựng cấu trúc bảng và phân trang.
- **CSS3:** Tùy chỉnh giao diện trong `css/style.css`.
- **Bootstrap 6:** Sử dụng Table, Card, Badge và Pagination.
- **JavaScript:** Xử lý thao tác chọn trang và cập nhật trạng thái phân trang.

## 6. Cấu trúc thư mục
```text
ex29/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── giao-dien-ex29.png
└── README.md
```

## 7. Cách chạy
1. Mở thư mục `ex29` bằng Visual Studio Code.
2. Mở `index.html` bằng Live Server hoặc trình duyệt.
3. Quan sát bảng kết quả và thử chọn các trang trên thanh phân trang.

## 8. Kết quả mong đợi
Trang hiển thị bảng kết quả học tập có định dạng rõ ràng, trạng thái sinh viên được phân biệt trực quan và thanh phân trang phản hồi khi người dùng chọn trang. Lưu ý: dữ liệu bảng hiện là dữ liệu mẫu; thao tác phân trang thay đổi trạng thái trang được chọn, chưa tải bộ dữ liệu trang khác.

## 9. Tác giả
- **Họ và tên:** Trần Thị Mai
- **Mã sinh viên:** 2551271179
- **Lớp:** 67ANM1
