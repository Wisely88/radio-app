# 网络电台调整（3/4梦想电台 / `Wisely88/radio-app`）项目规则

## 1. 规范继承与前置基线

本项目继承总治理入口与公司级规范（最新锚定 `4d2d737`）：
- `/Volumes/wisely data/Projects/DEVELOPMENT_GOVERNANCE.md`
- `/Volumes/wisely data/Projects/_company-standards/AGENTS.md`
- `~/.antigravity/rules/architecture.md`

开发前按任务加载 `/Volumes/wisely data/Projects/_company-standards/` 中对应规范：
- 核心基线：`standards/core/TIER1_INDUSTRIAL_ARCHITECTURE_STANDARD.md`、`ENGINEERING_PRINCIPLES.md`、`SECURITY_RELIABILITY_STANDARD.md`、`TESTING_DELIVERY_STANDARD.md`、`standards/agents/AGENT_EXECUTION_STANDARD.md`
- Web 前端与页面布局：`standards/frontend/FRONTEND_STANDARD.md`、`docs/FRONTEND_RULES.md`、`docs/WEB_STANDARDS_2026_UPDATE.md`、`docs/DESIGN_SYSTEM_STANDARD.md`
- Python 巡检脚本：`standards/backend/PYTHON_RUNTIME_POLICY.md`
- GitHub 与供应链：`standards/github/GITHUB_USAGE_STANDARD.md`、`standards/github/GITHUB_SUPPLY_CHAIN_ADDENDUM.md`、`standards/github/OPEN_SOURCE_MAINTAINER_STANDARD.md`、`docs/GITHUB_CONCEPTS_AND_ACTIONS_GUIDE.md`

## 2. 项目架构与核心契约

- **形态**：零构建静态 PWA（GitHub Pages 托管），由 `index.html`、`sw.js`、`manifest.webmanifest`、`scripts/*.js`、`styles/*.css`、`data/*.json` 组成；日常电台/点播源健康数据由 OCI Node 1 定时推送刷新 `station-health.json` 与 `audio-source-health.json`。
- **安全与外部资源红线**：
  - 所有外部脚本必须具备固定版本 + SRI `integrity` + `crossOrigin = "anonymous"`，或改为本地 vendor；
  - 渲染外部 RSS/播客/电台元数据时必须经过 `escapeHtml()` 转义，禁止未转义拼接 `innerHTML`；
  - GitHub Actions 保持最小权限（默认 `contents: read`）、设置 `timeout-minutes` 与 `concurrency`，第三方 Action 固定 commit SHA。
- **页面布局演进红线（对齐 `WEB_STANDARDS_2026_UPDATE.md`）**：
  - 新增样式优先使用 `@layer`、mobile-first `min-width` 断点、`@container`、`100dvh`、`env(safe-area-inset-*)`，禁止继续堆叠 `!important` 与触发回流的 `width/height` 过渡动画。

## 3. 交付验证门禁

每次修改后必须实际执行并通过以下检查：
```bash
python3 scripts/check_pages_static.py
node --check sw.js && for f in scripts/*.js; do node --check "$f"; done
python3 -m py_compile scripts/*.py
```
涉及 UI/布局或播放交互改动时，还需启动本地静态服务（`python3 -m http.server`）验证真实渲染、移动端/桌面端断点、控制台零报错及核心播放链路。
