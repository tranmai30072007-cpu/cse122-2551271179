# Bài 21: Hệ thống bài tập Lập trình Web

## 1. Giới thiệu
Xây dựng giao diện trang chủ cho hệ thống bài tập Lập trình Web. Trang được chia thành các vùng bằng CSS Grid, gồm banner đầu trang, menu điều hướng dọc, nội dung chính và khu vực quảng cáo.

## 2. Thành phần giao diện
- **Banner:** Hiển thị logo và tiêu đề “Hệ thống bài tập Lập trình Web”, sử dụng ảnh nền.
- **Menu dọc:** Cung cấp các liên kết đến nhóm nội dung HTML, JavaScript và CSS.
- **Nội dung chính:** Hiển thị tiêu đề “Bài tập HTML cơ bản”, danh sách chủ đề và khung nội dung giới thiệu.
- **Khu vực quảng cáo:** Hiển thị hai ảnh quảng cáo.
- **Responsive:** Khi chiều rộng màn hình nhỏ hơn hoặc bằng 700px, các vùng được sắp xếp thành một cột.

## 3. Công nghệ sử dụng
- HTML5: Xây dựng banner, menu điều hướng, nội dung chính và vùng quảng cáo.
- CSS3: Dàn trang bằng CSS Grid với các vùng `grid-template-areas`, sử dụng Flexbox cho một số thành phần, gradient và media query để hỗ trợ màn hình nhỏ.
- GIF/JPG: Sử dụng logo, ảnh quảng cáo và ảnh nền banner.

## 4. Cấu trúc thư mục
    ex21/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   ├── LogoTT.gif
    │   ├── Nen_banner.jpg
    │   ├── Qcao01.gif
    │   └── Qcao02.gif
    └── README.md

## 5. Hướng dẫn chạy
1. Mở thư mục `ex21` bằng VS Code.
2. Kiểm tra các ảnh trong thư mục `images`.
3. Mở file `index.html` bằng trình duyệt hoặc Live Server.
4. Thay đổi kích thước cửa sổ trình duyệt để kiểm tra cách bố cục thích ứng.

## 6. Kết quả mong đợi
Trang web hiển thị đầy đủ banner, menu dọc, nội dung chính và quảng cáo. Trên màn hình nhỏ, các khu vực tự chuyển thành bố cục một cột.

## 7. Ảnh chụp giao diện
Có thể bổ sung ảnh chụp giao diện thực tế tại mục này sau khi hoàn thành.

## 8. Tác giả và liên hệ

- Họ và tên: Trần Thị Mai
- Mã số sinh viên: 2551271179
- Lớp: 67ANM1
- GitHub: https://github.com/tranmai30072007-cpu/cse122-2551271179
