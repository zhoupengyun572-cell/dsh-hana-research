# Hana Research

**Find papers, annotate PDFs, compare studies and draft a literature review inside DeepSeek Harness.** Designed for psychology and social science, Hana Research links a note to the page where you found the evidence. As the project grows, you can track screening decisions, compare studies in a spreadsheet and check references in a draft.

[![Beta](https://img.shields.io/badge/Beta-0.7.0--beta.1-245cf3)](https://github.com/zhoupengyun572-cell/dsh-hana-research/releases/tag/v0.7.0-beta.1)
[![CI](https://github.com/zhoupengyun572-cell/dsh-hana-research/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/zhoupengyun572-cell/dsh-hana-research/actions/workflows/ci.yml)
[![MIT](https://img.shields.io/badge/license-MIT-18735b)](LICENSE)
[中文](README.md) · [Install](#install) · [Quick start](#try-it-with-one-paper) · [User guide in Chinese](docs/USER_GUIDE.md) · [Changelog](CHANGELOG.md) · [Issues](https://github.com/zhoupengyun572-cell/dsh-hana-research/issues/new/choose)

## What would you like to do?

| Goal | Where to start | What you get |
| --- | --- | --- |
| Explore a research question | [Search and alerts](#search-and-journal-updates) | Results from four databases, related work and citation links |
| Recover a passage from a forgotten paper | [Local search](#library-and-full-text-search) | Paper title, page number and a highlighted snippet |
| Prepare a paper for a reading group | [PDF reader](#reading-and-page-linked-notes) | Annotated PDF, excerpts, interpretations and a structured summary |
| Manage multiple projects | [Projects and tasks](#projects-and-tasks) | Reading progress, paper roles, tasks and notes for each project |
| Decide which studies to include | [Screening and PRISMA](#screening-and-prisma) | Two-stage decisions, exclusion reasons, disagreements and a flow diagram |
| Compare studies or scales | [Evidence matrix](#coding-and-evidence-matrix) | A table with custom columns that exports to Excel |
| Record how much confidence to place in the evidence | [Quality assessment](#risk-of-bias-and-certainty) | Study-level judgments and GRADE profiles by outcome |
| Write a review and check citations | [Drafts and citations](#review-drafts-and-citation-checks) | A sectioned draft and references to check |
| Ask an assistant to pick up where you left off | [Harness agent](#working-with-the-harness-agent) | Answers grounded in project records and proposed actions for approval |

[Export formats](#export-formats) · [Data and limits](#data-and-limits) · [Install](#install)

![An example PDF alongside three excerpts with separate interpretations and page links](docs/images/reader-workspace.png)

> **A running example**　How does last night's sleep relate to the way the same adolescent regulates emotions the next day? Follow this question from search to review. Screenshots use a sample library, a synthetic PDF and illustrative search and AI responses. A new library starts empty. The interface is primarily in Simplified Chinese.

## Search and journal updates

**科研 → 文献中心 → 学术检索**

Try `sleep quality emotion regulation adolescents`. The plugin queries OpenAlex, Crossref, arXiv and PubMed in parallel. It deduplicates by DOI when available and uses normalized titles for records without one. A source outage still leaves results from the others available.

- **Narrow the results.** Filter the returned set by source, year or PDF link. Expand a title to read its abstract. The AI overview covers the original query, and recommendations retain their original numbering.
- **Follow the literature.** Use a paper's menu to browse related papers, references and citing studies where OpenAlex has coverage.
- **Save the useful records.** Pick a target project and bookmark a record or import an available open PDF. A link does not guarantee access. You can upload a copy you have permission to use.

![Academic search with four sources, filters, import actions and a query-wide AI overview](docs/images/academic-search.png)

### Return to a topic over time

Save and name a search. Enable new-result alerts to highlight additions **when you rerun it**. In the journal panel, look up a journal by ISSN, subscribe, pause updates or request an AI brief. Older records from journal sync may be pruned as issues rotate. Favorites, project papers and papers with local attachments are retained. You can also ask the agent to subscribe to a topic and report relevant journal updates after a sync.

## Library and full-text search

| Tab | What it searches | A good reason to use it |
| --- | --- | --- |
| 库内查找 | Saved titles, authors, abstracts, journals, topics and DOIs | Check whether you already have a paper |
| 学术检索 | External academic databases | Look for newer work on the question |
| PDF 全文 | Indexed text from local PDFs | Find every paper that mentions a morning questionnaire |

Full-text hits include page numbers and highlighted snippets. Open a linked project PDF to read the passage in context. Check or rebuild the index if a recent import is missing. Image-only scans need an existing text layer for search. OCR is unavailable.

<details>
<summary>Library view, filters and duplicate checks</summary>

![Local library with favorites, reading states and file availability](docs/images/library-search.png)

Combine collections, favorites, local attachments, reading status and methods. Sort by year, citation count, priority or title. Sidebar counts cover the entire library. The list shows matches for your filters.

Use **文献工具 → 重复文献检查** to compare DOIs, normalized titles, authors and years. Choose the record to keep. Conflicting data can block a merge. Undo a merge before making another data change.

</details>

## Reading and page-linked notes

Open a PDF from a project or upload one with **上传 PDF**. Navigate by outline, thumbnails, text search or annotations. The reader remembers your position. Focus mode hides the sidebars temporarily.

1. **Select a passage.** In the example, participants report their sleep and next-day emotions over fourteen days. Highlight, underline, strike through or turn the passage into an excerpt.
2. **Write your interpretation separately.** For instance, “Check whether the authors distinguish day-to-day changes within each person from stable differences between people.”
3. **Organize the evidence.** Record the research question, method and sample, limitations and intended section. Filter by category, tag, importance or review status.
4. **Reuse it.** Insert a citation card in the paper summary or create a follow-up task. Click the card or excerpt to check the source page.

A new paper summary offers ten editable sections covering the question, theory, hypotheses, method, sample and measures, results, conclusion, limitations, implications for this project and open questions. Existing notes are preserved.

Ask AI to explain selected text or use **翻译全文** to create a separate Chinese Markdown translation. Completed passages can be reused. Translation consumes model quota.

## Projects and tasks

**科研 → 项目库 → 新建项目**

The same paper can be central to a sleep review and serve as a methods reference in another project. Assign a role in each project, including background or comparison study.

![Projects grouped by status with reading progress and note counts](docs/images/project-library.png)

Search projects by name or keyword, switch between cards and lists, and filter by active, completed or archived status. Progress is the share of papers marked as read in that project. Totals count a paper once per project. The PDF reader tracks page position independently.

The overview shows recent activity, gaps and possible next steps. Under **任务与笔记**, attach a task to a paper, add a priority or due date, mark it complete or reopen it. Expand a paper to edit its project notes.

<details>
<summary>See a project task list and notes grouped by source</summary>

![Tasks for checking timing, separating sleep measures and verifying the sample age range](docs/images/research-tasks.png)

</details>

## Screening and PRISMA

**Project → 证据工作流 → 文献筛选**

For a reading list, skip ahead to [export formats](#export-formats). For a systematic review, record how each study reached the final set.

![Project workflow with the PRISMA ledger, decisions and a preview of the evidence matrix](docs/images/evidence-workflow.png)

1. Define eligibility criteria, such as adolescent participants and measures of both sleep and emotion regulation.
2. Record title and abstract decisions. For example, exclude a paper that reports sleep habits alone and record the missing outcome.
3. Track full-text retrieval and assess the actual sample, measures and design. Keep reasons for each stage.
4. In dual mode, reviewers enter their decisions separately. The interface hides the other judgment until both submit. Review agreement and adjudicate disagreements. Both sets of judgments live in the same local library. Multi-user cloud sync is unavailable.

**Optional AI pre-screening** uses the criteria, titles and abstracts to suggest inclusion, exclusion or uncertainty with reasons and confidence. Pause, resume or cancel a run. Compare suggestions against human decisions. AI results stay separate from human judgments and main PRISMA counts.

<details>
<summary>See the screening criteria, dual review and AI controls</summary>

![Screening panel with separate title and abstract, full-text and final inclusion counts](docs/images/screening-panel.png)

</details>

### Where did the other papers go?

Log each search batch with the source, date, query, result count and removals. The PRISMA ledger combines these records with retrieval and screening decisions, flagging missing data.

In this example, **9 records** minus **3 duplicates** leave **6 to screen**. One fails the abstract screen. Of the five full texts sought, four have been retrieved, assessed and included. One is still being sought. You can see why the library contains six papers and the review currently includes four.

![PRISMA flow from nine initial records to four included studies and one pending retrieval](docs/images/prisma-ledger.png)

## Coding and evidence matrix

Choose **更多 → 研究编码字段** to set up your fields. Enter data in **证据提取** and compare papers in **证据矩阵**.

Coding means asking the same questions of each paper. A study about subjective sleep quality may answer a different question from one about hours slept. Compare the measures before combining findings.

| Illustrative study | Design | Sleep measure | Timing | Question to check |
| --- | --- | --- | --- | --- |
| Sleep and next-day regulation | Daily diary | Subjective quality | Morning and evening | Are within-person and between-person effects separate? |
| Adolescent sleep rhythms | Daily diary | Sleep onset | School days and weekends | Are both day types reported separately? |
| Sleep duration and recovery | Cross-sectional survey | Hours slept | Single measurement | Can the design establish next-day ordering? |

Start with the general empirical research, systematic review/meta-analysis or scale development template. The latter includes factor structure, reliability and validity. Define text, numeric, single-choice, multiple-choice and yes/no fields. Set required fields and check which records remain incomplete.

The matrix combines roles, screening decisions, exclusion reasons, note summaries, tags and custom columns. Export to Excel for further comparison. Link papers to record support, disagreement or citation. You can record effect sizes. The plugin does not compute pooled effects, heterogeneity or forest plots.

## Risk of bias and certainty

**Project → 质量评价**

- **Individual studies.** Record domain judgments and supporting evidence. Choose the built-in psychology framework, RoB 2 (2019), ROBINS-I (2016) or ROBINS-I V2 (2025 draft). Select a method appropriate to the design and document the version. Dual assessment keeps both initial records and the resolution.
- **An outcome across studies.** In GRADE, record outcome importance, the contributing studies and reasons to raise or lower certainty. Review the suggestion and confirm the final rating yourself.

<details>
<summary>See the assessment board and GRADE controls</summary>

![Assessment board with framework selection, dual review and export controls](docs/images/quality-assessment.png)

</details>

## Review drafts and citation checks

**Project → 综述草稿**

Harness can draft a Chinese Markdown review covering background, evidence, methods, open disputes and next steps. The current version includes up to **30 bibliographic records and 80 notes** in the prompt, with the first **200 characters per note**. It does not read the full PDF collection for this step. Check important points against the papers, especially in a large project.

The plugin attempts to verify identifiable references using Crossref and OpenAlex. It flags problems while preserving the draft.

| Status | Next check |
| --- | --- |
| Verified | The metadata agrees. Read the paper to check whether it supports the claim |
| Field conflict | Compare titles, publication years, journals and DOIs across versions |
| No record found | Check the publisher or another index before concluding a citation is spurious |
| Manual review | Resolve partial coverage, translation differences or unavailable sources |

## Working with the Harness agent

**研究助手** in the project or **交给 Agent** in the reader prepares a draft with relevant context such as the project, paper and page. Review and edit it before sending. Try these requests.

> Which core papers in this project have a PDF but no notes? Suggest two to read next and explain why.

> Using only my project notes, separate sleep duration from subjective quality. Include titles and recorded page numbers. Flag anything I should verify.

> Propose a high-priority task to check the timing of the morning and evening questionnaires. Show me the target project before saving.

There are **21 agent tools**. The agent can initiate 12 read-only tools. The other nine require Harness approval and leave local audit records.

<details>
<summary>See the tool groups and permissions</summary>

| Task | Read | Approval required |
| --- | --- | --- |
| Plan | Research context, project brief, project list, task list | Create a task, complete or reopen a task |
| Discover | Search external literature or project papers | Save a result, add a paper to a project |
| Read | Reader context, project notes, tags, AI screening results | Create, edit or delete notes |
| Monitor | Subscriptions, journal updates | Subscribe or unsubscribe |

</details>

## Export formats

| Material | Formats |
| --- | --- |
| Project notes with sources, pages and tags | Markdown, Word (DOCX), PDF |
| Reader annotations | Annotated PDF |
| Translated document | Markdown |
| Single paper or favorites | BibTeX for a paper, BibTeX or RIS for favorites |
| Evidence matrix | Excel (XLSX), CSV, Markdown |
| PRISMA | SVG flow diagram, CSV ledger, JSON source data |
| Quality assessment | Assessment and GRADE profile CSV files, full audit JSON |

<details>
<summary>See the project notes export dialog</summary>

![Project notes export options for Markdown, Word and PDF](docs/images/notes-export.png)

</details>

## Data and limits

Local reading, notes, indexed full-text search, manual screening, coding and exports work without a model. Online searches, journal sync, citation checks and PDF retrieval contact external services. AI features and agent interactions may send relevant text to the configured model provider and consume quota. Check the [data policy](SECURITY.md) before using sensitive material. Back up the full data directory to preserve the SQLite database, attachments and notes.

**Compatibility.** The manifest lists Harness `0.1.0-rc.13`, `0.2.2-rc.1` and `0.3.0-rc.5`. The redesigned workspace was checked with sample data in an isolated Windows web profile. CI targets Windows and Ubuntu. Full desktop acceptance testing on Linux and macOS is still pending.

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
