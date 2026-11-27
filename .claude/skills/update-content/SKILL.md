---
name: update-content
description: Cập nhật nội dung landing page bằng thông tin thật (giới thiệu, dự án, kỹ năng, liên kết, số liệu). Dùng khi người dùng đưa thông tin cá nhân mới hoặc nhờ sửa chữ trên trang mà không đổi bố cục.
argument-hint: <dán thông tin cá nhân vào đây>
allowed-tools: Read, Edit
---
Cập nhật `index.html` với thông tin sau:

$ARGUMENTS

Quy tắc: giữ nguyên cấu trúc HTML, chỉ đổi chữ. Không bịa số liệu; thiếu thì hỏi lại.
Cập nhật thẻ `<title>`, `meta description` và đánh dấu xong các mục trong `docs/CONTENT.md`.
