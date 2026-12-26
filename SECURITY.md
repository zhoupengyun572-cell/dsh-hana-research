# 安全政策（Security Policy）

当前维护版本为 `0.7.0-beta.1`（Beta）。如仓库的 Security 页面提供私密漏洞报告入口，请优先使用。若入口不可用，请在 [GitHub Issues](https://github.com/zhoupengyun572-cell/dsh-hana-research/issues) 仅请求私下联系，勿公开漏洞细节、令牌、真实研究数据或论文正文。

## 数据存放位置

- 研究数据库与 PDF 附件：`$DSH_HOME/plugin-data/hana-research/`（`research.db` + WAL，`library/pdfs/`）。卸载插件不会删除该目录。
- 插件不向作者或任何第三方上报使用数据；健康检查接口不返回本机绝对路径。

## 联网行为清单

联网功能按用途访问下列服务。开放 PDF 下载会逐跳校验重定向目标。模型请求和 Agent 工具由宿主配置决定，可能将查询、摘要、摘录、待译正文或笔记发给外部模型服务。请先核对模型提供方、数据留存和材料使用权限。

| 目的 | 目标 |
| --- | --- |
| 文献检索 | api.openalex.org、api.crossref.org、export.arxiv.org、eutils.ncbi.nlm.nih.gov 等（见 `lib/api.js` `DOWNLOAD_ALLOWED_HOSTS`） |
| 开放获取 PDF 定位 | api.unpaywall.org |
| PDF 全文下载 | 仅白名单内的出版商/预印本主机，重定向目标逐跳重新校验 |
| 期刊官网元数据 | journal.psych.ac.cn（中文标题补全，固定主机） |
| AI 解读、预筛、翻译与综述 | Harness 当前选择的模型服务，具体取决于用户配置 |
| Agent 联网检索 | 由宿主 Harness 提供的联网工具完成，不经插件代码 |

任何主机不在白名单内、解析到私网/本机地址、或使用非 HTTPS 时，下载会以明确错误终止（`PLUGIN_NETWORK_HOST_NOT_ALLOWED` / `PLUGIN_NETWORK_PRIVATE_HOST_FORBIDDEN` / `PDF_URL_INSECURE`）。

## 输入与文件安全

- PDF 上传与下载均校验 `%PDF-` 签名与 40 MiB 体积上限；下载内容按 SHA-256 内容寻址落盘，文件名经过控制字符清洗。
- 静态资产路由对路径做 resolve + 前缀校验，防目录穿越。
- 附件读取路由只暴露数据库中已登记的附件；上传的原始文件名仅用于展示。

## 已知剩余风险（如实披露）

- 导出功能依赖 `exceljs`。仓库根目录对 `uuid` 的 overrides 仅约束本项目安装，宿主可能解析出不同版本。评估依赖时应检查实际安装的依赖树。
- 根目录及 `web/` 各有依赖锁文件，维护时分别运行 `npm audit` 和 `npm audit --prefix web`，关注旧版传递依赖。
- 宿主沙箱语义（如私网拦截）在本插件内以本地兼容层实现，若宿主未来恢复 `network` 沙箱 API，将迁移回宿主实现。
- PDF 下载读取整个响应到内存（上限 40 MiB）；附件文件流同样整读。大规模并发使用可能占用较多内存。
