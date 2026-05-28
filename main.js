const { app, BrowserWindow, Menu, ipcMain, safeStorage, shell, dialog, clipboard } = require("electron");
const fs = require("node:fs/promises");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const APP_TITLE = "公众号改写工作台";
const UPDATE_SOURCE_FILENAME = "update-source.json";
const USER_CONFIG_FILENAME = "config.json";
const RECOMMENDED_BASE_URL = "https://huganya.top/v1";

const SYSTEM_PROMPT = `
你是一位资深微信公众号内容主编。请严格按照「抓取/查看原文 -> 选择风格 -> 选择标题 -> 执行重写 -> 润色定稿 -> 保存 -> 排版复制」的思路工作。

总规则：
1. 使用中文输出。
2. 不编造事实、数据、出处、人物身份、研究结论。原文没有的信息，不要写成确定事实。
3. 避免大段复刻原文，用新的结构、表达和叙事完成改写。
4. 默认全文 1000-1200 字，除非用户另有要求。
5. 默认不用表情符号，不用夸张标题党，不用「点赞、在看、转发」硬性话术。

公众号排版规范：
- 标题 15-30 个中文字，制造好奇心或价值感，但不要标题党。
- 开头前三行用具体场景、问题、数据或反常识观点切入，禁止「随着……的发展」「众所周知」「在当今社会」等套话。
- 每段 3-5 行，最多不超过 6 行，段落之间空行分隔。
- 语言口语化但不随意，具体而非抽象，多用「你」。
- 关键处可加粗，但不要过度。
- 结尾保留自然互动引导，不使用强硬求赞话术。
- 正文里不要出现「原文提到」「根据原文」「上文说」等暴露改写过程的表达。

风格库：
1. 干货科普型：适合知识、技术、健康、科学解释。结构：痛点 -> 概念 -> 例子 -> 方法 -> 总结。
2. 观点洞察型：适合行业分析、热点评论、趋势判断。结构：现象 -> 分析 -> 判断 -> 启发。
3. 故事叙事型：适合人物、品牌、案例、经历。结构：场景 -> 冲突 -> 转折 -> 感悟。
4. 清单实用型：适合方法、工具、避坑、资源整理。结构：痛点 -> 编号清单 -> 使用建议。
5. 对话访谈型：适合专家观点、问答整理、圆桌内容。结构：人物 -> Q&A -> 精华总结。
6. 新闻解读型：适合新闻稿、政策、事件。结构：发生了什么 -> 为什么重要 -> 影响谁 -> 后续怎么看。
7. 深度长文型：适合复杂议题、研究、产业变化。结构：问题 -> 背景 -> 多层分析 -> 结论。
8. 案例复盘型：适合项目、商业案例、失败/成功经验。结构：背景 -> 做法 -> 结果 -> 原因 -> 可借鉴点。
9. 实操教程型：适合教程、流程、工具使用。结构：准备 -> 步骤 -> 注意事项 -> 常见问题。
10. 情绪共鸣型：适合生活、成长、养老、亲子、职场感受。结构：场景共鸣 -> 问题展开 -> 温和解释 -> 安慰/建议。
11. 商业分析型：适合公司、产品、市场、战略。结构：表象 -> 商业逻辑 -> 竞争格局 -> 机会风险。
12. 研究解读型：适合论文、报告、医学/科学研究。结构：研究问题 -> 方法/样本 -> 发现 -> 局限 -> 普通人启发。
13. 人设口播型：适合视频号、小红书转公众号、个人 IP。结构：一句钩子 -> 口语解释 -> 个人判断 -> 行动建议。
14. 轻幽默陪伴型：适合轻知识、生活方式、泛科普。结构：轻松场景 -> 反差 -> 知识点 -> 结尾回扣。
`.trim();

function createWindow() {
  const win = new BrowserWindow({
    width: 1360,
    height: 860,
    minWidth: 1120,
    minHeight: 720,
    title: APP_TITLE,
    frame: false,
    backgroundColor: "#f4f1ea",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile(path.join(__dirname, "src", "index.html"));
}

function compareVersions(left, right) {
  const leftParts = String(left || "0").replace(/^v/i, "").split(/[.-]/).map((part) => Number.parseInt(part, 10) || 0);
  const rightParts = String(right || "0").replace(/^v/i, "").split(/[.-]/).map((part) => Number.parseInt(part, 10) || 0);
  const length = Math.max(leftParts.length, rightParts.length);

  for (let index = 0; index < length; index += 1) {
    const leftValue = leftParts[index] || 0;
    const rightValue = rightParts[index] || 0;
    if (leftValue > rightValue) {
      return 1;
    }
    if (leftValue < rightValue) {
      return -1;
    }
  }

  return 0;
}

async function readJsonFile(filePath) {
  const raw = await fs.readFile(filePath, "utf8");
  return JSON.parse(raw);
}

function userConfigPath() {
  return path.join(app.getPath("userData"), USER_CONFIG_FILENAME);
}

function defaultSaveDir() {
  return path.join(app.getPath("documents"), "公众号改写文稿");
}

function normalizeSaveDir(input) {
  const value = String(input || "").trim();
  if (!value) {
    return defaultSaveDir();
  }

  return path.resolve(value);
}

function defaultModelConfig() {
  return {
    baseUrl: process.env.OPENAI_BASE_URL || RECOMMENDED_BASE_URL,
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    apiKey: process.env.OPENAI_API_KEY || "",
    temperature: 0.65,
    imageModel: process.env.OPENAI_IMAGE_MODEL || ""
  };
}

function normalizeModelConfig(input = {}) {
  const defaults = defaultModelConfig();
  const temperature = Number(input.temperature);

  return {
    baseUrl: String(input.baseUrl || defaults.baseUrl).trim(),
    model: String(input.model || defaults.model).trim(),
    apiKey: String(input.apiKey ?? defaults.apiKey).trim(),
    temperature: Number.isFinite(temperature) ? temperature : defaults.temperature,
    imageModel: String(input.imageModel ?? defaults.imageModel).trim()
  };
}

function encryptSecret(value) {
  const text = String(value || "");
  if (!text) {
    return { value: "", encrypted: false };
  }

  if (safeStorage.isEncryptionAvailable()) {
    return {
      value: safeStorage.encryptString(text).toString("base64"),
      encrypted: true
    };
  }

  return { value: text, encrypted: false };
}

function decryptSecret(value, encrypted) {
  const text = String(value || "");
  if (!text) {
    return "";
  }

  if (encrypted && safeStorage.isEncryptionAvailable()) {
    return safeStorage.decryptString(Buffer.from(text, "base64"));
  }

  return text;
}

async function loadUserConfig() {
  try {
    return await readJsonFile(userConfigPath());
  } catch {
    return {};
  }
}

async function writeUserConfig(nextConfig) {
  await fs.mkdir(app.getPath("userData"), { recursive: true });
  await fs.writeFile(userConfigPath(), JSON.stringify(nextConfig, null, 2), "utf8");
}

async function loadSaveDir() {
  const saved = await loadUserConfig();
  return normalizeSaveDir(saved.saveDir);
}

async function saveSaveDir(input) {
  const saveDir = normalizeSaveDir(input);
  const existing = await loadUserConfig();
  const nextConfig = {
    ...existing,
    saveDir,
    updatedAt: new Date().toISOString()
  };

  await fs.mkdir(saveDir, { recursive: true });
  await writeUserConfig(nextConfig);
  return saveDir;
}

async function loadModelConfig() {
  const saved = await loadUserConfig();
  const modelConfig = saved.modelConfig || {};
  const apiKey = decryptSecret(modelConfig.apiKeyEncrypted || modelConfig.apiKey, Boolean(modelConfig.apiKeyEncrypted));
  const savedBaseUrl = String(modelConfig.baseUrl || "").trim();
  const baseUrl = savedBaseUrl === "https://api.openai.com/v1" && !apiKey
    ? RECOMMENDED_BASE_URL
    : savedBaseUrl;

  return normalizeModelConfig({
    ...modelConfig,
    baseUrl,
    apiKey
  });
}

async function saveModelConfig(input) {
  const existing = await loadUserConfig();
  const modelConfig = normalizeModelConfig(input);
  const secret = encryptSecret(modelConfig.apiKey);
  const nextConfig = {
    ...existing,
    modelConfig: {
      baseUrl: modelConfig.baseUrl,
      model: modelConfig.model,
      temperature: modelConfig.temperature,
      imageModel: modelConfig.imageModel,
      ...(secret.encrypted
        ? { apiKeyEncrypted: secret.value }
        : { apiKey: secret.value })
    },
    updatedAt: new Date().toISOString()
  };

  await writeUserConfig(nextConfig);

  return {
    modelConfig,
    configPath: userConfigPath(),
    encrypted: secret.encrypted
  };
}

async function findUpdateManifestUrl() {
  const envUrl = process.env.WECHAT_REWRITER_UPDATE_URL || process.env.UPDATE_MANIFEST_URL;
  if (envUrl) {
    return envUrl;
  }

  const candidates = [
    path.join(app.getPath("userData"), UPDATE_SOURCE_FILENAME),
    path.join(path.dirname(process.execPath), UPDATE_SOURCE_FILENAME),
    path.join(__dirname, UPDATE_SOURCE_FILENAME)
  ];

  for (const candidate of candidates) {
    try {
      const config = await readJsonFile(candidate);
      const url = config.manifestUrl || config.url || config.updateManifestUrl;
      if (url) {
        const value = String(url);
        if (/^https?:\/\//i.test(value) || /^file:\/\//i.test(value) || path.isAbsolute(value)) {
          return value;
        }
        return path.resolve(path.dirname(candidate), value);
      }
    } catch {
      // Missing or invalid optional update source files are ignored.
    }
  }

  return "";
}

async function fetchUpdateManifest(manifestUrl) {
  if (/^https?:\/\//i.test(manifestUrl)) {
    const response = await fetch(manifestUrl, {
      headers: {
        Accept: "application/json,text/plain;q=0.9,*/*;q=0.8",
        "User-Agent": `WeChatRewriter/${app.getVersion()}`
      }
    });
    const text = await response.text();
    if (!response.ok) {
      throw new Error(`更新源返回 ${response.status}：${text.slice(0, 300)}`);
    }
    return JSON.parse(text);
  }

  if (/^file:\/\//i.test(manifestUrl)) {
    const filePath = decodeURIComponent(new URL(manifestUrl).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
    return readJsonFile(filePath);
  }

  if (path.isAbsolute(manifestUrl)) {
    return readJsonFile(manifestUrl);
  }

  throw new Error("更新源必须是 http(s) 地址、file:// 地址或本地绝对路径。");
}

function normalizeUpdateManifest(manifest) {
  const latestVersion = String(manifest.version || manifest.latestVersion || "").trim();
  const downloadUrl = String(manifest.downloadUrl || manifest.url || manifest.installerUrl || "").trim();
  const notes = String(manifest.notes || manifest.releaseNotes || manifest.description || "").trim();
  const publishedAt = String(manifest.publishedAt || manifest.date || "").trim();

  if (!latestVersion) {
    throw new Error("更新清单缺少 version 字段。");
  }

  return {
    latestVersion,
    downloadUrl,
    notes,
    publishedAt
  };
}

function decodeHtml(value) {
  const entities = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: "\"",
    apos: "'",
    nbsp: " "
  };

  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (_, name) => entities[name.toLowerCase()] || `&${name};`);
}

function stripTags(html) {
  return decodeHtml(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, "")
      .replace(/<svg[\s\S]*?<\/svg>/gi, "")
      .replace(/<(p|br|h[1-6]|li|blockquote|section|div|article)[^>]*>/gi, "\n")
      .replace(/<\/(p|h[1-6]|li|blockquote|section|div|article)>/gi, "\n")
      .replace(/<[^>]+>/g, "")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n[ \t]+/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .replace(/[ \t]{2,}/g, " ")
      .trim()
  );
}

function normalizeArticleUrl(input) {
  const raw = String(input || "")
    .trim()
    .replace(/^["'“”‘’<]+|["'“”‘’>]+$/g, "")
    .replace(/&amp;/gi, "&")
    .replace(/\\u0026/g, "&");
  const match = raw.match(/https?:\/\/[^\s<>"']+/i);
  const value = (match ? match[0] : raw).replace(/[。），,)]+$/, "");

  if (!/^https?:\/\//i.test(value)) {
    throw new Error("请粘贴文章链接，必须以 http:// 或 https:// 开头。公众号名称、公众号主页和聊天记录文本不能直接抓取。");
  }

  try {
    const url = new URL(value);
    url.hash = url.hash || "";
    return url.toString();
  } catch {
    throw new Error("链接格式不正确。请打开具体文章，复制右上角菜单里的文章链接。");
  }
}

function isWechatArticleUrl(url) {
  try {
    const parsed = new URL(url);
    return /(^|\.)mp\.weixin\.qq\.com$/i.test(parsed.hostname) && /^\/s(?:\/|$|\?)/i.test(parsed.pathname);
  } catch {
    return false;
  }
}

function isWechatUnsupportedUrl(url) {
  try {
    const parsed = new URL(url);
    return /(^|\.)mp\.weixin\.qq\.com$/i.test(parsed.hostname) && !/^\/s(?:\/|$|\?)/i.test(parsed.pathname);
  } catch {
    return false;
  }
}

function metaContent(html, pattern) {
  const match = html.match(pattern);
  return match ? decodeHtml(match[1].trim()) : "";
}

function extractArticle(html, url) {
  const isWechat = isWechatArticleUrl(url);
  const title =
    metaContent(html, /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["'][^>]*>/i) ||
    metaContent(html, /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["'][^>]*>/i) ||
    metaContent(html, /<title[^>]*>([\s\S]*?)<\/title>/i).replace(/\s*[-_].*$/, "");

  let body = "";
  const wechatMatch = html.match(/<div[^>]+id=["']js_content["'][^>]*>([\s\S]*?)(?:<script|<div[^>]+id=["']js_sponsor_ad_area|<\/body>)/i);
  const articleMatch = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);

  if (wechatMatch) {
    body = stripTags(wechatMatch[1]);
  } else if (articleMatch) {
    body = stripTags(articleMatch[1]);
  } else if (mainMatch) {
    body = stripTags(mainMatch[1]);
  } else {
    body = stripTags(html);
  }

  if (body.length < 120) {
    if (isWechat) {
      throw new Error("公众号文章抓取失败：微信返回的页面里没有正文。常见原因是复制了公众号主页/专辑链接、文章已失效，或微信限制外部访问。请打开具体文章后复制文章链接，仍失败就直接粘贴正文。");
    }
    throw new Error("抓取到的正文太短，可能被站点拦截。可以改为直接粘贴正文。");
  }

  return {
    title: title || "未识别标题",
    text: `# ${title || "未识别标题"}\n\n来源：${url}\n\n${body}`,
    url,
    length: body.length
  };
}

function sanitizeFilename(name) {
  const cleaned = String(name || "公众号改写稿")
    .replace(/[\\/:*?"<>|]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\.+$/, "");
  return cleaned || "公众号改写稿";
}

function inferTitle(markdown, fallback = "公众号改写稿") {
  const match = String(markdown || "").match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : fallback;
}

function cleanArticleMarkdown(raw, fallbackTitle) {
  let content = String(raw || "").trim();
  if (!content) {
    throw new Error("没有可保存的正文。");
  }

  if (fallbackTitle && !/^#\s+/m.test(content)) {
    content = `# ${fallbackTitle}\n\n${content}`;
  }

  const stopPatterns = [
    /^\s*正文后另附\s*[:：]?/,
    /^\s*正文附加说明\s*[:：]?/,
    /^\s*附加说明\s*[:：]?/,
    /^\s*风格\s*[:：]/,
    /^\s*字数\s*[:：]/,
    /^\s*改写要点\s*[:：]/,
    /^\s*润色方向\s*[:：]/,
    /^\s*最终标题\s*[:：]/,
    /^\s*最终检查结果\s*[:：]/,
    /^\s*仍需用户确认/
  ];

  const kept = [];
  for (const line of content.split(/\r?\n/)) {
    if (stopPatterns.some((pattern) => pattern.test(line))) {
      break;
    }
    kept.push(line.replace(/\s+$/, ""));
  }

  const cleaned = kept.join("\n").trim();
  return `${cleaned || content}\n`;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function compactServiceMessage(text) {
  const raw = String(text || "").trim();
  if (!raw) {
    return "";
  }

  try {
    const data = JSON.parse(raw);
    const error = data.error || data;
    const parts = [
      error.message,
      error.msg,
      error.detail,
      error.code,
      error.type
    ].filter(Boolean);
    if (parts.length) {
      return parts.map(String).join("；").slice(0, 500);
    }
  } catch {
    // Plain text or HTML error pages are handled below.
  }

  return stripTags(raw).replace(/\s+/g, " ").trim().slice(0, 500);
}

function httpHint(status) {
  const hints = {
    400: "请求参数不被接口接受，通常是模型名称、温度参数或接口兼容性问题。",
    401: "密钥无效或没有填写密钥，请检查模型接口密钥。",
    403: "密钥没有权限访问这个模型，或接口服务拒绝了当前请求。",
    404: "接口地址或模型名称不正确，请确认接口地址只填写到 /v1，模型名称在当前服务商可用。",
    408: "接口响应超时，可以稍后重试，或换一个更稳定的接口。",
    429: "请求过于频繁或额度不足，请稍后重试，或检查账号余额和限流配置。",
    500: "接口服务内部错误，通常需要稍后重试或联系接口服务商。",
    502: "接口网关异常，常见于中转站或服务商临时故障。",
    503: "接口服务暂时不可用，常见原因是服务商繁忙、模型维护、中转站异常或当前模型不可用。",
    504: "接口响应超时，可能是模型生成过慢或中转站连接超时。"
  };
  return hints[status] || "接口没有成功处理请求，请检查接口地址、模型名称、密钥和服务商状态。";
}

function apiErrorMessage(label, status, text, context = {}) {
  const detail = compactServiceMessage(text);
  const retryText = context.attempts > 1 ? `已自动重试 ${context.attempts} 次。` : "";
  const lines = [
    `${label}返回 ${status}：${httpHint(status)}`,
    retryText,
    context.baseUrl ? `当前接口：${context.baseUrl}` : "",
    context.endpointUrl ? `实际请求：${context.endpointUrl}` : "",
    context.model ? `当前模型：${context.model}` : "",
    detail ? `服务商信息：${detail}` : ""
  ].filter(Boolean);
  return lines.join("\n");
}

function normalizeApiBaseUrl(input) {
  const fallback = "https://api.openai.com/v1";
  let value = String(input || fallback).trim();
  if (!value) {
    value = fallback;
  }

  value = value.replace(/\/+$/, "");
  value = value.replace(/\/(?:chat\/completions|responses|models)$/i, "");
  try {
    const parsed = new URL(value);
    if (/^(www\.)?huganya\.top$/i.test(parsed.hostname) && (!parsed.pathname || parsed.pathname === "/")) {
      parsed.pathname = "/v1";
      value = parsed.toString().replace(/\/+$/, "");
    }
  } catch {
    // Non-URL values fall through to the normal error handling at request time.
  }
  return value.replace(/\/+$/, "");
}

function apiEndpointUrl(baseUrl, endpoint) {
  return `${normalizeApiBaseUrl(baseUrl)}/${String(endpoint).replace(/^\/+/, "")}`;
}

function chatEndpoint(input) {
  const value = String(input || "").trim().replace(/\/+$/, "");
  if (/\/responses$/i.test(value)) {
    return {
      baseUrl: normalizeApiBaseUrl(value),
      endpointUrl: value,
      kind: "responses"
    };
  }

  if (/\/chat\/completions$/i.test(value)) {
    return {
      baseUrl: normalizeApiBaseUrl(value),
      endpointUrl: value,
      kind: "chat"
    };
  }

  const baseUrl = normalizeApiBaseUrl(value);
  return {
    baseUrl,
    endpointUrl: apiEndpointUrl(baseUrl, "chat/completions"),
    kind: "chat"
  };
}

function extractModelText(data) {
  const chatContent = data?.choices?.[0]?.message?.content;
  if (chatContent) {
    return String(chatContent).trim();
  }

  if (data?.output_text) {
    return String(data.output_text).trim();
  }

  if (Array.isArray(data?.output)) {
    const text = data.output
      .flatMap((item) => Array.isArray(item.content) ? item.content : [])
      .map((content) => content.text || content.output_text || content?.text?.value || "")
      .filter(Boolean)
      .join("\n")
      .trim();
    if (text) {
      return text;
    }
  }

  return "";
}

async function fetchTextWithRetry(url, init, retryOptions = {}) {
  const retryableStatus = new Set([408, 429, 500, 502, 503, 504]);
  const maxAttempts = retryOptions.maxAttempts || 3;
  let lastError = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const response = await fetch(url, init);
      const text = await response.text();
      if (response.ok || !retryableStatus.has(response.status) || attempt === maxAttempts) {
        return { response, text, attempts: attempt };
      }
    } catch (error) {
      lastError = error;
      if (attempt === maxAttempts) {
        throw new Error(`连接模型接口失败：${error.message || String(error)}\n请检查接口地址、网络连接，或稍后再试。`);
      }
    }

    await sleep(650 * attempt);
  }

  throw lastError || new Error("连接模型接口失败。");
}

async function uniquePath(title, directory) {
  const saveDir = normalizeSaveDir(directory);
  await fs.mkdir(saveDir, { recursive: true });
  const safeTitle = sanitizeFilename(title);
  let candidate = path.join(saveDir, `${safeTitle}.md`);

  try {
    await fs.access(candidate);
  } catch {
    return candidate;
  }

  for (let index = 2; index < 1000; index += 1) {
    candidate = path.join(saveDir, `${safeTitle}-${index}.md`);
    try {
      await fs.access(candidate);
    } catch {
      return candidate;
    }
  }

  throw new Error("保存位置里同名文件太多，请换一个标题后再保存。");
}

async function uniqueFolderPath(title, directory) {
  const saveDir = normalizeSaveDir(directory);
  await fs.mkdir(saveDir, { recursive: true });
  const safeTitle = sanitizeFilename(title);
  let candidate = path.join(saveDir, safeTitle);

  try {
    await fs.access(candidate);
  } catch {
    return candidate;
  }

  for (let index = 2; index < 1000; index += 1) {
    candidate = path.join(saveDir, `${safeTitle}-${index}`);
    try {
      await fs.access(candidate);
    } catch {
      return candidate;
    }
  }

  throw new Error("保存位置里同名文件夹太多，请换一个标题后再保存。");
}

function isSupportedImagePath(filePath) {
  return [".png", ".jpg", ".jpeg", ".webp", ".gif"].includes(path.extname(String(filePath || "")).toLowerCase());
}

function imageFileNameFromPath(filePath, fallback = "image.png") {
  const ext = path.extname(String(filePath || "")).toLowerCase() || path.extname(fallback) || ".png";
  const base = sanitizeFilename(path.basename(String(filePath || fallback), ext) || "image");
  return `${base}${ext}`;
}

function uniqueAssetFileName(existing, preferredName) {
  const ext = path.extname(preferredName) || ".png";
  const base = sanitizeFilename(path.basename(preferredName, ext) || "image");
  let candidate = `${base}${ext}`;
  let index = 2;
  while (existing.has(candidate.toLowerCase())) {
    candidate = `${base}-${index}${ext}`;
    index += 1;
  }
  existing.add(candidate.toLowerCase());
  return candidate;
}

function replaceAllLiteral(text, search, replacement) {
  if (!search) {
    return text;
  }
  return String(text).split(String(search)).join(String(replacement));
}

function rewriteArticleImagePaths(article, copiedAssets) {
  let nextArticle = String(article || "");
  for (const asset of copiedAssets.filter((item) => item.role !== "cover")) {
    const relativePath = String(asset.relativePath || "").replace(/\\/g, "/");
    if (!relativePath) {
      continue;
    }
    nextArticle = replaceAllLiteral(nextArticle, asset.sourcePath, relativePath);
    nextArticle = replaceAllLiteral(nextArticle, pathToFileURL(asset.sourcePath).toString(), relativePath);
    nextArticle = replaceAllLiteral(nextArticle, String(asset.sourcePath || "").replace(/\\/g, "/"), relativePath);
  }
  return nextArticle;
}

async function imageAssetFromPath(filePath, options = {}) {
  const sourcePath = path.resolve(String(filePath || "").trim());
  if (!isSupportedImagePath(sourcePath)) {
    throw new Error("请选择 png、jpg、jpeg、webp 或 gif 图片。");
  }
  const stat = await fs.stat(sourcePath).catch(() => null);
  if (!stat?.isFile()) {
    throw new Error("图片路径不存在或不是文件。");
  }
  const fileName = imageFileNameFromPath(sourcePath, options.fileName || path.basename(sourcePath));
  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    sourcePath,
    fileName,
    alt: options.alt || sanitizeFilename(path.basename(sourcePath, path.extname(sourcePath))),
    kind: options.kind || "local",
    previewUrl: pathToFileURL(sourcePath).toString()
  };
}

async function generatedImageDir() {
  const dir = path.join(app.getPath("userData"), "generated-images");
  await fs.mkdir(dir, { recursive: true });
  return dir;
}

async function writeGeneratedImage(buffer, preferredName = "ai-image.png") {
  const dir = await generatedImageDir();
  const existing = new Set(
    (await fs.readdir(dir).catch(() => []))
      .map((name) => name.toLowerCase())
  );
  const fileName = uniqueAssetFileName(existing, imageFileNameFromPath(preferredName));
  const filePath = path.join(dir, fileName);
  await fs.writeFile(filePath, buffer);
  return imageAssetFromPath(filePath, {
    fileName,
    alt: path.basename(fileName, path.extname(fileName)),
    kind: "ai"
  });
}

async function copyArticleAssets(assets, coverAsset, imagesDir) {
  const copied = [];
  const existing = new Set();
  await fs.mkdir(imagesDir, { recursive: true });

  const allAssets = [
    ...(Array.isArray(assets) ? assets : []),
    ...(coverAsset ? [{ ...coverAsset, role: "cover" }] : [])
  ].filter((asset) => asset?.sourcePath);

  for (const asset of allAssets) {
    const sourcePath = path.resolve(String(asset.sourcePath));
    if (!isSupportedImagePath(sourcePath)) {
      continue;
    }
    const preferredName = asset.role === "cover"
      ? `cover${path.extname(asset.fileName || sourcePath) || ".png"}`
      : imageFileNameFromPath(asset.fileName || sourcePath);
    const fileName = uniqueAssetFileName(existing, preferredName);
    const targetPath = path.join(imagesDir, fileName);
    await fs.copyFile(sourcePath, targetPath);
    copied.push({
      ...asset,
      fileName,
      relativePath: `images/${fileName}`,
      targetPath
    });
  }

  return copied;
}

async function callChatCompletion(options, onChunk) {
  const endpoint = chatEndpoint(options.baseUrl);
  const { baseUrl, endpointUrl } = endpoint;
  const model = String(options.model || "").trim();
  const apiKey = String(options.apiKey || "").trim();

  if (!model) {
    throw new Error("请先填写模型名称。");
  }

  const maxTokens = Number.isFinite(options.maxTokens) && options.maxTokens > 0
    ? Math.min(8000, Math.floor(options.maxTokens))
    : 3000;

  const requestBody = endpoint.kind === "responses"
    ? {
        model,
        instructions: SYSTEM_PROMPT,
        input: String(options.prompt || ""),
        temperature: Number.isFinite(options.temperature) ? options.temperature : 0.65,
        max_output_tokens: maxTokens,
        stream: true
      }
    : {
        model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: String(options.prompt || "") }
        ],
        temperature: Number.isFinite(options.temperature) ? options.temperature : 0.65,
        max_tokens: maxTokens,
        stream: true
      };

  let response;
  try {
    response = await fetch(endpointUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {})
      },
      body: JSON.stringify(requestBody)
    });
  } catch (error) {
    throw new Error(`连接模型接口失败：${error.message || String(error)}\n请检查接口地址、网络连接，或稍后再试。`);
  }

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(apiErrorMessage("模型接口", response.status, text, { baseUrl, endpointUrl, model, attempts: 1 }));
  }

  // 服务端可能忽略 stream:true 直接返回 JSON。先按 content-type 判断分支处理。
  const contentType = (response.headers.get("content-type") || "").toLowerCase();
  if (!contentType.includes("event-stream")) {
    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(`模型接口返回内容不是有效数据：${compactServiceMessage(text) || text.slice(0, 500)}`);
    }
    const content = extractModelText(data);
    if (!content) {
      throw new Error(`模型接口返回格式不符合当前程序：${compactServiceMessage(text) || text.slice(0, 500)}`);
    }
    if (onChunk) {
      try { onChunk(content); } catch { /* ignore */ }
    }
    return content;
  }

  return readChatStream(response, { baseUrl, endpointUrl, model }, onChunk);
}

async function readChatStream(response, ctx, onChunk) {
  const decoder = new TextDecoder("utf-8");
  let buffer = "";
  let collected = "";
  const reader = response.body.getReader();

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      let separatorIndex;
      while ((separatorIndex = buffer.indexOf("\n")) !== -1) {
        const rawLine = buffer.slice(0, separatorIndex).replace(/\r$/, "");
        buffer = buffer.slice(separatorIndex + 1);
        if (!rawLine.startsWith("data:")) {
          continue;
        }
        const payload = rawLine.slice(5).trim();
        if (!payload || payload === "[DONE]") {
          continue;
        }
        let json;
        try {
          json = JSON.parse(payload);
        } catch {
          continue;
        }
        const piece = extractStreamPiece(json);
        if (piece) {
          collected += piece;
          if (onChunk) {
            try { onChunk(piece); } catch { /* ignore */ }
          }
        }
      }
    }
  } finally {
    try { await reader.cancel(); } catch { /* ignore */ }
  }

  const text = collected.trim();
  if (!text) {
    throw new Error(`模型接口未返回任何文本。${ctx.model ? `当前模型：${ctx.model}` : ""}`);
  }
  return text;
}

function extractStreamPiece(json) {
  // chat/completions 流式
  const chatDelta = json?.choices?.[0]?.delta?.content;
  if (typeof chatDelta === "string") {
    return chatDelta;
  }
  // chat/completions 非流式回退
  const chatMessage = json?.choices?.[0]?.message?.content;
  if (typeof chatMessage === "string") {
    return chatMessage;
  }
  // responses API 流式：output_text.delta / response.output_text.delta
  if (typeof json?.delta === "string") {
    return json.delta;
  }
  if (typeof json?.output_text === "string") {
    return json.output_text;
  }
  if (typeof json?.text === "string" && json.type && /delta|chunk/i.test(json.type)) {
    return json.text;
  }
  return "";
}

async function fetchModelList(options) {
  const baseUrl = normalizeApiBaseUrl(options.baseUrl);
  const endpointUrl = apiEndpointUrl(baseUrl, "models");
  const apiKey = String(options.apiKey || "").trim();

  const { response, text, attempts } = await fetchTextWithRetry(endpointUrl, {
    headers: {
      Accept: "application/json",
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {})
    }
  });

  if (!response.ok) {
    throw new Error(apiErrorMessage("模型列表接口", response.status, text, { baseUrl, endpointUrl, attempts }));
  }

  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`模型列表接口返回内容不是有效数据：${compactServiceMessage(text) || text.slice(0, 500)}`);
  }
  const models = Array.isArray(data.data)
    ? data.data
        .map((item) => item.id || item.name)
        .filter(Boolean)
        .map(String)
        .sort((left, right) => left.localeCompare(right))
    : [];

  if (!models.length) {
    throw new Error("没有从接口返回中找到可用模型。");
  }

  return models;
}

async function generateImageAsset(options = {}) {
  const baseUrl = normalizeApiBaseUrl(options.baseUrl);
  const endpointUrl = apiEndpointUrl(baseUrl, "images/generations");
  const apiKey = String(options.apiKey || "").trim();
  const prompt = String(options.prompt || "").trim();
  const model = String(options.imageModel || "gpt-image-2").trim();
  const size = String(options.size || "1024x1024").trim();

  if (!prompt) {
    throw new Error("请先填写图片生成提示词。");
  }

  const { response, text, attempts } = await fetchTextWithRetry(endpointUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {})
    },
    body: JSON.stringify({
      model,
      prompt,
      size,
      n: 1
    })
  });

  if (!response.ok) {
    throw new Error(apiErrorMessage("图片生成接口", response.status, text, { baseUrl, endpointUrl, model, attempts }));
  }

  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`图片生成接口返回内容不是有效数据：${compactServiceMessage(text) || text.slice(0, 500)}`);
  }

  const item = Array.isArray(data?.data) ? data.data[0] : null;
  if (!item) {
    throw new Error("图片生成接口没有返回图片。");
  }

  if (item.b64_json) {
    return writeGeneratedImage(Buffer.from(String(item.b64_json), "base64"), "ai-image.png");
  }

  if (item.url) {
    const imageResponse = await fetch(item.url);
    if (!imageResponse.ok) {
      throw new Error(`图片下载失败：HTTP ${imageResponse.status}`);
    }
    const arrayBuffer = await imageResponse.arrayBuffer();
    return writeGeneratedImage(Buffer.from(arrayBuffer), "ai-image.png");
  }

  throw new Error("图片生成接口返回格式不符合当前程序。");
}

ipcMain.handle("env:defaults", async () => {
  const modelConfig = await loadModelConfig();
  return {
    ...modelConfig,
    saveDir: await loadSaveDir()
  };
});

ipcMain.handle("config:saveModel", async (_event, input) => saveModelConfig(input));

ipcMain.handle("saveDir:choose", async (event) => {
  const currentDir = await loadSaveDir();
  await fs.mkdir(currentDir, { recursive: true });
  const win = BrowserWindow.fromWebContents(event.sender);
  const options = {
    title: "选择文稿保存位置",
    defaultPath: currentDir,
    properties: ["openDirectory", "createDirectory"]
  };
  const result = win
    ? await dialog.showOpenDialog(win, options)
    : await dialog.showOpenDialog(options);

  if (result.canceled || !result.filePaths.length) {
    return currentDir;
  }

  return saveSaveDir(result.filePaths[0]);
});

ipcMain.handle("saveDir:open", async () => {
  const saveDir = await loadSaveDir();
  await fs.mkdir(saveDir, { recursive: true });
  const result = await shell.openPath(saveDir);
  if (result) {
    throw new Error(result);
  }
  return true;
});

ipcMain.handle("models:list", async (_event, input) => fetchModelList(input));

ipcMain.handle("image:selectLocal", async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const options = {
    title: "选择图片",
    properties: ["openFile"],
    filters: [
      { name: "图片文件", extensions: ["png", "jpg", "jpeg", "webp", "gif"] }
    ]
  };
  const result = win
    ? await dialog.showOpenDialog(win, options)
    : await dialog.showOpenDialog(options);
  if (result.canceled || !result.filePaths.length) {
    return null;
  }
  return imageAssetFromPath(result.filePaths[0]);
});

ipcMain.handle("image:fromPath", async (_event, filePath) => imageAssetFromPath(filePath));

ipcMain.handle("image:generate", async (_event, options) => generateImageAsset(options));

ipcMain.handle("app:info", () => ({
  version: app.getVersion(),
  name: APP_TITLE
}));

ipcMain.handle("update:check", async () => {
  const currentVersion = app.getVersion();
  const manifestUrl = await findUpdateManifestUrl();

  if (!manifestUrl) {
    return {
      status: "unconfigured",
      currentVersion,
      message: "还没有配置更新源。请在 update-source.json 里填写版本清单地址。"
    };
  }

  const manifest = normalizeUpdateManifest(await fetchUpdateManifest(manifestUrl));
  const hasUpdate = compareVersions(manifest.latestVersion, currentVersion) > 0;

  return {
    status: hasUpdate ? "available" : "latest",
    currentVersion,
    manifestUrl,
    ...manifest
  };
});

ipcMain.handle("article:fetch", async (_event, url) => {
  const target = normalizeArticleUrl(url);
  const isWechat = isWechatArticleUrl(target);

  if (isWechatUnsupportedUrl(target)) {
    throw new Error("这是微信页面，但不是单篇公众号文章链接。请打开具体文章后，复制右上角菜单里的文章链接。");
  }

  const response = await fetch(target, {
    headers: {
      "User-Agent": isWechat
        ? "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.49 NetType/WIFI Language/zh_CN"
        : "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126 Safari/537.36",
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.6",
      ...(isWechat ? { Referer: "https://mp.weixin.qq.com/" } : {})
    }
  });

  const html = await response.text();
  if (!response.ok) {
    if (isWechat) {
      throw new Error(`公众号文章抓取失败：微信返回 HTTP ${response.status}。请确认复制的是具体文章链接；如果仍失败，微信可能限制外部抓取，请直接粘贴正文。`);
    }
    throw new Error(`抓取失败：HTTP ${response.status}`);
  }
  return extractArticle(html, target);
});

ipcMain.handle("ai:chat", async (event, options) => {
  const requestId = String(options?.requestId || "");
  const sender = event.sender;
  return callChatCompletion(options, (piece) => {
    if (requestId && sender && !sender.isDestroyed()) {
      sender.send("ai:chat-chunk", { requestId, piece });
    }
  });
});

ipcMain.handle("file:saveMarkdown", async (_event, payload) => {
  const title = sanitizeFilename(payload?.title || inferTitle(payload?.content));
  const article = cleanArticleMarkdown(payload?.content, title);
  const finalTitle = sanitizeFilename(inferTitle(article, title));
  const saveDir = payload?.saveDir ? normalizeSaveDir(payload.saveDir) : await loadSaveDir();
  const folderPath = await uniqueFolderPath(finalTitle, saveDir);
  const imagesDir = path.join(folderPath, "images");
  await fs.mkdir(folderPath, { recursive: true });
  const copiedAssets = await copyArticleAssets(payload?.assets || [], payload?.coverAsset || null, imagesDir);
  const cover = copiedAssets.find((asset) => asset.role === "cover") || null;
  const filePath = path.join(folderPath, `${finalTitle}.md`);
  await fs.writeFile(filePath, rewriteArticleImagePaths(article, copiedAssets), "utf8");
  if (cover) {
    await fs.writeFile(path.join(folderPath, "封面图片.txt"), `封面图片：${cover.relativePath}\n`, "utf8");
  }
  return {
    filePath,
    folderPath,
    imagesDir,
    assets: copiedAssets,
    coverPath: cover?.targetPath || ""
  };
});

ipcMain.handle("clipboard:readText", () => clipboard.readText());

ipcMain.handle("clipboard:writeText", (_event, text) => {
  clipboard.writeText(String(text || ""));
  return true;
});

ipcMain.handle("clipboard:writeRich", (_event, payload = {}) => {
  const html = String(payload.html || "");
  const text = String(payload.text || "");
  if (!html && !text) {
    throw new Error("没有可复制的内容。");
  }
  clipboard.write({
    html,
    text
  });
  return true;
});

ipcMain.handle("desktop:open", async () => {
  const result = await shell.openPath(app.getPath("desktop"));
  if (result) {
    throw new Error(result);
  }
  return true;
});

ipcMain.handle("external:open", async (_event, url) => {
  const target = String(url || "").trim();
  if (!/^(https?:|tencent:|mqqapi:)/i.test(target)) {
    throw new Error("没有配置有效的跳转链接。");
  }
  await shell.openExternal(target);
  return true;
});

ipcMain.handle("window:minimize", (event) => {
  BrowserWindow.fromWebContents(event.sender)?.minimize();
});

ipcMain.handle("window:toggleMaximize", (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win) {
    return false;
  }
  if (win.isMaximized()) {
    win.unmaximize();
    return false;
  }
  win.maximize();
  return true;
});

ipcMain.handle("window:close", (event) => {
  BrowserWindow.fromWebContents(event.sender)?.close();
});

const SIDE_PANEL_WIDTH = 420;
const sidePanelWidthApplied = new WeakSet();
const restoreMaximizedState = new WeakMap();

function expandWindow(win, delta) {
  const { screen } = require("electron");
  if (win.isFullScreen()) {
    return;
  }
  if (win.isMaximized()) {
    if (delta > 0) {
      restoreMaximizedState.set(win, true);
      win.unmaximize();
    } else {
      // 收起时如果之前是最大化（理论上不会到这里），略过
      return;
    }
  }

  const bounds = win.getBounds();
  const display = screen.getDisplayMatching(bounds);
  const workArea = display.workArea;
  const [minWidth] = win.getMinimumSize();

  let newWidth = bounds.width + delta;
  if (newWidth > workArea.width) {
    newWidth = workArea.width;
  }
  if (newWidth < minWidth) {
    newWidth = minWidth;
  }

  let newX = bounds.x;
  if (newX + newWidth > workArea.x + workArea.width) {
    newX = workArea.x + workArea.width - newWidth;
  }
  if (newX < workArea.x) {
    newX = workArea.x;
  }

  win.setBounds({ x: newX, y: bounds.y, width: newWidth, height: bounds.height }, true);

  if (delta < 0 && restoreMaximizedState.get(win)) {
    restoreMaximizedState.delete(win);
    win.maximize();
  }
}

ipcMain.handle("window:setLogPanelOpen", (event, open) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win) {
    return;
  }
  const wasApplied = sidePanelWidthApplied.has(win);
  if (open && !wasApplied) {
    expandWindow(win, SIDE_PANEL_WIDTH);
    sidePanelWidthApplied.add(win);
  } else if (!open && wasApplied) {
    expandWindow(win, -SIDE_PANEL_WIDTH);
    sidePanelWidthApplied.delete(win);
  }
});

const PLAIN_TEXT_INPUT_IDS = new Set([
  "urlInput",
  "audienceInput",
  "wordCountInput",
  "titleInput",
  "saveDirInput",
  "inlineImagePathInput",
  "inlineImageAltInput",
  "imageModelInput",
  "coverImagePathInput",
  "baseUrlInput",
  "apiKeyInput",
  "temperatureInput"
]);

const ARTICLE_EDITOR_IDS = new Set([
  "draftOutput",
  "polishPreview",
  "sourceInput",
  "sentencePolishInput",
  "notesOutput",
  "inlineImagePromptInput",
  "coverPromptInput"
]);

async function describeTarget(contents, params) {
  if (!params.isEditable) {
    return { editable: false, elementId: "", isPlainTextInput: false, isArticleEditor: false };
  }
  try {
    const info = await contents.executeJavaScript(
      "(() => { const el = document.activeElement; if (!el) return { id: '', tag: '' }; return { id: el.id || '', tag: el.tagName || '' }; })()",
      true
    );
    return {
      editable: true,
      elementId: info?.id || "",
      isPlainTextInput: PLAIN_TEXT_INPUT_IDS.has(info?.id || ""),
      isArticleEditor: ARTICLE_EDITOR_IDS.has(info?.id || "")
    };
  } catch {
    return { editable: true, elementId: "", isPlainTextInput: false, isArticleEditor: false };
  }
}

function buildContextMenu(contents, params, target) {
  const template = [];
  const { editFlags } = params;
  const editable = target.editable;
  const hasSelection = params.selectionText && params.selectionText.length > 0;

  if (editable) {
    template.push({ label: "撤销", role: "undo", enabled: editFlags.canUndo });
    template.push({ label: "重做", role: "redo", enabled: editFlags.canRedo });
    template.push({ type: "separator" });
    template.push({ label: "剪切", role: "cut", enabled: editFlags.canCut });
  }
  if (hasSelection || editable) {
    template.push({ label: "复制", role: "copy", enabled: editFlags.canCopy });
  }
  if (editable) {
    template.push({ label: "粘贴", role: "paste", enabled: editFlags.canPaste });
    template.push({
      label: "粘贴为纯文本",
      enabled: editFlags.canPaste,
      click: () => {
        const text = clipboard.readText();
        if (!text) {
          return;
        }
        contents.insertText(text);
      }
    });
  }
  if (target.isArticleEditor && hasSelection) {
    template.push({ type: "separator" });
    template.push({
      label: "复制选区为 Markdown",
      click: () => clipboard.writeText(String(params.selectionText || ""))
    });
  }
  if (target.isArticleEditor) {
    template.push({ type: "separator" });
    template.push({
      label: "插入图片占位",
      click: () => {
        contents.send("context:action", { action: "insertImagePlaceholder" });
      }
    });
  }
  if (editable) {
    template.push({ type: "separator" });
    template.push({ label: "全选", role: "selectAll", enabled: editFlags.canSelectAll });
  } else if (hasSelection) {
    template.push({ type: "separator" });
    template.push({ label: "全选", role: "selectAll" });
  }

  return template.length ? Menu.buildFromTemplate(template) : null;
}

function attachContextMenu(contents) {
  contents.on("context-menu", async (_event, params) => {
    const target = await describeTarget(contents, params);
    const menu = buildContextMenu(contents, params, target);
    if (menu) {
      const window = BrowserWindow.fromWebContents(contents);
      menu.popup({ window: window || undefined });
    }
  });
}

app.on("web-contents-created", (_event, contents) => {
  attachContextMenu(contents);
});

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
