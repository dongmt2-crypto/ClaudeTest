// Hook PostToolUse: chạy sau mỗi lần Claude sửa file (Edit/Write).
// - Sửa index.html      → chạy html-validate
// - Sửa assets/*.css    → tìm mã màu hard-code ngoài khối :root
// Có lỗi: in ra stderr và thoát mã 2, Claude Code đưa nội dung đó lại cho Claude để tự sửa.
// File khác: bỏ qua, thoát 0.
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { relative, resolve } from "node:path";

const input = JSON.parse(readFileSync(0, "utf8"));
const filePath = input.tool_input?.file_path ?? input.tool_response?.filePath;
if (!filePath) process.exit(0);

const root = resolve(input.cwd ?? process.cwd());
const rel = relative(root, resolve(filePath)).replaceAll("\\", "/");
const problems = [];

if (rel === "index.html") {
  try {
    // Lệnh cố định, không chứa dữ liệu đầu vào; chạy qua shell để tìm được npx.cmd trên Windows
    execSync("npx --yes html-validate index.html", { cwd: root, encoding: "utf8", stdio: "pipe" });
  } catch (err) {
    problems.push(`html-validate báo lỗi trong index.html:\n${err.stdout || err.message}`);
  }
}

if (/^assets\/.*\.css$/.test(rel)) {
  const css = readFileSync(resolve(root, rel), "utf8");
  // Bỏ các khối :root { ... } (kể cả trong @media), phần còn lại không được có mã màu
  const outsideRoot = css.replace(/:root[^{]*\{[^}]*\}/g, "");
  const hits = outsideRoot.match(/[\w-]+\s*:[^;{}]*#[0-9a-fA-F]{3,8}\b/g);
  if (hits) {
    problems.push(
      `${rel} có mã màu hard-code ngoài :root (CLAUDE.md cấm). Dùng biến CSS thay thế:\n` +
        hits.map((h) => `  ${h.trim()}`).join("\n"),
    );
  }
}

if (problems.length) {
  console.error(problems.join("\n\n"));
  process.exit(2);
}
