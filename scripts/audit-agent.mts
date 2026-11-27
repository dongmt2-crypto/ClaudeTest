/**
 * Chạy skill /audit của dự án bằng Claude Agent SDK, không cần mở Claude Code.
 *
 * Cách dùng (Node 23.6+ chạy thẳng TypeScript, không cần build):
 *   cd scripts && npm install
 *   npm run audit
 *
 * Cần biến môi trường ANTHROPIC_API_KEY.
 * Script chỉ được đọc file, chạy html-validate và git diff; mọi thao tác khác bị từ chối.
 * Mã thoát: 0 nếu audit chạy xong, 1 nếu có lỗi.
 */
import { query } from "@anthropic-ai/claude-agent-sdk";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

let exitCode = 1;

for await (const message of query({
  prompt: "/audit",
  options: {
    cwd: ROOT,
    // Nạp CLAUDE.md, .claude/skills/ và .claude/agents/ của dự án
    settingSources: ["project"],
    model: "claude-opus-5-5",
    // Chỉ cho phép đọc và kiểm tra; "dontAsk" từ chối mọi thứ ngoài danh sách
    permissionMode: "dontAsk",
    allowedTools: [
      "Read",
      "Grep",
      "Glob",
      "Agent", // để skill gọi subagent design-reviewer
      "Bash(npx --yes html-validate:*)",
      "Bash(git diff:*)",
    ],
    // Quy tắc Bash ở trên chỉ khớp lệnh đơn; lệnh ghép (`; echo`, `&&`, `|`) sẽ bị từ chối
    systemPrompt: {
      type: "preset",
      preset: "claude_code",
      append:
        "Chạy mỗi lệnh shell riêng lẻ, đúng như skill ghi. Không nối thêm lệnh khác bằng ;, &&, || hoặc |, không thêm echo hay chuyển hướng 2>&1.",
    },
    maxTurns: 30,
  },
})) {
  if (message.type === "assistant") {
    for (const block of message.message.content) {
      if (block.type === "tool_use") console.error(`  → ${block.name}`);
    }
  } else if (message.type === "result") {
    if (message.subtype === "success") {
      console.log(message.result);
    } else {
      console.log(`Audit dừng giữa chừng (${message.subtype}):`, message.errors.join("\n"));
    }
    console.error(
      `\n[${message.subtype}] ${message.num_turns} lượt, ` +
        `${Math.round(message.duration_ms / 1000)}s, chi phí ${message.total_cost_usd.toFixed(4)} USD`,
    );
    // Thao tác bị từ chối nghĩa là audit chưa đầy đủ, coi như lỗi
    for (const d of message.permission_denials) {
      console.error(`  ✗ Bị từ chối: ${d.tool_name} ${JSON.stringify(d.tool_input)}`);
    }
    exitCode = message.is_error || message.permission_denials.length > 0 ? 1 : 0;
  }
}

process.exit(exitCode);
