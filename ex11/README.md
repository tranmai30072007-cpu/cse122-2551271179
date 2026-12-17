# Bài 11 – Thư viện ảnh Việt Nam

## 1. Giới thiệu
Đây là bài tập thực hành thuộc môn **HTML5 Cơ Bản và Thẻ Ngữ Nghĩa**. Dự án xây dựng trang web giới thiệu 6 danh thắng tiêu biểu của Việt Nam bằng hình ảnh và chú thích.

Mục tiêu thực hiện:
- Sử dụng HTML5 để xây dựng cấu trúc trang.
- Thực hành các thẻ ngữ nghĩa `main`, `header`, `section`, `figure` và `figcaption`.
- Sử dụng CSS Grid để bố trí thư viện ảnh.
- Định dạng hình ảnh đồng đều bằng `object-fit: cover`.
- Tách riêng mã HTML và CSS để dễ quản lý.

## 2. Nội dung trang web
Trang web giới thiệu 6 địa danh:
1. Vịnh Hạ Long.
2. Hang Sơn Đoòng.
3. Thác Bản Giốc.
4. Fansipan.
5. Đồng bằng sông Cửu Long.
6. Động Phong Nha.

Mỗi địa danh được trình bày trong một thẻ `figure`, gồm hình ảnh `img` và chú thích `figcaption`.

## 3. Cấu trúc thư mục
Cấu trúc hiện tại của bài tập trong repository:

```text
ex11/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── README.md
```

## 4. Công nghệ và kỹ thuật sử dụng
- **HTML5:** tổ chức nội dung và cấu trúc trang.
- **CSS3:** định dạng màu sắc, kiểu chữ, khoảng cách và hiệu ứng.
- **CSS Grid:** tạo lưới ảnh 3 cột trên màn hình lớn.
- **Responsive Design:** điều chỉnh bố cục còn 2 cột trên tablet và 1 cột trên điện thoại.
- **CSS Variables:** khai báo các giá trị màu sắc, khoảng cách và kích thước trong `:root`.
- **Object-fit:** dùng `object-fit: cover` để ảnh lấp đầy khung mà không bị méo.

## 5. Đặc điểm giao diện
- Nền khung thư viện: `#0f172a`.
- Nền thẻ ảnh: `#1e293b`.
- Màu chữ chính: `#e2e8f0`.
- Màu chữ phụ: `#94a3b8`.
- Bố cục desktop: 3 cột × 2 hàng, khoảng cách 18px.
- Ảnh trong các thẻ có chiều cao 170px và được bo góc theo khung.
- Thẻ ảnh có hiệu ứng hover khi người dùng di chuyển chuột.

## 6. Hướng dẫn chạy dự án
1. Tải repository về máy hoặc mở thư mục dự án đã có trên máy tính.
2. Mở thư mục `ex11` bằng Visual Studio Code.
3. Kiểm tra file `index.html`, file `css/style.css` và thư mục `images`.
4. Đảm bảo 6 ảnh có đúng tên và nằm trong thư mục `images`.
5. Mở file `index.html` bằng Google Chrome, Microsoft Edge hoặc tiện ích Live Server trong Visual Studio Code.
6. Thay đổi kích thước cửa sổ trình duyệt để kiểm tra bố cục responsive.

Lưu ý: Không đổi tên hoặc di chuyển ảnh nếu chưa cập nhật đường dẫn tương ứng trong `index.html`.

## 7. Ảnh demo giao diện
Trang demo là thư viện gồm 6 ảnh danh thắng Việt Nam, có tiêu đề, mô tả ngắn và chú thích dưới từng ảnh.

Để bổ sung ảnh chụp màn hình vào repository:
1. Chụp màn hình trang web sau khi mở `index.html`.
2. Lưu ảnh chụp với tên `demo.png` trong thư mục `ex11/images/`.
3. Bỏ dấu chú thích ở dòng dưới và giữ đường dẫn đúng:

`![Giao diện Thư viện ảnh Việt Nam](images/demo.png)`

## 8. Kết quả thực hiện
- Xây dựng trang giới thiệu đủ 6 danh thắng theo yêu cầu.
- Sử dụng `figure` và `figcaption` để nhóm ảnh và chú thích.
- Trình bày ảnh bằng CSS Grid, kích thước hiển thị đồng nhất.
- Có hiệu ứng hover và các điểm ngắt responsive cho tablet, mobile.
- Mã HTML và CSS được lưu ở các tệp riêng biệt.

## 9. Thông tin tác giả
- Họ và tên: **[Điền họ và tên sinh viên]**
- Lớp: **[Điền lớp]**
- Môn học: HTML5 Cơ Bản và Thẻ Ngữ Nghĩa
- Bài tập: Bài 11 – Thư viện ảnh Việt Nam

## 10. Liên hệ
- GitHub: [Điền đường dẫn repository GitHub]

---
**© 2026 – Bài tập thực hành HTML5 và CSS3.**
