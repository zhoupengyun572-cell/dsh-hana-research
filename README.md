# Hana Research

**DeepSeek Harness 里的本地文献工作台**，为心理学与社会科学研究者设计。可以从一篇 PDF 开始，边读边标注。写综述时，沿着笔记回到原文页码，或按项目检查哪些研究已筛选、哪些证据还需要补充。

[![Beta](https://img.shields.io/badge/Beta-0.7.0--beta.1-245cf3)](https://github.com/zhoupengyun572-cell/dsh-hana-research/releases/tag/v0.7.0-beta.1)
[![CI](https://github.com/zhoupengyun572-cell/dsh-hana-research/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/zhoupengyun572-cell/dsh-hana-research/actions/workflows/ci.yml)
[![MIT](https://img.shields.io/badge/license-MIT-18735b)](LICENSE)
[English](README.en.md) · [安装与升级](#安装与升级) · [使用手册](docs/USER_GUIDE.md) · [更新日志](CHANGELOG.md) · [反馈问题](https://github.com/zhoupengyun572-cell/dsh-hana-research/issues/new/choose)

![阅读工作台，左侧高亮 PDF 原文，右侧按页记录摘录和自己的理解](docs/images/reader-workspace.png)

## 这次更新了什么

**0.7.0-beta.1** 把项目进度、检索和证据整理放到同一个工作区。打开已有文献的项目，就能看到筛选记录和证据矩阵。只想精读一篇文章，可以直接从文献列表打开 PDF。

| 项目库 | 证据工作流 |
| --- | --- |
| [![按项目查看阅读进度](docs/images/project-library.png)](docs/images/project-library.png) | [![核对 PRISMA 流程、筛选与编码](docs/images/evidence-workflow.png)](docs/images/evidence-workflow.png) |
| 按状态、名称或更新时间找项目，切换卡片和列表。进度条表示项目内已读文献占比。 | 查看每个阶段的数量，点开具体研究，补录判断理由或提取结果。 |
| **学术检索** | **文献管理** |
| [![按数据库筛选学术检索结果](docs/images/academic-search.png)](docs/images/academic-search.png) | [![按 DOI、收藏和阅读状态查找文献](docs/images/library-search.png)](docs/images/library-search.png) |
| 在本次结果里按来源、年份或 PDF 链接筛选。右侧 AI 解读对应整次检索。 | 通过 DOI、作者、期刊或摘要找文献，区分本地 PDF、开放链接和仅有题录的记录。 |

截图使用示例项目和合成 PDF，检索与 AI 结果为演示数据。新安装的资料库默认留空。

## 安装与升级

需要 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 和可用的 `dsh` 命令，插件运行环境要求 Node.js 22.13 或以上。**桌面版和网页版分别管理插件**，按你正在使用的版本选一条命令即可。

**桌面版**　打开 PowerShell 或终端，粘贴并回车。

```powershell
dsh plugin --profile desktop add "github:zhoupengyun572-cell/dsh-hana-research#v0.7.0-beta.1"
```

**网页版**　使用 `web` 配置的用户运行这条。

```powershell
dsh plugin --profile web add "github:zhoupengyun572-cell/dsh-hana-research#v0.7.0-beta.1"
```

完全退出并重新打开 Harness，点击侧栏底部的 **科研**。看到「文献中心」和「项目库」即表示插件已加载。找不到 `dsh` 时，先检查 Harness 的命令行工具是否已安装并加入 PATH，再重新打开终端。

<details>
<summary>从旧版升级、下载安装包或卸载</summary>

1. 升级前退出 Harness，复制整个 `$DSH_HOME/plugin-data/hana-research/` 到安全位置。未设置 `DSH_HOME` 时，从用户主目录的 `.dsh` 文件夹开始找。
2. 在原来使用的配置下重新执行上方对应的 `add` 命令。这样会指定本次版本。由 0.5.0-beta.1 升级仍使用 **schema v22**，无需手工转换数据库。
3. 也可以从 [GitHub Releases](https://github.com/zhoupengyun572-cell/dsh-hana-research/releases/tag/v0.7.0-beta.1) 下载 `.tgz` 和 `.sha256`，在下载目录执行下列命令。先比对输出和校验文件，匹配后再安装。请保留本地安装文件，配置可能继续引用它。

```powershell
Get-FileHash .\dsh-hana-research-0.7.0-beta.1.tgz -Algorithm SHA256
dsh plugin --profile desktop add "./dsh-hana-research-0.7.0-beta.1.tgz"
```

卸载桌面版插件使用 `dsh plugin --profile desktop remove dsh-hana-research`。网页版将 `desktop` 换为 `web`。卸载会保留本地研究资料。

</details>

## 第一次使用

以「睡眠质量与次日情绪调节」为例。

1. 在 **项目库 → 新建项目** 写下研究问题。如果已有论文，进入项目点 **上传 PDF**。单个文件上限为 40 MiB。
2. 想找更多论文，在 **文献中心 → 学术检索** 输入 `sleep quality emotion regulation`，确认右上角的目标项目，再保存或导入相关结果。只有题录时，可稍后补充有权使用的全文。
3. 打开 PDF，选中方法或结果中的一句话，在右侧记下自己的理解，例如「这里比较的是同一个人不同日期的表现」。点摘录回到原文页核对。
4. 回到项目，打开 **任务与笔记** 或 **导出笔记**。需要做系统综述时，再进入 **证据工作流** 设定筛选标准、记录排除原因并核对证据矩阵。

## 功能与边界

| 想完成的工作 | 可以使用的功能 |
| --- | --- |
| 追踪新论文 | OpenAlex、Crossref、arXiv、PubMed，保存检索、期刊同步和主题订阅 |
| 在已有资料里查找 | 库内查找搜索题录，PDF 全文搜索已建立索引的本地正文，可定位到页。扫描件需要可提取的文字层 |
| 精读和比较 | 目录、缩略图、专注阅读、批注、结构化摘录、论文总结、跨文献关系 |
| 系统综述 | 题录与全文两阶段筛选、双人评审、冲突仲裁、AI 预筛建议、PRISMA 2020 台账 |
| 提取与评价 | 自定义编码、RoB 2、ROBINS-I、GRADE、证据矩阵。最终判断由研究者做出 |
| 导出与协作 | 按内容导出 Markdown、DOCX、PDF、CSV、XLSX、BibTeX 或 RIS。21 个 Harness 工具可查询上下文或申请写入 |

**隐私与联网**　数据库、PDF、批注和笔记保存在本机。联网检索和引用核验会向外部数据源发送查询。AI 解读、翻译和 Agent 协作可能把所选内容交给宿主配置的模型服务。处理敏感资料前，请先核对模型设置和[数据说明](SECURITY.md)。Agent 写入需要确认。

**兼容范围**　界面以简体中文为主。清单列出 Harness `0.1.0-rc.13`、`0.2.2-rc.1` 和 `0.3.0-rc.5`。新版工作区用 Windows 上的隔离 Web 环境和示例库验证。自动化测试覆盖 Windows 与 Ubuntu，尚未完成 macOS 和 Linux 桌面端的手工验收。

## 开发与反馈

```bash
npm ci
npm ci --prefix web
npm run build
npm test
npm pack --dry-run
```

阅读器源码在 `web/src/`，构建结果随插件发布。测试包含数据层、API、交互、编辑器、包内容和体积检查。

[技术总览](docs/PLUGIN_OVERVIEW.md) · [贡献指南](CONTRIBUTING.md) · [报告问题](https://github.com/zhoupengyun572-cell/dsh-hana-research/issues/new?template=bug_report.yml) · [功能建议](https://github.com/zhoupengyun572-cell/dsh-hana-research/issues/new?template=feature_request.yml) · [第三方许可](THIRD_PARTY_LICENSES.md) · [MIT 许可证](LICENSE)
