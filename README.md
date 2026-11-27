# Landing page cá nhân

Trang giới thiệu cá nhân một cột, thuần HTML/CSS, không JavaScript, thiết kế sẵn để làm việc cùng Claude Code.

## Chạy thử
```bash
python -m http.server 8000   # macOS/Linux: python3
```
Mở http://localhost:8000.

## Tùy biến nhanh
1. Sửa tên, mô tả, dự án trong `index.html`.
2. Đổi màu ở khối `:root` trong `assets/style.css`.
3. Thay các liên kết trong mục `#lien-he`.

## Làm việc với Claude Code
Mở thư mục dự án rồi chạy:
```bash
claude
```
Skill có sẵn ở `.claude/skills/`: `/new-section`, `/update-content`, `/audit`. Gõ lệnh để gọi trực tiếp, hoặc để Claude tự dùng khi yêu cầu phù hợp.
Subagent: `design-reviewer`, `copywriter`. Chi tiết ở `CLAUDE.md`.

## Triển khai
Khuyến nghị dùng Cloudflare Pages: kết nối repo GitHub, nhánh `main`, thư mục gốc, không cần lệnh build. File `_headers` đặt cache và tắt biến đổi ảnh.

Cũng có thể dùng GitHub Pages (Settings, Pages, nhánh `main`, thư mục gốc), nhưng GitHub Pages bỏ qua `_headers`.

`assets/*` được cache 1 giờ. Nếu cần người xem thấy CSS mới ngay, đổi tên file (ví dụ `style.v2.css`) và cập nhật `index.html`.

## Giấy phép
MIT
