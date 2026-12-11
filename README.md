# Trần Hiểu Phong — GameMaker Studio 2 Showcase

Trang web tổng hợp 25 trò chơi 2D do **Trần Hiểu Phong** tự thiết kế cốt truyện, đồ họa và lập trình bằng **GameMaker Studio 2** (2023–2026), kèm trang con **Hướng dẫn xuất game lên web** (`#huong-dan`) và **Nhật ký phiên bản** (`#nhat-ky`).

## Cấu trúc thư mục

```text
hieu-phong-showcase-github/
├── index.html          # Giao diện chính (Showcase + trang con Hướng dẫn + Nhật ký)
├── style.css           # Định dạng giao diện phong cách GameMaker Showcase
├── games.js            # Dữ liệu 25 trò chơi và logic lọc/tìm kiếm/điều hướng
├── README.md           # Tài liệu hướng dẫn đẩy lên GitHub & bật GitHub Pages
├── .gitignore          # Bỏ qua tệp tạm hệ thống
├── .nojekyll           # Tắt Jekyll để GitHub Pages chạy thuần HTML/CSS/JS
└── images/             # 2 ảnh Banner tác giả + 14 ảnh thumbnail game (16:9)
```

## Cách đẩy lên GitHub và bật trang web miễn phí (GitHub Pages)

### Cách 1: Kéo thả trực tiếp trên trình duyệt (Nhanh nhất, không cần lệnh Git)
1. Đăng nhập [GitHub](https://github.com) → bấm **New repository** → đặt tên (ví dụ: `hieu-phong-games`) → chọn **Public** → bấm **Create repository**.
2. Trong repo vừa tạo, bấm **uploading an existing file**.
3. Kéo thả toàn bộ các tệp (`index.html`, `style.css`, `games.js`, `README.md`, `.gitignore`, `.nojekyll`) và thư mục `images/` vào khung tải lên → bấm **Commit changes**.
4. Vào tab **Settings → Pages** → ở mục **Branch**, chọn `main` và `/ (root)` → bấm **Save**.
5. Chờ khoảng 1–2 phút, trang web sẽ hoạt động tại địa chỉ `https://<ten-tai-khoan>.github.io/hieu-phong-games/`.

### Cách 2: Đẩy bằng dòng lệnh Git (Terminal / VS Code)
Mở Terminal tại thư mục chứa dự án và chạy:

```bash
git init
git add .
git commit -m "Khoi tao GameMaker Showcase cua Tran Hieu Phong"
git branch -M main
git remote add origin https://github.com/<ten-tai-khoan>/hieu-phong-games.git
git push -u origin main
```

## Cách cập nhật game mới hoặc gắn link Chơi ngay
1. Mở tệp `games.js`, tìm đúng tên trò chơi trong mảng `GAMES`.
2. Dán đường link từ **GX.games** hoặc **itch.io** vào trường `url: "..."`.
3. Nếu thêm ảnh thumbnail mới (tỷ lệ `16:9`, kích thước `640×360`), lưu vào thư mục `images/` rồi điền đường dẫn vào trường `thumb`.
4. Lưu tệp và push bản cập nhật mới lên GitHub — trang web sẽ tự động cập nhật sau 1 phút.
<<<<<<< HEAD
=======
"# hieu-phong-games" 
>>>>>>> f5c6f8f1900342dca3570e2f442b46569a2ca1d8
