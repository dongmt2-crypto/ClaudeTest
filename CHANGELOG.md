# Changelog

## [Unreleased] - 2026-11-27
### Thay đổi
- Chuyển `/audit`, `/new-section`, `/update-content` từ `.claude/commands/` sang skill ở `.claude/skills/<tên>/SKILL.md`; viết lại mô tả để Claude tự dùng khi phù hợp
- Skill `audit` được phép gọi subagent `design-reviewer` (thêm `Agent` vào `allowed-tools`)
### Thêm
- Hook `PostToolUse` (`.claude/settings.json` + `.claude/hooks/check-page.mjs`): sau khi Claude sửa `index.html` thì chạy `html-validate`, sửa `assets/*.css` thì tìm mã màu hard-code ngoài `:root`; có lỗi thì báo lại cho Claude tự sửa
- `scripts/audit_agent.py`: chạy skill `/audit` bằng Claude Agent SDK (Python), chỉ cấp quyền đọc và kiểm tra; `.venv/` vào `.gitignore`
- `scripts/audit-agent.mts` + `scripts/package.json`: bản TypeScript tương đương (`npm run audit`, `npm run typecheck`)
- `.mcp.json`: GitHub MCP server (remote), token đọc từ biến môi trường `GITHUB_PERSONAL_ACCESS_TOKEN`

## [1.2.0] - 2026-11-23
### Xoá
- `site.zip` (bản chụp cũ của repo, 2,7 MB)
- `assets/main.js` và thẻ `<script>`: đồng hồ không còn phần tử `#clock`
- CSS không dùng: `.status`, `.dot`, `@keyframes pulse`, biến `--status`
### Thay đổi
- Ảnh chân dung chuyển sang `DongMT.webp` (289 KB còn 91 KB)
- `_headers`: `assets/*` cache 1 giờ thay vì 1 năm `immutable`, tránh kẹt CSS cũ sau deploy
- Thống nhất số người đăng ký: meta description không còn ghi "111.000"
- Viết lại đoạn giới thiệu hero thành câu ngắn; mô tả dự án ghi rõ "Tự xây dựng"
- Link Blog dùng `https://`; footer "© 2026 DongMT"
- `.links` tự xuống dòng trên màn hình hẹp
- Cập nhật `CLAUDE.md`, `README.md`, `docs/DESIGN.md` (gồm cỡ tiêu đề hero), `docs/CONTENT.md` cho khớp code; thêm quyền `python -m http.server`
### Thêm
- Favicon SVG `assets/favicon.svg`
- Thẻ Open Graph cơ bản (`og:type`, `og:locale`, `og:title`, `og:description`)

## [1.1.0] - 2026-11-20
### Thay đổi
- Xoá mục "Hành trình" và liên kết nav tương ứng; xoá style `.timeline`
- Sửa trailing whitespace trong `index.html`
- Dùng biến `--status` thay vì mã màu hard-code cho chấm trạng thái
- Cải thiện accessibility: focus-visible dùng `--ink`, reduced-motion tắt cuộn mượt và hover nút, tăng cỡ tiêu đề hero ở mobile, màu chấm trạng thái đạt AA
- Đổi tên hiển thị từ "Minh Anh" sang "DongMT" trong `index.html` và `CLAUDE.md`
- Sửa ký tự "&" trong `<title>` thành `&amp;` để hợp lệ HTML
- Cập nhật nội dung thật: hero, dự án (YouTube, SAP, blog), kỹ năng, hành trình, liên kết
- Tích hợp thông tin từ https://dongmt.com/: 3 sản phẩm (MyNoteBook AI, My Music App, MyNoteBook MVC) và liên kết Portal/YouTube/Blog/Facebook/GitHub
- Thêm  10 năm kinh nghiệm
- Bật liên kết cho domain sản phẩm trong mục Dự án
- Bật liên kết cho kênh YouTube và Blog trong Hành trình
- Đưa số liệu/mô tả của YouTube và Blog sang cột phải trong Hành trình
- Sửa "âm nhạc quốc tế" thành "âm nhạc" trong mô tả Blog
- Đổi mục Liên hệ: tiêu đề "Liên hệ", nút dẫn tới Facebook dongmt
- Sửa liên kết GitHub thành https://github.com/dongmt2-crypto
- Sửa "hơn 111.000 người đăng ký" thành "nhiều người đăng ký" trong phần giới thiệu
- Xoá dòng "Dựng bằng HTML và CSS thuần." ở footer
- Sửa footer thành "© 2026 by DongMT"
- Giảm 50% cỡ chữ tiêu đề hero
- Đánh dấu các mục đã hoàn thành trong `docs/CONTENT.md`
- Đổi tiêu đề mục "Dự án chọn lọc" thành "Dự án cá nhân"
- Mở liên kết dự án trong tab mới
- Sửa số liệu kênh YouTube thành "hơn 100.000 người đăng ký"
- Sửa mô tả Blog thành "phân tích và cảm nhận về âm nhạc"
- Xoá dòng trạng thái "Kênh YouTube đang hoạt động..." và đồng hồ ở hero
- Thêm _headers để tắt transform ảnh trên Cloudflare và sharpen avatar
- Thêm ảnh chân dung DongMT.jpg bên phải đoạn giới thiệu hero

## [1.0.0] - 2026-11-15
### Thêm
- Hero, dự án, kỹ năng, hành trình, liên hệ
- Dark mode tự động, đồng hồ giờ TP.HCM
- Cấu hình Claude Code: lệnh, subagent, quyền
