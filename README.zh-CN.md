<p align="center"><img src="docs/media/tylina.svg" width="72" alt="Tylina"></p>
<h1 align="center">Tylina for DeepSeek Harness</h1>
<p align="center"><strong>把精美的文档，写进你的 Agent 工作流。</strong></p>
<p align="center"><a href="README.md">English</a> · <strong>简体中文</strong></p>
<p align="center"><a href="https://tylina.github.io/">官网</a> · <a href="https://tylina.github.io/app/">体验 Web 版</a> · <a href="#安装与更新">安装</a></p>

在 DeepSeek Harness 中直接编辑排版后的 Typst 文档。与 Agent 共用工作区，从初稿、设计到 PDF 或 PowerPoint 交付。

![在 DeepSeek Harness 对话右侧编辑学术演示文稿](docs/media/harness-slides.png)

- **直接编辑成品**：点击排版后的页面写作；需要精细控制时，切换 Split 或打开 Source Lens。
- **与你的 Agent 一起创作**：共用会话工作区，提供文档工具、Typst Skills 和 MCP；模型与对话由 Harness 管理。
- **导入参考资料**：把 PDF、DOCX、PPTX 或 XLSX 转为可审阅的 Markdown；扫描 PDF 经确认后在本地 OCR，不依赖 Python。
- **从模板到交付**：模板库、字体、Slides Mode、演讲者模式与 PDF 或 PowerPoint 导出，都在同一个编辑器里。

## 安装与更新

已有 DeepSeek Harness？安装浏览器 WASM 版：

```sh
dsh plugin --profile web add dsh-tylina
dsh web
```

更新：

```sh
dsh plugin --profile web update dsh-tylina@latest
```

点击 **Tylina**，自动打开当前会话的工作区。双击 `.typ` 文件，或让 Agent 设置主文件。
切换会话时编辑器自动跟随；点击固定按钮可以留在原工作区。
WASM 在展开文件夹时读取目录项，仅加载所需文件和真实编译依赖；也可以通过右上角按钮在独立窗口打开。

安装 Better Sidebar 后，Tylina 会接入它的标签页；未安装时，使用自己的可调整宽度侧栏。

<details>
<summary><strong>原生版、环境要求与切换方式</strong></summary>

可以选择浏览器 WASM 或 Harness 主机上的原生编译。两种版本都会跟随当前会话，按需读取工作区文件；更新内容见 [Releases](https://github.com/tylina/dsh-tylina/releases)。

| 包 | 编译在哪里运行 | 适合 |
| --- | --- | --- |
| `dsh-tylina` | 用户浏览器中的 WASM Worker | 通用安装；不需要原生 Typst 可执行文件 |
| `dsh-tylina-native` | Harness 所在电脑的原生进程 | 希望使用原生编译性能 |

两版共用编辑器、工作区、模板和工具。原生版面向 macOS、Windows、Linux 的 x64/arm64；Linux 使用 glibc。
同一个 profile 中二选一。切换到原生版：

```sh
dsh plugin --profile web remove dsh-tylina
dsh plugin --profile web add dsh-tylina-native
```

原生版更新：`dsh plugin --profile web update dsh-tylina-native@latest`。
当前验证环境：Harness `0.1.2-rc.1`、`0.1.5-rc.1` 与 `0.1.5-rc.2`、Node.js 22.19+ 或 24、pnpm 11.9。
新装或更新后，重新启动正在运行的 Harness。
用 `dsh plugin --profile web list dsh-tylina --depth 0` 核对实际安装版本；原生版将包名换成 `dsh-tylina-native`。
插件也会在后台检查兼容的稳定核心 Skill release；下载后的集合只在下一次 Harness 启动时生效，
随插件打包的集合始终作为回退。

如果没有升级到刚发布的版本，可能是 [pnpm 11](https://github.com/pnpm/pnpm.io/blob/main/blog/releases/11.0.md)
的发布时间限制尚未解除；“Already up to date” 仍可能表示旧版。
可以稍后再试，或使用对应 [Release](https://github.com/tylina/dsh-tylina/releases) 中的指定版本更新命令。

</details>

## 在真实工作区里完成文档

把对话、文件与成品页面放在同一个工作区。让 Agent 准备初稿后，直接检查和修改排版结果，再导出交付。

<table>
<tr><td align="center" width="50%"><strong>在审阅旁打磨简历</strong><br><img src="docs/media/cv.png" height="230" alt="DeepSeek Harness 对话旁显示 Tylina 中完成的简历"></td><td align="center" width="50%"><strong>把乐谱从源码做到交付</strong><br><img src="docs/media/music.png" height="230" alt="DeepSeek Harness 对话旁显示 Tylina 中排版完成的乐谱"></td></tr>
</table>

## 你可以做什么

从模板开始，用自然语言和直接编辑共同完成作品。以下都是实际编译出的模板示例。

<table>
<tr><td align="center" width="50%"><strong>简历</strong><br><a href="https://tylina.github.io/#scenes"><img src="docs/media/cv-basic-resume.png" height="210" alt="简历"></a></td><td align="center" width="50%"><strong>海报</strong><br><a href="https://tylina.github.io/#scenes"><img src="docs/media/poster-pollux.png" height="210" alt="海报"></a></td></tr>
<tr><td align="center" width="50%"><strong>学术 Slides</strong><br><a href="https://tylina.github.io/#scenes"><img src="docs/media/slides-botanical-7.png" height="210" alt="学术 Slides"></a></td><td align="center" width="50%"><strong>图表</strong><br><a href="https://tylina.github.io/#scenes"><img src="docs/media/chart-area.png" height="210" alt="图表"></a></td></tr>
<tr><td align="center" width="50%"><strong>论文</strong><br><a href="https://tylina.github.io/#scenes"><img src="docs/media/paper-accelerated-jacow.png" height="210" alt="论文"></a></td><td align="center" width="50%"><strong>笔记</strong><br><a href="https://tylina.github.io/#scenes"><img src="docs/media/note-bananote.png" height="210" alt="笔记"></a></td></tr>
<tr><td align="center" width="50%"><strong>报告</strong><br><a href="https://tylina.github.io/#scenes"><img src="docs/media/report.png" height="210" alt="报告"></a></td><td align="center" width="50%"><strong>书籍</strong><br><a href="https://tylina.github.io/#scenes"><img src="docs/media/book-min-book.png" height="210" alt="书籍"></a></td></tr>
</table>

[探索 Tylina](https://tylina.github.io/) · [观看编辑演示](https://tylina.github.io/demo/) · [模板与截图来源](docs/media/ATTRIBUTIONS.md)

## 试着对 Agent 说

> 根据这个工作区里的论文，做一份 10 页学术报告。保留引用，添加演讲备注，检查版面后导出可编辑的 PowerPoint。

> 把我的经历整理成一页简历；用清晰的层级突出项目成果。

> 把 `references/report.pdf` 导入为新的 Markdown 资料文件，先告诉我提取警告，再把核实过的内容用于报告。

文档保存为标准 `.typ` 源码与资源，可继续本地编辑。模型请求由你配置的 Harness 提供商处理；
Tylina 不要求账号，也不提供中转模型服务器。

[开发与构建](docs/integration.md#build-and-install) · [MCP 接入](docs/integration.md#mcp-clients) · [反馈问题](https://github.com/tylina/dsh-tylina/issues)

## 许可证

[MIT](LICENSE)。此仓库提供 Harness 集成，[核心源码](https://github.com/tylina/tylina)已开源，并通过编译后的 npm 包分发。第三方模板与字体保留各自许可。
