# Hana Research

A **local-first literature workspace for DeepSeek Harness**, built for psychology and social science. Start with a PDF, keep interpretations next to the passages they refer to, and return to the source page when you write. For a review, track screening decisions and extracted evidence across papers.

[![Beta](https://img.shields.io/badge/Beta-0.7.0--beta.1-245cf3)](https://github.com/zhoupengyun572-cell/dsh-hana-research/releases/tag/v0.7.0-beta.1)
[![CI](https://github.com/zhoupengyun572-cell/dsh-hana-research/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/zhoupengyun572-cell/dsh-hana-research/actions/workflows/ci.yml)
[![MIT](https://img.shields.io/badge/license-MIT-18735b)](LICENSE)
[中文](README.md) · [Install](#install) · [User guide in Chinese](docs/USER_GUIDE.md) · [Changelog](CHANGELOG.md) · [Issues](https://github.com/zhoupengyun572-cell/dsh-hana-research/issues/new/choose)

![PDF reader showing highlighted text alongside notes linked to the same page](docs/images/reader-workspace.png)

## What's new in 0.7.0-beta.1

Open a project with papers to see the screening ledger and evidence matrix. For a single paper, jump straight from the library to its local PDF. The interface is primarily in Simplified Chinese.

| Project library | Evidence workflow |
| --- | --- |
| ![Project cards with reading progress](docs/images/project-library.png) | ![PRISMA ledger with screening decisions and extraction status](docs/images/evidence-workflow.png) |
| Switch between cards and a list. Progress measures the proportion of papers marked as read in each project. | Check counts at each stage and open a paper to record a decision or extract evidence. |
| **Academic search** | **Local library** |
| ![Search results grouped by source](docs/images/academic-search.png) | ![Local papers and PDF availability](docs/images/library-search.png) |
| Filter the returned set by source, year or PDF link. The AI summary covers the original result set. | Search by DOI, author, journal or abstract. Distinguish local files, external links and metadata-only records. |

Screenshots use sample projects, a synthetic PDF and simulated search and AI results. A new installation starts empty.

## Install

You need [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), the `dsh` command and a Node.js runtime of at least 22.13. Select **one** command for your active profile.

**Desktop**

```powershell
dsh plugin --profile desktop add "github:zhoupengyun572-cell/dsh-hana-research#v0.7.0-beta.1"
```

**Web**

```powershell
dsh plugin --profile web add "github:zhoupengyun572-cell/dsh-hana-research#v0.7.0-beta.1"
```

Restart Harness and open **科研** at the bottom of the sidebar. If `dsh` is unavailable, check your Harness CLI installation and PATH, then reopen the terminal.

**Upgrade.** Quit Harness and back up the entire `$DSH_HOME/plugin-data/hana-research/` directory. The default home is `.dsh` in your user directory. Repeat the matching command above to pin this version. Upgrading from 0.5.0-beta.1 keeps **schema v22**.

**Local package.** Download the `.tgz` and `.sha256` files from [Releases](https://github.com/zhoupengyun572-cell/dsh-hana-research/releases/tag/v0.7.0-beta.1). In PowerShell, compare the hash to the checksum file before installing. Keep the archive in place if your profile references it.

```powershell
Get-FileHash .\dsh-hana-research-0.7.0-beta.1.tgz -Algorithm SHA256
dsh plugin --profile desktop add "./dsh-hana-research-0.7.0-beta.1.tgz"
```

To uninstall, run `dsh plugin --profile desktop remove dsh-hana-research`. Substitute `web` for the web profile. Research data stays on disk.

## Try it with one paper

1. Choose **项目库 → 新建项目** to create a project, then **上传 PDF** to upload a PDF up to 40 MiB.
2. In **学术检索**, try `sleep quality emotion regulation`. Select the destination project before importing. A metadata record may have no downloadable full text.
3. Highlight a passage, add your interpretation and follow the excerpt back to its page. Use **导出笔记** to export project notes.
4. For systematic reviews, open **证据工作流** to check screening and extraction progress.

## Capabilities and limits

| Task | Tools |
| --- | --- |
| Discover | OpenAlex, Crossref, arXiv, PubMed, saved searches, journal monitoring and topic subscriptions |
| Search locally | Metadata filters and page-level full-text search for indexed PDFs with extractable text |
| Read | Thumbnails, focus mode, annotations, structured excerpts, summaries and links between papers |
| Review | Title/abstract and full-text screening, dual review, arbitration, optional AI suggestions and a PRISMA 2020 ledger |
| Synthesize | Custom extraction fields, RoB 2, ROBINS-I, GRADE and evidence matrices. Researchers make the final decisions |
| Export and collaborate | Markdown, DOCX, PDF, CSV, XLSX, BibTeX and RIS depending on content. 21 Harness agent tools with approval for writes |

**Data.** PDFs, notes and the SQLite database are stored locally. Online searches and citation checks send queries to external services. AI summaries, translations and agent interactions may send selected content to the model provider configured in Harness. Review your settings and the [data policy](SECURITY.md) before using sensitive material.

**Compatibility.** The manifest lists Harness `0.1.0-rc.13`, `0.2.2-rc.1` and `0.3.0-rc.5`. The redesigned workspace was checked with sample data in an isolated Windows web profile. CI targets Windows and Ubuntu. Full desktop acceptance testing on Linux and macOS is still pending.

## Development

```bash
npm ci
npm ci --prefix web
npm run build
npm test
npm pack --dry-run
```

The reader source lives in `web/src/`. Built assets ship with the plugin. Tests cover storage, APIs, UI interactions, the editor, package contents and size.

[Technical overview](docs/PLUGIN_OVERVIEW.md) · [Contributing](CONTRIBUTING.md) · [Report a bug](https://github.com/zhoupengyun572-cell/dsh-hana-research/issues/new?template=bug_report.yml) · [Request a feature](https://github.com/zhoupengyun572-cell/dsh-hana-research/issues/new?template=feature_request.yml) · [Third-party notices](THIRD_PARTY_LICENSES.md) · [MIT license](LICENSE)
