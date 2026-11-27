"""Chạy skill /audit của dự án bằng Claude Agent SDK, không cần mở Claude Code.

Cách dùng (từ thư mục gốc dự án, đã kích hoạt .venv):
    python scripts/audit_agent.py

Cần biến môi trường ANTHROPIC_API_KEY.
Script chỉ được đọc file, chạy html-validate và git diff; mọi thao tác khác bị từ chối.
Mã thoát: 0 nếu audit chạy xong, 1 nếu có lỗi.
"""

import asyncio
import sys
from pathlib import Path

from claude_agent_sdk import (
    AssistantMessage,
    ClaudeAgentOptions,
    ResultMessage,
    query,
)

ROOT = Path(__file__).resolve().parent.parent


async def run_audit() -> int:
    options = ClaudeAgentOptions(
        cwd=str(ROOT),
        # Nạp CLAUDE.md, .claude/skills/ và .claude/agents/ của dự án
        setting_sources=["project"],
        model="claude-opus-5-5",
        # Chỉ cho phép đọc và kiểm tra; "dontAsk" từ chối mọi thứ ngoài danh sách
        permission_mode="dontAsk",
        allowed_tools=[
            "Read",
            "Grep",
            "Glob",
            "Agent",  # để skill gọi subagent design-reviewer
            "Bash(npx --yes html-validate:*)",
            "Bash(git diff:*)",
        ],
        # Quy tắc Bash ở trên chỉ khớp lệnh đơn; lệnh ghép (`; echo`, `&&`, `|`) sẽ bị từ chối
        system_prompt={
            "type": "preset",
            "preset": "claude_code",
            "append": (
                "Chạy mỗi lệnh shell riêng lẻ, đúng như skill ghi. Không nối thêm lệnh khác "
                "bằng ;, &&, || hoặc |, không thêm echo hay chuyển hướng 2>&1."
            ),
        },
        max_turns=30,
    )

    exit_code = 1
    async for message in query(prompt="/audit", options=options):
        if isinstance(message, AssistantMessage):
            for block in message.content:
                if hasattr(block, "name"):
                    print(f"  → {block.name}", file=sys.stderr)
        elif isinstance(message, ResultMessage):
            print(message.result or "(không có kết quả)")
            cost = f"{message.total_cost_usd:.4f} USD" if message.total_cost_usd else "?"
            print(
                f"\n[{message.subtype}] {message.num_turns} lượt, "
                f"{message.duration_ms / 1000:.0f}s, chi phí {cost}",
                file=sys.stderr,
            )
            # Thao tác bị từ chối nghĩa là audit chưa đầy đủ, coi như lỗi
            denials = message.permission_denials or []
            for d in denials:
                print(f"  ✗ Bị từ chối: {d}", file=sys.stderr)
            exit_code = 1 if message.is_error or denials else 0
    return exit_code


if __name__ == "__main__":
    # Console Windows mặc định không phải UTF-8, tiếng Việt sẽ lỗi nếu không đổi
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    sys.exit(asyncio.run(run_audit()))
