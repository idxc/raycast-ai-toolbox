# Changelog

本项目基于 Pocket AI（MIT）裁剪改造。差异记录如下。

## V0.1（核心 + 测试）

### 新增 / 改造
- `package.json`：仅保留两个命令 `chat` / `configure`；preferences 精简为 apiKey/password、baseUrl、model、temperature、systemPrompt、maxContext、timeout。
- `src/lib/url.ts`：改编自 Pocket `tools.ts` 的 `normalizeBaseUrl`/`completionUrl`，默认 DeepSeek `/v1`。
- `src/lib/sse.ts`：改编自 Pocket `stream.ts` 的 `readCompletionStream`，新增 `reasoning_content` 分离解析，拆分出可测的 `parseChunk` / `createSSEAccumulator` / `readSSE`。
- `src/lib/signals.ts`：新增，兼容无 `AbortSignal.any`/`timeout` 的运行时的信号组合与超时。
- `src/lib/provider.ts`：改编自 Pocket 的请求 + 错误映射（`providerError`），原生 `fetch`，支持流式 / 非流式 JSON 兜底、取消、超时；新增可选 `fetchModels`。
- `src/lib/conversation.ts`：改编自 Pocket `session.ts`，仅重发最终答案、按 maxTurns 窗口裁剪、排除 reasoning。
- `src/lib/storage.ts`：聊天历史持久化（LocalStorage，非敏感字段）。
- `src/chat.tsx`：由 Pocket `tool-command.tsx`（834 行）大幅简化为单视图聊天，保留流式 Detail、40ms 节流、AbortController 取消、复制/停止/新建/重新生成、跨平台快捷键。
- `src/configure.ts`：`openExtensionPreferences()`。
- `tests/`：SSE、URL、provider（错误/取消/超时/鉴权头/非流式）、conversation。

### 删除（相对 Pocket AI）
- OpenClaw、Hermes、Remote Agent 后端与 `src/lib/agents/*`、`src/components/remote-agent-view.tsx`、`backend-menu.tsx`。
- Tools Registry / 自定义命令：`src/lib/tools.ts`、`src/lib/agent-*`、`create-command.tsx`、`manage-tools.tsx`、`custom-tool.tsx`、`tool-editor.tsx`、`settings-view.tsx`、`agent-settings.tsx`。
- 其他无关功能：`dictionary.tsx`、`translator.tsx`、`polisher.tsx`。
- 依赖：`@openclaw/gateway-client`、`@openclaw/gateway-protocol`（及任何 AppleScript 依赖，本项目不引入）。

## 已验证 / 未验证（诚实记录）

- 已验证（macOS, node v26.7.0, @raycast/api 2.17.1）：
  - `npm install` 成功（242 包；esbuild 已批准并 rebuild）。
  - `tsc --noEmit` 通过（0 error）。
  - `eslint src tests` 通过（0 error / 0 warning）。
  - `node --import tsx --test` 通过：29/29（url 7、sse 8、provider 7、conversation 5 等）。
  - `ray build -e dist -o dist` 成功（exit 0），产出 dist/chat.js、dist/configure.js、dist/package.json、dist/plugin.json。
- 未验证：Windows 实际运行（本机仅 macOS）。代码层面已保证无 macOS 专属依赖（无 AppleScript / run-applescript），跨平台快捷键齐备。
- 未做真实联网调用 DeepSeek（需要有效 API Key，且不在无凭据环境中测试）。SSE / 取消 / 超时 / 错误映射已用 mock fetch 单测覆盖。
