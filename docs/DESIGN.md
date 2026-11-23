# Thiết kế

## Ý tưởng
Giấy sage nhạt, mực xanh rêu đậm, một điểm nhấn vàng nghệ. Điểm nhớ là tiêu đề hero đậm, đi cùng ảnh chân dung; các phần còn lại giữ yên tĩnh. Tiêu đề hero cố ý nhỏ hơn cỡ `h1` mặc định (khoảng 50%) để cân với ảnh.

## Token
| Tên | Sáng | Tối | Vai trò |
|---|---|---|---|
| `--bg` | #E9EFE6 | #10231F | Nền |
| `--ink` | #14302B | #E9EFE6 | Chữ chính |
| `--muted` | #4D6560 | #9FB5AC | Chữ phụ |
| `--line` | #B9C8BE | #2C4540 | Đường kẻ |
| `--accent` | #F2B632 | #F2B632 | Nút chính |
| `--accent-ink` | #14302B | #10231F | Chữ trên nút chính |

## Chữ
- Tiêu đề: Bricolage Grotesque 800, letter-spacing âm
- Nội dung: Be Vietnam Pro 400/500, hỗ trợ đầy đủ dấu tiếng Việt
- Cỡ tiêu đề hero co giãn bằng `clamp()`

## Bố cục
Một cột, rộng tối đa 62rem, căn trái. Mỗi mục ngăn cách bằng một đường kẻ. Dự án và kỹ năng dùng lưới hai cột (tên | mô tả), thu về một cột dưới 640px.

## Chuyển động
Không có chuyển động tự chạy. Chỉ nút nhích lên 2px khi hover và cuộn mượt tới mục. Tắt hết khi `prefers-reduced-motion`.

## Ảnh
Ảnh chân dung dạng WebP 600×800, hiển thị 12rem×16rem (9rem×12rem dưới 640px), bo góc và viền `--line`.

## Chất lượng
Tương phản AA, focus rõ, hoạt động từ 360px.
