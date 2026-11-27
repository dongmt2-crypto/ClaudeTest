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

## Chạy audit tự động (Claude Agent SDK)
Chạy skill `/audit` mà không cần mở Claude Code, ví dụ trước khi commit hoặc trong CI. Script chỉ đọc và kiểm tra, không sửa file. Có hai bản giống nhau, chọn một.

**TypeScript** (Node 23.6+, chạy thẳng file `.mts`, không cần build):
```powershell
cd scripts
npm install
$env:ANTHROPIC_API_KEY = "sk-ant-..."
npm run audit
```

**Python**:
```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r scripts/requirements.txt
$env:ANTHROPIC_API_KEY = "sk-ant-..."
python scripts/audit_agent.py
```
Cần API key từ https://platform.claude.com (tính phí theo lượt dùng, tách khỏi gói Claude). Mã thoát 0 là chạy xong, 1 là có lỗi.

## Triển khai
Khuyến nghị dùng Cloudflare Pages: kết nối repo GitHub, nhánh `main`, thư mục gốc, không cần lệnh build. File `_headers` đặt cache và tắt biến đổi ảnh.

Cũng có thể dùng GitHub Pages (Settings, Pages, nhánh `main`, thư mục gốc), nhưng GitHub Pages bỏ qua `_headers`.

`assets/*` được cache 1 giờ. Nếu cần người xem thấy CSS mới ngay, đổi tên file (ví dụ `style.v2.css`) và cập nhật `index.html`.

## Giấy phép
MIT
