# 公众号改写 Electron

这是把 `wechat-rewriter-pro` 工作流做成界面的本地 Electron 桌面程序。

## 启动

第一次使用建议双击：

```text
start_elton.bat
```

如果你想用标准拼写，也可以双击 `start_electron.bat`，两个入口效果一样。

也可以在当前目录运行：

```powershell
npm install
npm start
```

## 打包安装程序

运行：

```powershell
npm run dist
```

安装程序会生成在 `dist` 目录里。

## 以后怎么更新

保持 `package.json` 里的 `build.appId` 不变，只把 `version` 改成新的版本号，然后重新运行：

```powershell
npm run dist
```

把新生成的安装程序发给用户安装即可。因为应用 ID 和产品名不变，新安装包会作为同一个软件升级，不会变成另一个应用。

如果以后要做自动在线更新，可以再接入 `electron-updater`，但需要先确定更新包放在哪里，比如 GitHub Release、Gitee Release、对象存储或你自己的服务器。

## 检查更新功能

程序支持通过更新清单检查新版本。把 `update-source.json` 放到程序目录或用户数据目录，内容参考：

```json
{
  "manifestUrl": "https://example.com/wechat-rewriter/latest.json"
}
```

远端 `latest.json` 示例：

```json
{
  "version": "1.0.6",
  "downloadUrl": "https://example.com/公众号改写工作台-安装程序-1.0.6.exe",
  "notes": "修复问题并优化体验"
}
```

配置后，在程序里点击「帮助 -> 检查更新」即可检查新版本。

## 保存模型配置

点击「保存配置」会保存接口地址、模型、温度和密钥。下次打开程序会自动填入。

点击「获取模型」会使用当前接口地址和密钥请求 `/models`，并把返回的模型填入模型下拉候选。

## 使用流程

1. 粘贴公众号链接、网页链接，或直接粘贴原文。
2. 点击「抓取」或「分析素材」。
3. 选择目标读者、字数和文章风格。
4. 点击「生成标题」，把喜欢的标题填入「最终标题」。
5. 点击「重写正文」，满意后点击「润色定稿」。
6. 点击「保存 Markdown」，定稿会保存到桌面。

## 接口设置

程序使用 OpenAI-compatible 的 `/chat/completions` 接口。可在界面右侧填写：

- 接口：默认读取 `OPENAI_BASE_URL`，没有则为 `https://api.openai.com/v1`
- 模型：默认读取 `OPENAI_MODEL`
- API Key：默认读取 `OPENAI_API_KEY`

如果使用其他兼容服务，把接口地址、模型名和 Key 换成对应服务即可。

## 说明

- 这个版本不依赖 Python。
- 链接抓取由 Electron 主进程完成，遇到平台拦截时可以直接粘贴正文继续。
- 保存时会自动清理文件名里的非法字符，并避免覆盖桌面已有文件。
