# 更新日志（Changelog）

本项目的显著变更记录在此文件中。格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本遵循语义化版本（Beta 期以 `-beta.N` 标注）。

## [0.7.0-beta.1] - 2026-12-26

本次公开预发布包含下方 0.6 与 0.5.1 开发版本的改动。由 0.5.0-beta.1 升级前，请退出 Harness 并备份完整的插件数据目录。

- 项目库采用蓝白侧栏和三列卡片，支持状态筛选、分页和列表视图，阅读进度按项目内已读文献计算。
- 项目内增加证据工作流，展示 PRISMA 台账、筛选结果和证据矩阵预览，支持直接打开单篇文献进行整理。
- 学术检索按来源、年份和 PDF 链接筛选返回结果，AI 综述与推荐在侧栏显示。
- 统一前端资源、健康检查与联网请求使用的版本号。补充桌面版与网页版安装步骤、示例截图、升级与恢复说明。
- 将实时检索单列为联网测试，在常规测试中覆盖数据源故障与结果去重。发布时复用通过 CI 校验的安装包。
- 继续使用 schema v22，无需迁移数据库。

## [0.6.0-beta.1] - 2026-12-26

- 将库内查找、学术检索和本地 PDF 全文检索分开，支持 DOI 查找、组合筛选、全库排序和摘要展开。
- 增加收藏、本地 PDF、阅读状态及已读比例，支持从文献列表进入所属项目的阅读器。
- 项目卡显示文献、PDF 和笔记数量，支持排序与搜索清空。
- 阅读器增加页码进度、临时专注阅读和窄屏侧栏切换。修正缩略图和批注定位使用的翻页接口。
- 继续使用 schema v22，无需迁移数据库。

## [0.5.1-beta.2] - 2026-11-11

界面可用性修复（不影响数据与 schema，升级无需迁移）。

### 修复

- **科研工作区关闭按钮点不动**。真因：桌面壳在网页内容之上自绘标题栏（左侧「应用 / 编辑」菜单、右侧窗口按钮），该条带属于窗口拖动区；插件 overlay 从 `y=0` 铺满时顶栏整体被壳层压住，点击无法到达按钮，只有 Esc 生效（Esc 直接改状态，不经点击，故一直可用）。改为：
  - 桌面壳下 overlay 整体下移 64px 让出标题栏（浏览器模式不下移）；
  - 顶栏与按钮声明 `-webkit-app-region: no-drag`；
  - **同源 iframe 内部顶栏新增「← 关闭」按钮**（位于内容区，不受壳层影响），经 `postMessage('hana-research.overlay-close')` 通知父页面收起 overlay。
- 三条关闭路径并存：顶栏按钮 / 页内按钮 / Esc（父文档与 iframe 内均监听）。

### 变更

- 版本号升至 `0.5.1-beta.2` 以强制刷新前端资产缓存（`ASSET_VERSION` 与 `HANA_RELEASE_VERSION` 共用）。

## [0.5.1-beta.1] - 2026-11-11

文献工作区升级版：在保留 0.1.x 兼容的前提下，正式支持 DeepSeek Harness 0.2.x（实机 `@deepseek-ai/dsh-tools 0.2.2-rc.1`）。

### 修复

- 系统提示注入改用 0.2.x 的 `agent/created` 事件。旧 `agent/session-start` 在 0.2.x 已从事件目录移除，导致每个新会话注入的 HanaResearch 使用约定与订阅提醒**静默失效**（不报错、只是不生效）；`agent/created` 的 payload 仍带 `agent`，注册到 agent scoped ctx 的 `systemPrompt.section` 行为不变。

### 变更

- `@deepseek-ai/dsh-tools` peer 范围由 `>=0.1.0-rc.13 <0.2.0` 放宽为 `>=0.1.0-rc.13 <0.3.0`，一份包同时覆盖 0.1.x 与 0.2.x 宿主。
- `package.json` 的 `dsh` 清单新增 `engines.dsh`（`>=0.1.0-rc.13`）与 `compatibility.dshReleases`，与社区插件的兼容性声明惯例一致。
- 版本号统一升至 `0.5.1-beta.1`（package.json / `lib/version.js` / `web/package.json` 共用，前端资产缓存随之刷新）。

### 兼容性（按 0.2.2-rc.1 复核的接口）

- 已确认可用：`webServer.register({ kind: 'prefix' })`（匹配顺序 exact → 最长前缀 → fallback）、`ctx.tools.register` + `defineTool`（`parameters` 扁平映射与 `output.schema/render` 形状未变）、`systemPrompt.section({ name, order, text })`、`timer.timeout`、`agentDefaultModel.currentSelection()`，以及客户端 5 个 Slot（`sidebar.footer.action`、`shell.overlay`、`conversation.input.dock`、`tool.call.toolview`、`settings.section`）与 `ctx.slots.inject/register`。
- 形状未变但尚未在 0.2.x 上实测触发：`approval.request`（仅写工具被调用时触达）与 `llm.stream`（仅 AI 功能触达）；两者在代码中均有防御性错误处理，失败会降级为友好错误而不阻断主流程。
- 安装方式由 `web` profile 改为直接装入当前桌面 profile；`desktop` 与 `web` 两个 profile 的 bundle 集合互相独立，此前"客户端看不到插件"即由此导致。

## [0.5.0-beta.1] - 2026-09-05

### 新增

- AI 预筛（第三评审）：按项目纳排标准对题录/摘要逐篇给出 include/exclude/uncertain 建议与置信度，按置信度分层展示；只出建议，不改动人工双盲判断，PRISMA 主流程口径不受影响。支持暂停/取消/断点续跑（幂等不重复计费）、串行队列保护宿主模型额度、与人工最终结论的一致率统计（schema v20）。
- 全库全文检索：服务端逐页提取本地 PDF 文本（复用自托管 pdf.js，零新增依赖）写入 SQLite FTS5；中文按字切分、英文按词，支持多词 AND 与短语检索；结果带页码定位与关键词高亮，可一键打开对应 PDF。导入自动索引，支持重建；扫描件（无文本层）与解析失败分别标记（schema v21）。
- 引用核验（定位为审计，不自动改写）：汇总笔记引文的四态账本——已确认 / 字段冲突 / 未收录（疑似幻觉）/ 需人工核对，由 Crossref 与 OpenAlex 双源确认并逐字段比对；中文本地题名对英文在线记录自动转人工。AI 综述草稿生成后自动核验草稿中的 DOI 与题名引用，并在草稿弹窗展示报告（schema v22）。
- Agent 工具新增只读 `hana_research_get_ai_screening`（查看预筛任务、分层建议与一致率），工具总数 20 → 21。

### 变更

- 项目笔记的外部 Markdown 文件改为时间窗合并写：同一时间窗内的多次笔记变更只落盘一次；读取路径仍强制同步，外部消费不会读到过期内容。
- 标签重命名增加 JSON 片段预过滤与批注批量加载，消除全表扫描与逐条查询。

### 兼容性

- 数据库 schema v19 → v22（v20/v21 为中间开发版本、从未随版本发布，真实升级路径为 v19 → v22），升级前自动备份 `.bak-v22-*` 快照；v20/v21 期间本地开发产生的库同样直接升级。
- Windows 实机（Node 24.15 + Harness dsh-tools 0.1.0-rc.13）完成 AI 预筛、全文检索端到端验收；Ubuntu/Windows × Node 22/24 自动化 CI 通过；macOS/Linux 实机仍未验证，已在 README 标注。

## [0.4.0-beta.1] - 2026-08-28

社区发布候选版。此前版本为本地开发迭代（v0–v40），未公开发布。

### 新增

- 标准 DeepSeek Harness 可安装 bundle：`dsh plugin --profile web add/update/remove` 一键安装、更新、卸载，无需手工修改 Profile（`dsh.bundle` + `cordis.patch.yml`）。
- 文献中心（多源检索、期刊订阅同步、重复文献合并）、项目研究驾驶舱（PRISMA 流程、双独立筛选、自定义研究编码、RoB 2/ROBINS-I/GRADE 质量评定）、阅读工作台（EmbedPDF 三栏精读：批注/逐句笔记/AI 简报）、原生导出（DOCX/PDF 项目笔记、CSV/XLSX/Markdown 证据矩阵）。
- Agent 协作：20 个只读/写入 Agent 工具，写入操作保留 Harness approval 确认与审计。

### 变更

- 发布包改为 `files` 白名单（lib/assets/docs/运行时工具），并移除未使用的 Noto 字重与旧版 pdf.js 阅读器回退；候选包从约 63 MB 压缩至 18.5 MB。
- 首次安装默认空数据库；示例数据改为显式 `seedDemoData: true`（仅测试/开发）。
- `engines.node >= 22.13.0`；`@deepseek-ai/dsh-tools` 以 optional peer `^0.1.0-rc.13` 声明（由宿主提供，公网 npm 暂无该版本）。

### 安全

- PDF 下载重定向每一跳重新执行主机白名单校验，修复重定向可被弹出到白名单外主机的问题。
- 新增 DNS/IP 级私网地址拦截（回环/私网/链路本地/CGNAT/组播及 IPv6 对应段），覆盖 PDF 下载与 Unpaywall 查询。
- 健康检查接口不再返回数据库绝对路径；公开源码与文档通过作者隐私扫描。联网行为与剩余风险清单见 `SECURITY.md`。

### 移除

- 旧版 pdf.js 阅读器回退路由 `/ui/hana-research/reader-legacy` 及其全部资产（阅读工作台自 v12 起为唯一入口）。

### 兼容性

- Windows 实机 + Node 24.15 + Harness `dsh-tools 0.1.0-rc.13` 已验证；其他 Node 版本（下限 22.13.0，由 `node:sqlite` 免旗标推导）与 macOS/Linux 未实测，已在 README 标注。

[0.5.0-beta.1]: https://github.com/zhoupengyun572-cell/dsh-hana-research/releases/tag/v0.5.0-beta.1
[0.4.0-beta.1]: https://github.com/zhoupengyun572-cell/dsh-hana-research/releases/tag/v0.4.0-beta.1
