# 参与 Hana Research 开发

欢迎反馈安装问题、改进文档或提交代码。涉及数据模型、新的联网服务或 Agent 写入权限时，建议先在 [Issues](https://github.com/zhoupengyun572-cell/dsh-hana-research/issues) 说明场景。

## 从仓库根目录开始

使用 Node.js 22.13 或更新版本与 npm。开发阅读器时修改 `web/src/`，重新构建并一同提交 `assets/reader-workbench.js` 和 `assets/reader-workbench.css`。

```bash
npm ci
npm ci --prefix web
npm run build
npm test
node --test web/tests/annotations.test.mjs web/tests/workspace-utils.test.mjs
npm pack --dry-run
```

`npm test` 依次运行 `tests/*.test.mjs` 和编辑器的 Markdown 测试。`npm run test:live` 单独使用固定的英文主题词查询公开文献源，需要网络。离线测试通过模拟响应检查单源失败、完全离线和结果去重。

## 验证变更

- 页面修改请用隔离配置和示例数据核对浅色、深色、窄屏和正常窗口。检查「科研」入口、弹窗退出、阅读器页码与摘录跳转。
- 数据变更请说明原有资料如何升级与备份。测试只使用临时数据库。
- 保留 Agent 写入审批与审计。区分检索到的题录和已读取的全文，引用时保留可核对的页码或来源。
- 报告问题时附操作系统、插件和宿主版本、所用配置、复现步骤和预期结果。移除真实项目名、路径、论文正文、令牌及参与者信息。漏洞请按[安全政策](SECURITY.md)反馈。

## 发布预览版

1. 统一根目录及 `web/` 的包版本、锁文件和 `lib/version.js`。更新中英文首页、使用手册、技术总览、安全政策、更新日志和 `docs/releases/v<版本>.md`。
2. 运行构建、测试及打包检查。`package.json` 中的 `files` 指定安装内容。检查依赖变动和打包文件，勿提交 `output/`、开发记录、本地配置或真实 PDF。
3. 推送形如 `v0.7.0-beta.1` 的新 Beta 标签会运行 Release 工作流。Windows 和 Ubuntu 上的 Node.js 22、24 通过测试后，工作流核对标签、提交、包版本和 SHA-256，再将同一份 CI 构建产物发布为 GitHub 预发布版。
4. 手动重试时选择对应标签运行 Release 并填写同名标签。已发布的标签和附件请保留，修订时递增版本号。
