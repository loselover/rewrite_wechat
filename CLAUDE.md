# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目定位

Electron 桌面程序「公众号改写工作台」（Windows 单体应用，不依赖 Python）。把公众号链接/网页/原文经过「抓取 → 分析 → 选风格 → 选标题 → 重写 → 润色 → 配图 → 保存 → 排版复制」八步流程，调用 OpenAI 兼容的 `/chat/completions` 接口产出最终 Markdown。

## 常用命令

```powershell
npm install              # 首次或依赖变更后
npm start                # 启动开发应用（= electron .）
npm run check            # 用 node --check 校验 main.js / preload.js / src/renderer.js 语法
npm run pack             # electron-builder --dir：本地解包构建，不打安装程序
npm run dist             # electron-builder --win nsis：在 dist/ 生成 NSIS 安装程序
```

发版只需在 `package.json` 改 `version`，再 `npm run dist`。`build.appId` 必须保持 `com.local.wechat-rewriter-workbench` 不变，否则用户那边会变成另一个应用而不是升级。

无单元测试。语法用 `npm run check`，功能验证靠 `npm start` 手动跑流程。

## 进程与文件分工

三段式 Electron，严格的 `contextIsolation`：

- **`main.js`（主进程，1166 行）**：所有 IPC handler、HTTP 抓取、AI 调用、文件读写、`safeStorage` 密钥加解密、`electron-builder` 打包入口、更新检查、剪贴板与窗口控制。**SYSTEM_PROMPT 写死在这里**（11–45 行），改提示词必须改 `main.js`，不能在渲染层覆盖。
- **`preload.js`**：通过 `contextBridge.exposeInMainWorld("wechatApp", …)` 暴露 IPC。每新增主进程 handler，必须同步在 `preload.js` 加白名单方法，否则渲染层访问不到。
- **`src/renderer.js`（渲染进程，1512 行）**：UI 全部逻辑、八步流程编排、调用 `window.wechatApp.*`。`STYLE_LIBRARY`、`POLISH_DIRECTIONS`、`FORMAT_THEMES`、`FORMAT_LAYOUTS` 都定义在这里。**注意**：风格库共 14 项，必须与 `main.js` 的 `SYSTEM_PROMPT` 中风格库保持一致，改一处就要同步改另一处。
- **`src/index.html` / `src/styles.css`**：自绘无系统标题栏（`frame: false`），最小化/最大化/关闭按钮通过 IPC 走 `window:*`。
- **`start_electron.bat` / `build_installer.bat`**：给非开发者用户的双击入口，做了 `node_modules` 存在性判断。

## 关键调用链

1. **抓取**：`renderer → wechatApp.fetchArticle(url) → ipc article:fetch → normalizeArticleUrl → fetch（公众号用 iPhone WeChat UA + Referer） → extractArticle`。
   - 公众号专辑/主页链接被 `isWechatUnsupportedUrl` 显式拒绝，只接受 `mp.weixin.qq.com/s/...`。
   - 正文 <120 字直接报错让用户改成粘贴正文，不要静默成功。
2. **AI 调用**：`renderer.chat() → wechatApp.chat() → ipc ai:chat → callChatCompletion`。
   - `chatEndpoint()` 自动识别用户填的接口尾缀，支持 `/v1`、`/v1/chat/completions`、`/v1/responses` 三种形态。
   - `fetchTextWithRetry()` 对 408/429/5xx 做最多 3 次指数退避重试。
   - `apiErrorMessage()` 输出包含 baseUrl/endpoint/model/重试次数的中文错误，**修改重试逻辑时同步调整文案**，渲染层会原样 toast。
3. **配置持久化**：`loadUserConfig`/`writeUserConfig` 都走 `app.getPath("userData")/config.json`。API Key 用 `safeStorage` 加密成 base64 存 `apiKeyEncrypted`，未启用 DPAPI 时降级明文存 `apiKey` —— 改这块要同时考虑两条路径。
4. **保存稿件**：`file:saveMarkdown` 会**创建独立文件夹**而非单文件（`uniqueFolderPath`），把内联图与封面拷进 `images/`，并用 `rewriteArticleImagePaths` 把正文中的本地图片路径替换为相对 `images/xxx`。`cleanArticleMarkdown` 会在出现「正文后另附」「最终检查结果」等说明性 stop pattern 时截断，防止 AI 把元信息混进定稿。

## 风格与提示词约定

- 默认目标读者、字数、温度在渲染层；正文 1000–1200 字、不用表情、不用标题党是主提示词硬约束。
- 八步流程的 prompt 拼接全在 `renderer.js` 1280–1430 行附近，每步的 `temperature` 都不同（分析 0.35、风格 0.45、标题 0.8、重写 0.65、润色 0.5）。调整温度时要在调用处传第二参数，不要改全局默认。
- `STYLE_LIBRARY`（14 种）与 `POLISH_DIRECTIONS`（10 种）的顺序会出现在下拉菜单，第一项作为默认值。

## 更新机制

`update:check` 按 `WECHAT_REWRITER_UPDATE_URL` env → `userData/update-source.json` → 应用目录 → 源码目录 顺序查找清单地址，再拉取远端 `latest.json` 比较版本。`compareVersions` 是宽松的 `部分.split(/[.-]/)`，不严格符合 semver，对 `1.0.6-beta.1` 这种要谨慎。两个 `*.example.json` 是给用户的示例，不是程序读取项。

## Windows 与 PowerShell 注意

- 主进程里所有路径使用 `path.join`/`path.resolve`，渲染层不要直接拼字符串路径。
- `sanitizeFilename` 会剥掉 Windows 非法字符并去尾点，保存逻辑依赖它，不要绕开。
- 默认保存目录是 `Documents/公众号改写文稿`（`defaultSaveDir`），不是桌面，README 那句「保存到桌面」是旧文案，**以代码为准**。
- 在 PowerShell 终端运行命令用 `;` 分隔，不要用 `&&`。

## 红线

- 改 SYSTEM_PROMPT 一定改 `main.js`；改风格库一定主进程+渲染层一起改。
- 新增 IPC handler → 同步 `preload.js` 白名单 → 渲染层才能用，三处缺一不可。
- `package.json` 的 `build.files` 必须包含新增的源码路径，否则打出来的安装包跑不起来。
- 不要把 `config.json`、API Key、用户实际链接提交进任何示例文件。
