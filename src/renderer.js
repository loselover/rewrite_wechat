const STYLE_LIBRARY = [
  "干货科普型",
  "观点洞察型",
  "故事叙事型",
  "清单实用型",
  "对话访谈型",
  "新闻解读型",
  "深度长文型",
  "案例复盘型",
  "实操教程型",
  "情绪共鸣型",
  "商业分析型",
  "研究解读型",
  "人设口播型",
  "轻幽默陪伴型"
];

const POLISH_DIRECTIONS = [
  "默认综合润色",
  "更口语自然",
  "更专业克制",
  "更有故事感",
  "更有传播感",
  "更短更利落",
  "更完整更深度",
  "更温暖有共鸣",
  "更适合中老年读者",
  "更适合职场/商业读者"
];

const FORMAT_THEMES = [
  { id: "clean", name: "清爽绿", desc: "适合知识科普、实用教程", accent: "#17684f", accentSoft: "#edf6f2", title: "#123d32", text: "#26312b", muted: "#68756f", border: "#d8e5de", background: "#ffffff", quoteBg: "#f4faf7", codeBg: "#f3f7f4", markerBg: "#17684f", markerText: "#ffffff", divider: "#b9cec4" },
  { id: "business", name: "商务灰", desc: "适合商业分析、行业观点", accent: "#2f4a5d", accentSoft: "#edf2f5", title: "#1e2b34", text: "#29333b", muted: "#68727a", border: "#d9e0e4", background: "#ffffff", quoteBg: "#f6f8f9", codeBg: "#f2f4f6", markerBg: "#2f4a5d", markerText: "#ffffff", divider: "#bac7cf" },
  { id: "warm", name: "暖白叙事", desc: "适合故事、情绪共鸣", accent: "#a8582d", accentSoft: "#fff4eb", title: "#4a2d20", text: "#3a312c", muted: "#7b6e66", border: "#ead8ca", background: "#fffdf9", quoteBg: "#fff7ef", codeBg: "#f8efe7", markerBg: "#a8582d", markerText: "#ffffff", divider: "#d8bca8" },
  { id: "ink", name: "墨色长文", desc: "适合深度长文、研究解读", accent: "#111827", accentSoft: "#f1f3f5", title: "#111827", text: "#232a32", muted: "#6a737d", border: "#d6dbe1", background: "#ffffff", quoteBg: "#f7f8fa", codeBg: "#f3f4f6", markerBg: "#111827", markerText: "#ffffff", divider: "#aeb7c2" },
  { id: "orange", name: "果味橙", desc: "适合生活科普、消费内容", accent: "#d45b2a", accentSoft: "#fff1e8", title: "#4a2518", text: "#3d332e", muted: "#806c62", border: "#efcdbb", background: "#fffdf9", quoteBg: "#fff5ee", codeBg: "#faeee6", markerBg: "#d45b2a", markerText: "#ffffff", divider: "#e2b6a0" },
  { id: "blue", name: "海盐蓝", desc: "适合新闻解读、理性说明", accent: "#256c86", accentSoft: "#eaf6fa", title: "#173c4a", text: "#27363d", muted: "#62747c", border: "#c9e0e8", background: "#ffffff", quoteBg: "#f0f8fb", codeBg: "#edf5f8", markerBg: "#256c86", markerText: "#ffffff", divider: "#a8cbd6" },
  { id: "berry", name: "莓果红", desc: "适合情绪共鸣、女性读者", accent: "#b33f5a", accentSoft: "#fff0f4", title: "#4c1f2c", text: "#3d3035", muted: "#7b6670", border: "#eccbd5", background: "#fffdfd", quoteBg: "#fff3f6", codeBg: "#faedf1", markerBg: "#b33f5a", markerText: "#ffffff", divider: "#d9a9b8" },
  { id: "tea", name: "茶色雅致", desc: "适合文化、人文、慢生活", accent: "#7a633e", accentSoft: "#f7f1e6", title: "#3b3120", text: "#363027", muted: "#756b5e", border: "#dfd2bc", background: "#fffdf8", quoteBg: "#faf5ec", codeBg: "#f2eadc", markerBg: "#7a633e", markerText: "#ffffff", divider: "#c7b28e" },
  { id: "tech", name: "科技青", desc: "适合工具教程、AI 科技", accent: "#008477", accentSoft: "#e9f8f6", title: "#073f3a", text: "#243735", muted: "#5e7471", border: "#bfe3df", background: "#ffffff", quoteBg: "#effaf8", codeBg: "#e8f4f2", markerBg: "#008477", markerText: "#ffffff", divider: "#91c9c2" },
  { id: "news", name: "新闻红", desc: "适合热点、政策、事件", accent: "#b3262e", accentSoft: "#fff0f1", title: "#3f171a", text: "#332b2c", muted: "#786567", border: "#edc7ca", background: "#ffffff", quoteBg: "#fff5f5", codeBg: "#faeeee", markerBg: "#b3262e", markerText: "#ffffff", divider: "#d99da2" },
  { id: "forest", name: "松木绿", desc: "适合健康、自然、长期主义", accent: "#3f6f44", accentSoft: "#edf7ee", title: "#223b25", text: "#2d372e", muted: "#68766a", border: "#cbdcca", background: "#fdfefb", quoteBg: "#f2faf2", codeBg: "#edf4ec", markerBg: "#3f6f44", markerText: "#ffffff", divider: "#a9c3a8" },
  { id: "slate", name: "夜读灰", desc: "适合观点、书评、长阅读", accent: "#4b5563", accentSoft: "#f1f4f6", title: "#202731", text: "#2e343c", muted: "#6c7480", border: "#d8dee5", background: "#ffffff", quoteBg: "#f7f8fa", codeBg: "#f1f3f5", markerBg: "#4b5563", markerText: "#ffffff", divider: "#b7c0ca" }
];

const FORMAT_LAYOUTS = [
  { id: "classic", name: "标准正文", desc: "段落舒展，适合大多数文章" },
  { id: "magazine", name: "杂志强调", desc: "标题更醒目，重点更有层次" },
  { id: "compact", name: "紧凑干货", desc: "清单更密，适合教程方法" },
  { id: "cards", name: "卡片分隔", desc: "小标题和重点段落更突出" },
  { id: "minimal", name: "极简留白", desc: "干净克制，适合深度长文" }
];

const QQ_GROUP_NUMBER = "1107474951";
const QQ_GROUP_JOIN_URL = `mqqapi://card/show_pslcard?src_type=internal&version=1&uin=${QQ_GROUP_NUMBER}&card_type=group&source=qrcode`;
const QQ_GROUP_TEXT = QQ_GROUP_NUMBER;
const RECOMMENDED_RELAY_URL = "https://huganya.top/";
const RECOMMENDED_RELAY_BASE_URL = "https://huganya.top/v1";

const STEP_ORDER = ["source", "style", "title", "rewrite", "polish", "cover", "save", "format"];

const STEP_CONFIG = {
  source: {
    title: "导入原文素材",
    hint: "粘贴公众号链接、网页链接，或直接粘贴正文。完成后进入下一步。",
    actions: () => [
      { id: "analyzeBtn", label: "分析素材", primary: false },
      { id: "fetchBtn", label: "抓取链接", primary: false, hidden: true }
    ]
  },
  style: {
    title: "确认读者与风格",
    hint: "字数、风格、读者会作为硬约束写入提示词。可点「推荐风格」让 AI 帮你判断。",
    actions: () => [
      { id: "styleBtn", label: "推荐风格", primary: false },
      { id: "titleBtn", label: "生成标题候选", primary: true }
    ]
  },
  title: {
    title: "选择标题",
    hint: "点击候选标题自动填入「定稿标题」，也可直接手动输入。",
    actions: () => [
      { id: "titleBtn", label: "重新生成候选", primary: false },
      { id: "rewriteBtn", label: "开始重写正文", primary: true }
    ]
  },
  rewrite: {
    title: "执行重写",
    hint: "AI 会严格按目标字数输出。完成后右上角会显示实际字数与目标差额。",
    actions: () => [
      { id: "copyDraftBtn", label: "复制正文", primary: false },
      { id: "rewriteBtn", label: "重新生成", primary: false },
      { id: "goPolishBtn", label: "进入润色", primary: true }
    ]
  },
  polish: {
    title: "润色定稿",
    hint: "左侧填具体句段＝定点润色；留空＝润色全文。润色后仍可手动编辑。",
    actions: () => [
      { id: "polishBtn", label: "执行润色", primary: true },
      { id: "goCoverBtn", label: "进入封面", primary: false }
    ]
  },
  cover: {
    title: "添加封面",
    hint: "可使用本地图片，也可让 AI 根据提示词生成。封面会与正文图片一起归档。",
    actions: () => [
      { id: "goSaveBtn", label: "进入保存", primary: true }
    ]
  },
  save: {
    title: "保存文稿",
    hint: "每篇文章建立独立文件夹，Markdown 与 images/ 一起归档。",
    actions: () => [
      { id: "saveBtn", label: "保存文稿", primary: true },
      { id: "goFormatBtn", label: "进入排版", primary: false }
    ]
  },
  format: {
    title: "排版复制",
    hint: "选主题与版式，预览满意后复制（含富文本）到公众号编辑器。",
    actions: () => [
      { id: "copyFormatTextBtn", label: "复制纯文本", primary: false },
      { id: "copyFormattedBtn", label: "复制排版内容", primary: true }
    ]
  }
};

const $ = (selector) => document.querySelector(selector);

const els = {
  url: $("#urlInput"),
  source: $("#sourceInput"),
  notes: $("#notesOutput"),
  notesView: $("#notesOutputView"),
  titleCandidates: $("#titleCandidates"),
  draft: $("#draftOutput"),
  audience: $("#audienceInput"),
  wordCount: $("#wordCountInput"),
  style: $("#styleSelect"),
  title: $("#titleInput"),
  polishPreview: $("#polishPreview"),
  sentencePolish: $("#sentencePolishInput"),
  polish: $("#polishSelect"),
  inlineImagePath: $("#inlineImagePathInput"),
  inlineImageAlt: $("#inlineImageAltInput"),
  inlineImagePrompt: $("#inlineImagePromptInput"),
  imageModel: $("#imageModelInput"),
  inlineAssetList: $("#inlineAssetList"),
  coverImagePath: $("#coverImagePathInput"),
  coverPrompt: $("#coverPromptInput"),
  coverPreview: $("#coverPreview"),
  saveDir: $("#saveDirInput"),
  baseUrl: $("#baseUrlInput"),
  model: $("#modelInput"),
  apiKey: $("#apiKeyInput"),
  temperature: $("#temperatureInput"),
  status: $("#statusText"),
  step: $("#stepLabel"),
  hint: $("#stageHint"),
  workspaceTitle: $("#workspaceTitle"),
  loader: $("#loader"),
  busyOverlay: $("#busyOverlay"),
  busyTitle: $("#busyTitle"),
  busySubtitle: $("#busySubtitle"),
  formatThemeList: $("#formatThemeList"),
  formatLayoutList: $("#formatLayoutList"),
  formatPreview: $("#formatPreview"),
  logDrawer: $("#logDrawer"),
  configDrawer: $("#configDrawer"),
  aboutOverlay: $("#aboutOverlay"),
  aboutVersion: $("#aboutVersion"),
  qqGroupText: $("#qqGroupText"),
  updateResult: $("#updateResult"),
  toast: $("#toast"),
  chipAudienceVal: $("#chipAudienceVal"),
  chipWordCountVal: $("#chipWordCountVal"),
  chipStyleVal: $("#chipStyleVal"),
  chipPolishVal: $("#chipPolishVal"),
  chipMeter: $("#chipMeter"),
  chipMeterVal: $("#chipMeterVal"),
  rewriteCount: $("#rewriteCount"),
  polishCount: $("#polishCount"),
  actionBarMain: $("#actionBarMain"),
  prevStepBtn: $("#prevStepBtn"),
  nextStepBtn: $("#nextStepBtn"),
  checkList: $("#checkList")
};

const stepButtons = Array.from(document.querySelectorAll(".stepper .step"));
const panels = Array.from(document.querySelectorAll(".panel"));
const lockableControls = Array.from(
  document.querySelectorAll("input, select, textarea, button")
);
const originalDisabledState = new WeakMap();
let currentStep = "source";
let currentSaveDir = "";
let polishManuallyEdited = false;
let currentFormatTheme = FORMAT_THEMES[0].id;
let currentFormatLayout = FORMAT_LAYOUTS[0].id;
let lastFormattedHtml = "";
let lastFormattedText = "";
let inlineImageAssets = [];
let coverAsset = null;
let lastTargetWordRange = null;
let lastDraftWordCount = 0;
let lastPolishWordCount = 0;
let currentStreamRequestId = null;
let currentStreamTarget = null;
let currentStreamBuffer = "";
let currentStreamOnPiece = null;

function fillSelect(select, values) {
  select.innerHTML = values.map((value) => `<option value="${value}">${value}</option>`).join("");
}

function setBusy(label) {
  const busy = Boolean(label);
  els.loader.classList.toggle("active", busy);
  els.busyOverlay.classList.toggle("show", busy);
  els.busyOverlay.setAttribute("aria-hidden", busy ? "false" : "true");
  document.body.classList.toggle("locked", busy);

  if (busy) {
    els.busyTitle.textContent = label;
    els.busySubtitle.textContent = "请稍等，当前任务完成前无法编辑其他内容。";
  }

  lockableControls.forEach((control) => {
    if (busy && !originalDisabledState.has(control)) {
      originalDisabledState.set(control, control.disabled);
    }
    const wasDisabled = originalDisabledState.get(control) || false;
    control.disabled = busy ? true : wasDisabled;
    if (!busy) {
      originalDisabledState.delete(control);
    }
  });

  if (!busy) {
    els.status.textContent = "准备就绪";
  }
}

function setStepIndex(index) {
  const safeIndex = Math.max(0, Math.min(STEP_ORDER.length - 1, index));
  activatePanel(STEP_ORDER[safeIndex]);
}

function activatePanel(panelName) {
  const name = STEP_CONFIG[panelName] ? panelName : "source";
  currentStep = name;
  const index = STEP_ORDER.indexOf(name);
  panels.forEach((panel) => panel.classList.toggle("active", panel.id === `panel-${name}`));
  stepButtons.forEach((button, idx) => {
    button.classList.toggle("active", button.dataset.panel === name);
    button.classList.toggle("completed", idx < index);
  });

  const config = STEP_CONFIG[name];
  els.workspaceTitle.textContent = config.title;
  els.hint.textContent = config.hint;
  els.step.textContent = `第 ${index + 1} 步 / 共 ${STEP_ORDER.length} 步`;

  renderActionBar(name);
  els.prevStepBtn.disabled = index === 0;
  els.nextStepBtn.disabled = index === STEP_ORDER.length - 1;

  if (name === "polish") {
    syncPolishFromDraft(!els.polishPreview.value.trim());
  }
  if (name === "save") {
    renderCheckList();
  }
  if (name === "format") {
    syncFormatPreview();
  }
}

function renderActionBar(name) {
  const actions = (STEP_CONFIG[name].actions() || []).filter((item) => !item.hidden);
  els.actionBarMain.innerHTML = actions
    .map((action) => `<button type="button" class="${action.primary ? "primary-button" : "ghost-button"}" data-action="${action.id}">${escapeHtml(action.label)}</button>`)
    .join("");
}

function setSaveDir(saveDir) {
  currentSaveDir = String(saveDir || "").trim();
  if (els.saveDir) {
    els.saveDir.value = currentSaveDir || "未设置保存位置";
  }
}

function syncPolishFromDraft(force = false) {
  if (!els.polishPreview) {
    return;
  }
  const draft = els.draft.value.trim();
  if (!draft) {
    return;
  }
  if (force || !polishManuallyEdited) {
    els.polishPreview.value = draft;
  }
  updatePolishCount();
}

function currentArticleContent() {
  const polished = els.polishPreview?.value.trim() || "";
  return polished || els.draft.value.trim();
}

function imageMarkdown(asset) {
  return `![${asset.alt || "图片"}](${asset.sourcePath})`;
}

function insertAtCursor(textarea, text) {
  const start = textarea.selectionStart ?? textarea.value.length;
  const end = textarea.selectionEnd ?? textarea.value.length;
  const before = textarea.value.slice(0, start);
  const after = textarea.value.slice(end);
  const prefix = before && !before.endsWith("\n") ? "\n\n" : "";
  const suffix = after && !after.startsWith("\n") ? "\n\n" : "";
  textarea.value = `${before}${prefix}${text}${suffix}${after}`;
  const nextPosition = before.length + prefix.length + text.length;
  textarea.focus();
  textarea.setSelectionRange(nextPosition, nextPosition);
  polishManuallyEdited = false;
  if (els.polishPreview) {
    els.polishPreview.value = textarea.value;
  }
  updateDraftCount();
  updatePolishCount();
}

function renderInlineAssets() {
  if (!inlineImageAssets.length) {
    els.inlineAssetList.textContent = "还没有插入图片";
    return;
  }
  els.inlineAssetList.innerHTML = inlineImageAssets
    .map((asset, index) => `
      <div class="asset-item">
        <img src="${escapeHtml(asset.previewUrl)}" alt="${escapeHtml(asset.alt || "图片")}" />
        <span>${index + 1}. ${escapeHtml(asset.alt || asset.fileName || "图片")}</span>
      </div>
    `)
    .join("");
}

function setCoverAsset(asset) {
  coverAsset = asset;
  if (!asset) {
    els.coverPreview.textContent = "还没有设置封面";
    return;
  }
  els.coverPreview.innerHTML = `
    <img src="${escapeHtml(asset.previewUrl)}" alt="${escapeHtml(asset.alt || "封面")}" />
    <span>${escapeHtml(asset.fileName || asset.alt || "封面图片")}</span>
  `;
}

function imageGenerationConfig(prompt) {
  return {
    ...config(),
    prompt,
    size: "1024x1024"
  };
}

async function addInlineImageAsset(asset) {
  if (!asset) {
    return;
  }
  const alt = els.inlineImageAlt.value.trim() || asset.alt || "插图";
  const nextAsset = { ...asset, alt };
  inlineImageAssets.push(nextAsset);
  insertAtCursor(els.draft, imageMarkdown(nextAsset));
  renderInlineAssets();
  toast("图片已插入正文。");
}

function selectedFormatTheme() {
  return FORMAT_THEMES.find((theme) => theme.id === currentFormatTheme) || FORMAT_THEMES[0];
}

function selectedFormatLayout() {
  return FORMAT_LAYOUTS.find((layout) => layout.id === currentFormatLayout) || FORMAT_LAYOUTS[0];
}

function renderFormatThemes() {
  els.formatThemeList.innerHTML = FORMAT_THEMES
    .map((theme) => `
      <label class="format-theme ${theme.id === currentFormatTheme ? "selected" : ""}">
        <input type="radio" name="formatTheme" value="${escapeHtml(theme.id)}" ${theme.id === currentFormatTheme ? "checked" : ""} />
        <span class="format-theme-swatch" style="background:${theme.accent};"></span>
        <span>
          <strong>${escapeHtml(theme.name)}</strong>
          <em>${escapeHtml(theme.desc)}</em>
        </span>
      </label>
    `)
    .join("");
}

function renderFormatLayouts() {
  els.formatLayoutList.innerHTML = FORMAT_LAYOUTS
    .map((layout) => `
      <label class="format-layout ${layout.id === currentFormatLayout ? "selected" : ""}">
        <input type="radio" name="formatLayout" value="${escapeHtml(layout.id)}" ${layout.id === currentFormatLayout ? "checked" : ""} />
        <span>
          <strong>${escapeHtml(layout.name)}</strong>
          <em>${escapeHtml(layout.desc)}</em>
        </span>
      </label>
    `)
    .join("");
}

function prepareArticleForFormat(content) {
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
  for (const line of String(content || "").split(/\r?\n/)) {
    if (stopPatterns.some((pattern) => pattern.test(line))) {
      break;
    }
    kept.push(line.replace(/\s+$/, ""));
  }
  return kept.join("\n").trim();
}

function inlineMarkdown(text, theme) {
  let html = escapeHtml(text);
  html = html.replace(/`([^`]+)`/g, `<code style="padding:2px 5px;border-radius:4px;background:${theme.codeBg};color:${theme.accent};font-size:14px;">$1</code>`);
  html = html.replace(/\*\*([^*]+)\*\*/g, `<strong style="color:${theme.accent};font-weight:700;">$1</strong>`);
  html = html.replace(/__([^_]+)__/g, `<strong style="color:${theme.accent};font-weight:700;">$1</strong>`);
  html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, `<a href="$2" style="color:${theme.accent};text-decoration:none;border-bottom:1px solid ${theme.divider};">$1</a>`);
  return html;
}

function paragraphHtml(text, theme, layout, state = {}) {
  const html = inlineMarkdown(text, theme);
  if (layout.id === "cards" && state.afterHeading) {
    return `<section style="margin:0 0 18px;padding:15px 16px;border:1px solid ${theme.border};border-radius:10px;background:${theme.quoteBg};"><p style="margin:0;color:${theme.text};font-size:16px;line-height:1.88;letter-spacing:0;text-align:justify;">${html}</p></section>`;
  }
  if (layout.id === "magazine" && state.firstParagraph) {
    return `<p style="margin:0 0 20px;padding:0 0 0 14px;border-left:3px solid ${theme.accent};color:${theme.text};font-size:17px;line-height:1.95;letter-spacing:0;text-align:justify;">${html}</p>`;
  }
  if (layout.id === "compact") {
    return `<p style="margin:0 0 13px;color:${theme.text};font-size:15px;line-height:1.75;letter-spacing:0;text-align:justify;">${html}</p>`;
  }
  if (layout.id === "minimal") {
    return `<p style="margin:0 0 22px;color:${theme.text};font-size:16px;line-height:2.02;letter-spacing:0;text-align:justify;">${html}</p>`;
  }
  return `<p style="margin:0 0 18px;color:${theme.text};font-size:16px;line-height:1.9;letter-spacing:0;text-align:justify;">${html}</p>`;
}

function headingHtml(level, title, theme, layout) {
  if (level === 1) {
    if (layout.id === "magazine") {
      return `<section style="margin:0 0 26px;padding:18px 18px;border-radius:12px;background:${theme.accentSoft};"><h1 style="margin:0;color:${theme.title};font-size:26px;line-height:1.45;font-weight:800;text-align:left;">${title}</h1></section>`;
    }
    if (layout.id === "minimal") {
      return `<h1 style="margin:0 0 30px;padding-bottom:16px;border-bottom:1px solid ${theme.divider};color:${theme.title};font-size:26px;line-height:1.48;font-weight:800;text-align:left;">${title}</h1>`;
    }
    return `<h1 style="margin:0 0 24px;color:${theme.title};font-size:25px;line-height:1.45;font-weight:800;text-align:left;">${title}</h1>`;
  }

  if (layout.id === "cards") {
    return `<h${level} style="margin:30px 0 14px;padding:10px 13px;border-radius:8px;background:${theme.accentSoft};color:${theme.title};font-size:${level === 2 ? 20 : 18}px;line-height:1.5;font-weight:800;">${title}</h${level}>`;
  }
  if (layout.id === "magazine") {
    return `<h${level} style="margin:32px 0 16px;color:${theme.title};font-size:${level === 2 ? 21 : 18}px;line-height:1.5;font-weight:800;"><span style="display:inline-block;width:8px;height:8px;margin-right:8px;border-radius:50%;background:${theme.accent};vertical-align:middle;"></span>${title}</h${level}>`;
  }
  if (layout.id === "minimal") {
    return `<h${level} style="margin:34px 0 16px;color:${theme.title};font-size:${level === 2 ? 20 : 18}px;line-height:1.5;font-weight:800;">${title}</h${level}>`;
  }
  return `<h${level} style="margin:28px 0 14px;padding-left:10px;border-left:4px solid ${theme.accent};color:${theme.title};font-size:${level === 2 ? 20 : 18}px;line-height:1.5;font-weight:800;">${title}</h${level}>`;
}

function renderFormattedHtml(markdown, theme, layout = selectedFormatLayout()) {
  const lines = prepareArticleForFormat(markdown).split(/\r?\n/);
  const blocks = [];
  let paragraph = [];
  let codeLines = [];
  let inCode = false;
  let paragraphCount = 0;
  let afterHeading = false;

  const flushParagraph = () => {
    const text = paragraph.join(" ").trim();
    if (text) {
      blocks.push(paragraphHtml(text, theme, layout, {
        firstParagraph: paragraphCount === 0,
        afterHeading
      }));
      paragraphCount += 1;
      afterHeading = false;
    }
    paragraph = [];
  };

  const flushCode = () => {
    const text = codeLines.join("\n").trim();
    if (text) {
      blocks.push(`<pre style="margin:0 0 18px;padding:14px 16px;border-radius:8px;background:${theme.codeBg};color:${theme.text};font-size:13px;line-height:1.7;white-space:pre-wrap;word-break:break-all;"><code>${escapeHtml(text)}</code></pre>`);
    }
    codeLines = [];
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (/^```/.test(line)) {
      if (inCode) {
        flushCode();
        inCode = false;
      } else {
        flushParagraph();
        inCode = true;
      }
      return;
    }

    if (inCode) {
      codeLines.push(rawLine);
      return;
    }

    if (!line) {
      flushParagraph();
      return;
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      const level = heading[1].length;
      const title = inlineMarkdown(heading[2], theme);
      blocks.push(headingHtml(level, title, theme, layout));
      afterHeading = true;
      return;
    }

    if (/^[-*_]{3,}$/.test(line)) {
      flushParagraph();
      blocks.push(`<section style="height:1px;margin:28px 0;background:${theme.divider};"></section>`);
      return;
    }

    const quote = line.match(/^>\s*(.+)$/);
    if (quote) {
      flushParagraph();
      blocks.push(`<blockquote style="margin:0 0 18px;padding:13px 15px;border-left:4px solid ${theme.accent};border-radius:0 8px 8px 0;background:${theme.quoteBg};color:${theme.muted};font-size:15px;line-height:1.8;">${inlineMarkdown(quote[1], theme)}</blockquote>`);
      return;
    }

    const ordered = line.match(/^(\d+)[.、]\s+(.+)$/);
    if (ordered) {
      flushParagraph();
      const compact = layout.id === "compact";
      blocks.push(`<p style="margin:0 0 ${compact ? 10 : 14}px;color:${theme.text};font-size:${compact ? 15 : 16}px;line-height:${compact ? 1.7 : 1.85};"><span style="display:inline-block;min-width:22px;height:22px;line-height:22px;margin-right:8px;border-radius:${layout.id === "minimal" ? 4 : 50}%;background:${theme.markerBg};color:${theme.markerText};font-size:12px;text-align:center;font-weight:700;">${ordered[1]}</span>${inlineMarkdown(ordered[2], theme)}</p>`);
      return;
    }

    const unordered = line.match(/^[-*]\s+(.+)$/);
    if (unordered) {
      flushParagraph();
      const compact = layout.id === "compact";
      blocks.push(`<p style="margin:0 0 ${compact ? 10 : 14}px;color:${theme.text};font-size:${compact ? 15 : 16}px;line-height:${compact ? 1.7 : 1.85};"><span style="color:${theme.accent};font-weight:900;margin-right:8px;">•</span>${inlineMarkdown(unordered[1], theme)}</p>`);
      return;
    }

    paragraph.push(line);
  });

  flushParagraph();
  if (inCode) {
    flushCode();
  }

  if (!blocks.length) {
    return "";
  }

  const outerPadding = layout.id === "minimal" ? "26px 18px" : layout.id === "compact" ? "18px 12px" : "20px 12px";
  return `<section data-tool="公众号改写工作台" style="box-sizing:border-box;width:100%;max-width:677px;margin:0 auto;padding:${outerPadding};background:${theme.background};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Microsoft YaHei',sans-serif;">${blocks.join("")}</section>`;
}

function syncFormatPreview() {
  const content = currentArticleContent();
  const theme = selectedFormatTheme();
  const layout = selectedFormatLayout();
  lastFormattedText = prepareArticleForFormat(content);
  lastFormattedHtml = renderFormattedHtml(lastFormattedText, theme, layout);
  if (!lastFormattedHtml) {
    els.formatPreview.innerHTML = '<div class="format-empty">还没有可以排版的正文。先完成润色或保存文稿，再回到这里复制排版内容。</div>';
    return;
  }
  els.formatPreview.innerHTML = lastFormattedHtml;
}

function setLogOpen(open) {
  els.logDrawer.classList.toggle("collapsed", !open);
  document.body.classList.toggle("log-open", open);
  document.getElementById("railLogBtn")?.classList.toggle("active", open);
  document.getElementById("railLogBtn")?.setAttribute("aria-pressed", open ? "true" : "false");
  if (window.wechatApp?.setLogPanelOpen) {
    Promise.resolve(window.wechatApp.setLogPanelOpen(open)).catch(() => {});
  }
}

function setConfigOpen(open) {
  els.configDrawer.setAttribute("aria-hidden", open ? "false" : "true");
  document.body.classList.toggle("config-open", open);
  document.getElementById("openConfigBtn")?.classList.toggle("active", open);
}

function toast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => els.toast.classList.remove("show"), 2600);
}

function openAbout() {
  els.qqGroupText.textContent = QQ_GROUP_TEXT;
  els.aboutOverlay.classList.add("show");
  els.aboutOverlay.setAttribute("aria-hidden", "false");
}

function closeAbout() {
  els.aboutOverlay.classList.remove("show");
  els.aboutOverlay.setAttribute("aria-hidden", "true");
}

function joinQqGroup() {
  if (!QQ_GROUP_JOIN_URL) {
    toast("还没填写 QQ 群加群链接。");
    openAbout();
    return;
  }
  window.wechatApp
    .openExternal(QQ_GROUP_JOIN_URL)
    .then(() => toast("正在打开 QQ 加群页面。"))
    .catch((error) => toast(`打开 QQ 失败：${error.message}`));
}

function sourceText() {
  return els.source.value.trim() || els.url.value.trim();
}

function requireSource() {
  const text = sourceText();
  if (!text) {
    throw new Error("请先粘贴原文、输入链接，或直接写入素材。");
  }
  return text;
}

function extractFirstUrl(text) {
  const match = String(text || "").match(/https?:\/\/[^\s<>"']+/);
  return match ? match[0].replace(/[。），,)]+$/, "") : "";
}

function guessTitleFromCandidates(text) {
  return extractTitleCandidates(text)[0]?.title || "";
}

function extractTitleCandidates(text) {
  const candidates = [];
  const seen = new Set();
  const lines = String(text || "").split(/\r?\n/);

  for (const rawLine of lines) {
    let line = rawLine.trim();
    line = line.replace(/\*\*/g, "").replace(/^#+\s*/, "");
    const match = line.match(/^(?:\d{1,2}[.、]\s*|[-*]\s*)(.+)$/);
    if (!match) {
      continue;
    }

    let body = match[1].trim();
    if (/^(主推|理由|说明|标题候选|以下)/.test(body)) {
      continue;
    }

    body = body.replace(/^["“”'「『]/, "").replace(/["“”'」』]$/, "").trim();
    const typeMatch = body.match(/[（(]([^()（）]{2,18})[）)]\s*$/);
    const type = typeMatch ? typeMatch[1].trim() : "候选标题";
    const title = body
      .replace(/[（(][^()（）]{2,18}[）)]\s*$/, "")
      .replace(/^[:：\s]+/, "")
      .replace(/[。.]$/, "")
      .trim();

    if (title.length < 4 || title.length > 60 || seen.has(title)) {
      continue;
    }

    seen.add(title);
    candidates.push({ title, type });
  }

  return candidates;
}

function renderTitleCandidates(candidates, selectedTitle = "") {
  if (!candidates.length) {
    els.titleCandidates.className = "title-candidates empty";
    els.titleCandidates.innerHTML = "没有自动识别到标题候选。你可以手动填写最终标题。";
    return;
  }

  const selected = selectedTitle || candidates[0].title;
  els.titleCandidates.className = "title-candidates";
  els.titleCandidates.innerHTML = candidates
    .map((candidate, index) => {
      const checked = candidate.title === selected ? "checked" : "";
      return `
        <label class="title-option ${checked ? "selected" : ""}">
          <input type="radio" name="titleCandidate" value="${escapeHtml(candidate.title)}" ${checked} />
          <span>
            <span class="title-option-main">${escapeHtml(candidate.title)}</span>
            <span class="title-option-type">${escapeHtml(candidate.type || `候选 ${index + 1}`)}</span>
          </span>
        </label>
      `;
    })
    .join("");
  els.title.value = selected;
}

function inferTitle(markdown, fallback = "公众号改写稿") {
  const match = String(markdown || "").match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : fallback;
}

function config() {
  return {
    baseUrl: els.baseUrl.value.trim(),
    model: els.model.value.trim(),
    apiKey: els.apiKey.value.trim(),
    temperature: Number(els.temperature.value || 0.65),
    imageModel: els.imageModel.value.trim()
  };
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const IMAGE_MODEL_HINTS = ["image", "dall", "sdxl", "sd3", "stable-diffusion", "midjourney", "imagen", "flux", "kolors", "cogview", "stability", "wan-image", "hidream"];
const CHAT_ONLY_HINTS = ["claude", "gpt-4o-mini", "gpt-4o", "gpt-4", "gpt-3.5", "qwen", "deepseek", "llama", "mistral", "yi-", "moonshot", "kimi", "doubao", "glm-4", "ernie", "gemini-pro", "gemini-1.5", "gemini-2"];

function isLikelyImageModel(name) {
  const lower = String(name || "").toLowerCase().trim();
  if (!lower) return false;
  if (IMAGE_MODEL_HINTS.some((hint) => lower.includes(hint))) {
    return true;
  }
  return false;
}

function isLikelyChatModel(name) {
  const lower = String(name || "").toLowerCase().trim();
  return CHAT_ONLY_HINTS.some((hint) => lower.includes(hint));
}

function ensureImageModelSelected() {
  const value = els.imageModel.value.trim();
  if (!value) {
    toast("当前没有选择图片生成模型。请在「配置」里设置一个支持生图的模型。");
    setConfigOpen(true);
    return false;
  }
  if (isLikelyChatModel(value) || !isLikelyImageModel(value)) {
    toast(`「${value}」看起来不是图片生成模型，无法生图。请在「配置」里换一个 dall-e / gpt-image / stable-diffusion 等图像模型。`);
    setConfigOpen(true);
    return false;
  }
  return true;
}

function fillModelSelect(selectEl, models, selectedModel = "") {
  const uniqueModels = Array.from(new Set(models.filter(Boolean).map(String)));
  const selected = String(selectedModel || "").trim();
  if (selected && !uniqueModels.includes(selected)) {
    uniqueModels.unshift(selected);
  }

  selectEl.innerHTML = uniqueModels
    .map((model) => `<option value="${escapeHtml(model)}">${escapeHtml(model)}</option>`)
    .join("");

  if (selected) {
    selectEl.value = selected;
  }
}

function setModelOptions(models, selectedModel = "") {
  fillModelSelect(els.model, models, selectedModel);
}

function setImageModelOptions(models, selectedModel = "") {
  const uniqueModels = Array.from(new Set(models.filter(Boolean).map(String)));
  const selected = String(selectedModel || "").trim();
  if (selected && !uniqueModels.includes(selected)) {
    uniqueModels.unshift(selected);
  }

  const placeholder = '<option value="">— 未选择图片模型 —</option>';
  els.imageModel.innerHTML = placeholder + uniqueModels
    .map((model) => {
      const tag = isLikelyImageModel(model) ? "" : "（非生图）";
      return `<option value="${escapeHtml(model)}">${escapeHtml(model)}${tag}</option>`;
    })
    .join("");

  els.imageModel.value = selected;
}

async function saveModelSettings() {
  const result = await runTask("保存配置", () => window.wechatApp.saveModelConfig(config()));
  toast(result.encrypted ? "模型配置已保存，密钥已加密存储。" : "模型配置已保存。当前系统未启用密钥加密。");
}

async function chooseSaveDir() {
  const saveDir = await window.wechatApp.chooseSaveDir();
  setSaveDir(saveDir);
  toast("保存位置已更新。");
}

async function fetchModels() {
  const models = await runTask("获取模型", () => window.wechatApp.listModels(config()));
  setModelOptions(models, els.model.value.trim());
  if (!models.includes(els.model.value.trim())) {
    els.model.value = models[0];
  }
  setImageModelOptions(models, els.imageModel.value.trim());

  const imageCandidates = models.filter(isLikelyImageModel);
  if (!imageCandidates.length) {
    toast(`已获取 ${models.length} 个模型，未发现图片生成模型。当前接口/账号可能不支持生图，插图与封面功能将无法使用。`);
  } else if (!els.imageModel.value.trim()) {
    toast(`已获取 ${models.length} 个模型，识别到 ${imageCandidates.length} 个图片模型，请在「配置」里选择。`);
  } else {
    toast(`已获取 ${models.length} 个模型（含 ${imageCandidates.length} 个图片模型）。`);
  }
}

async function checkUpdate() {
  openAbout();
  els.updateResult.className = "update-result";
  els.updateResult.textContent = "正在检查更新...";

  try {
    const result = await runTask("检查更新", () => window.wechatApp.checkUpdate());
    if (result.status === "unconfigured") {
      els.updateResult.classList.add("error");
      els.updateResult.textContent = `${result.message}\n当前版本：${result.currentVersion}`;
      return;
    }
    if (result.status === "latest") {
      els.updateResult.textContent = `当前已是最新版：${result.currentVersion}`;
      return;
    }

    els.updateResult.classList.add("available");
    els.updateResult.textContent = `发现新版本：${result.latestVersion}\n当前版本：${result.currentVersion}${result.notes ? `\n更新说明：${result.notes}` : ""}`;
    if (result.downloadUrl) {
      window.wechatApp.openExternal(result.downloadUrl).catch((error) => toast(error.message));
    }
  } catch (error) {
    els.updateResult.classList.add("error");
    els.updateResult.textContent = `检查更新失败：${error.message}`;
  }
}

async function runTask(label, task) {
  setBusy(`${label}中...`);
  try {
    const result = await task();
    els.status.textContent = `${label}完成`;
    return result;
  } catch (error) {
    els.status.textContent = `${label}失败`;
    toast(error.message || String(error));
    throw error;
  } finally {
    setBusy("");
  }
}

async function chat(prompt, temperature, options = {}) {
  const requestId = `chat-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
  const target = options.streamTarget || null;
  const onPiece = options.onPiece || null;

  currentStreamRequestId = requestId;
  currentStreamTarget = target;
  currentStreamBuffer = "";
  currentStreamOnPiece = onPiece;
  if (target) {
    target.value = "";
  }

  try {
    return await window.wechatApp.chat({
      ...config(),
      prompt,
      temperature: temperature ?? config().temperature,
      requestId,
      maxTokens: options.maxTokens
    });
  } finally {
    currentStreamRequestId = null;
    currentStreamTarget = null;
    currentStreamOnPiece = null;
  }
}

function setNotes(text) {
  els.notes.value = String(text || "");
  if (els.notesView) {
    els.notesView.value = els.notes.value;
  }
}

function updateChips() {
  els.chipAudienceVal.textContent = els.audience.value.trim() || "未设置";
  els.chipWordCountVal.textContent = els.wordCount.value.trim() || "未设置";
  els.chipStyleVal.textContent = els.style.value || "未选择";
  els.chipPolishVal.textContent = els.polish.value || "未选择";
}

/* ---------- 字数控制 ---------- */

function countChineseChars(text) {
  const stripped = String(text || "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
    .replace(/\[[^\]]+\]\([^)]+\)/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/^#+\s+/gm, "")
    .replace(/[#*_>`~\-]/g, " ");
  const matches = stripped.match(/[一-鿿]/g);
  return matches ? matches.length : 0;
}

function parseWordCountRange(input) {
  const raw = String(input || "").trim();
  if (!raw) {
    return null;
  }
  const numbers = (raw.match(/\d+/g) || []).map((n) => Number(n)).filter((n) => n > 0);
  if (!numbers.length) {
    return null;
  }
  if (numbers.length === 1) {
    const target = numbers[0];
    return { min: Math.floor(target * 0.9), max: Math.ceil(target * 1.1), label: `${target} 字（容差 ±10%）` };
  }
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  return { min, max, label: `${min}-${max} 字` };
}

function buildWordCountClause(range) {
  if (!range) {
    return "字数：1000-1200 个中文字（不含图片和链接，标题计入）。";
  }
  return `字数硬性要求：正文中文字符必须落在 ${range.min}-${range.max} 之间（不含图片、链接和注释行，标题计入）。如果输出后未达标，必须自行删减或扩写到范围内再回复。`;
}

function buildSelfCheckClause() {
  return [
    "写完后必须在文末追加一行 HTML 注释（绝不可省略），格式：",
    "<!-- 字数:{实际中文字符数} -->",
    "实际中文字符数必须是正文中真实的中文字符计数（不含图片、链接、注释行本身）。",
    "如果你的统计结果显示超出范围，必须在回复前自行调整正文长度，使统计落入范围。"
  ].join("\n");
}

function stripWordCountComment(text) {
  return String(text || "").replace(/<!--\s*字数\s*[:：]\s*(\d+)\s*-->\s*$/i, "").trimEnd();
}

function extractReportedWordCount(text) {
  const match = String(text || "").match(/<!--\s*字数\s*[:：]\s*(\d+)\s*-->/i);
  return match ? Number(match[1]) : null;
}

function updateChipMeter(actualCount, range) {
  if (!actualCount) {
    els.chipMeter.hidden = true;
    return;
  }
  els.chipMeter.hidden = false;
  els.chipMeter.classList.remove("warn", "ok");
  if (range && (actualCount < range.min || actualCount > range.max)) {
    els.chipMeter.classList.add("warn");
    els.chipMeterVal.textContent = `${actualCount}（目标 ${range.min}-${range.max}）`;
  } else if (range) {
    els.chipMeter.classList.add("ok");
    els.chipMeterVal.textContent = `${actualCount}（达标）`;
  } else {
    els.chipMeterVal.textContent = `${actualCount}`;
  }
}

function reviewWordCount(text, range, label = "正文") {
  const cleanedText = stripWordCountComment(text);
  const reported = extractReportedWordCount(text);
  const actual = countChineseChars(cleanedText);
  const finalCount = reported && Math.abs(reported - actual) < Math.max(60, actual * 0.1) ? reported : actual;

  updateChipMeter(finalCount, range);

  if (!range) {
    els.status.textContent = `${label}完成（实际 ${finalCount} 字）`;
    return { cleaned: cleanedText, actual: finalCount, ok: true };
  }

  const ok = finalCount >= range.min && finalCount <= range.max;
  if (ok) {
    els.status.textContent = `${label}完成 · ${finalCount} 字（目标 ${range.min}-${range.max}）`;
  } else {
    const direction = finalCount < range.min ? "偏少" : "偏多";
    els.status.textContent = `${label}字数 ${direction}：${finalCount} 字（目标 ${range.min}-${range.max}），可点「重新生成」`;
    toast(`字数 ${direction}：${finalCount} / ${range.min}-${range.max}，可在底部重新生成。`);
  }

  return { cleaned: cleanedText, actual: finalCount, ok };
}

function updateDraftCount() {
  const count = countChineseChars(els.draft.value);
  lastDraftWordCount = count;
  if (els.rewriteCount) {
    els.rewriteCount.textContent = `字数 ${count}`;
  }
}

function updatePolishCount() {
  const count = countChineseChars(els.polishPreview?.value || "");
  lastPolishWordCount = count;
  if (els.polishCount) {
    els.polishCount.textContent = `字数 ${count}`;
  }
}

function renderCheckList() {
  const items = [];
  const content = currentArticleContent();
  const title = els.title.value.trim() || inferTitle(content);

  items.push({ text: `标题：${title || "（未设置）"}`, warn: !title });
  items.push({ text: `正文字数：${countChineseChars(content) || 0} 字`, warn: countChineseChars(content) < 200 });
  items.push({ text: `保存位置：${currentSaveDir || "未设置"}`, warn: !currentSaveDir });
  items.push({ text: `插图：${inlineImageAssets.length} 张`, warn: false });
  items.push({ text: `封面：${coverAsset ? coverAsset.fileName || "已设置" : "未设置"}`, warn: false });

  els.checkList.innerHTML = items
    .map((item) => `<li class="${item.warn ? "warn" : ""}">${escapeHtml(item.text)}</li>`)
    .join("");
}

/* ---------- 流程：各步操作 ---------- */

async function runAnalyze() {
  const source = requireSource();
  const prompt = `
请查看下面的原始素材，输出适合界面工作流展示的「原文分析」。

输出必须包含：
1. 原文主题一句话概括
2. 原文结构梳理
3. 关键事实、数据、人物、案例
4. 可能适合改写的传播角度
5. 改写时需要避免编造或需要用户补充确认的信息

目标读者：${els.audience.value.trim()}
期望字数：${els.wordCount.value.trim()}

原始素材：
${source.slice(0, 18000)}
`.trim();

  setNotes(await runTask("分析素材", () => chat(prompt, 0.35)));
  setLogOpen(true);
  activatePanel("style");
}

async function runStyle() {
  const source = requireSource();
  const prompt = `
请基于原始素材，为公众号改写推荐最合适的 3 种文章风格，并说明理由。
然后列出完整 14 种风格库，每种只写一句适用说明。
最后给出你的主推风格。

目标读者：${els.audience.value.trim()}
期望字数：${els.wordCount.value.trim()}

原始素材：
${source.slice(0, 16000)}
`.trim();

  setNotes(await runTask("推荐风格", () => chat(prompt, 0.45)));
  setLogOpen(true);
  activatePanel("style");
}

async function runTitle() {
  const source = requireSource();
  const prompt = `
请在确认风格为「${els.style.value}」的前提下，为下面素材生成至少 14 个公众号标题候选。

要求：
- 标题覆盖这些类型：直接价值型、问题悬念型、反常识型、数字清单型、痛点共鸣型、权威/研究背书型、场景代入型、观点判断型、故事钩子型、实用承诺型、情绪洞察型、金句短句型、温和争议型、人群定位型。
- 每个标题后用括号标注类型。
- 不夸大，不制造虚假悬念。
- 额外给 1 个主推标题和一句理由。

目标读者：${els.audience.value.trim()}
期望字数：${els.wordCount.value.trim()}

原始素材：
${source.slice(0, 16000)}
`.trim();

  const result = await runTask("生成标题", () => chat(prompt, 0.8));
  setNotes(result);
  setLogOpen(true);
  const candidates = extractTitleCandidates(result);
  renderTitleCandidates(candidates, guessTitleFromCandidates(result));
  activatePanel("title");
}

async function runRewrite() {
  const source = requireSource();
  const title = els.title.value.trim();
  if (!title) {
    toast("请先填写最终标题。");
    return;
  }

  const range = parseWordCountRange(els.wordCount.value);
  lastTargetWordRange = range;

  const prompt = `
请按已确认信息执行公众号正文重写。

已确认标题：${title}
已确认风格：${els.style.value}
目标读者：${els.audience.value.trim()}

${buildWordCountClause(range)}

${buildSelfCheckClause()}

输出格式：
# ${title}

[正文]

---

[自然文末引导]

<!-- 字数:NNN -->

不要输出「正文后另附」「风格」「字数说明」「改写要点」「最终检查结果」等说明性内容；除文末注释外不允许任何元信息。

原始素材：
${source.slice(0, 22000)}
`.trim();

  const result = await runTask("重写正文", () => chat(prompt, 0.65, {
    streamTarget: els.draft,
    onPiece: () => updateDraftCount()
  }));
  const { cleaned } = reviewWordCount(result, range, "重写");
  els.draft.value = cleaned;
  updateDraftCount();
  polishManuallyEdited = false;
  syncPolishFromDraft(true);
  activatePanel("rewrite");
}

async function runPolish() {
  const draft = currentArticleContent();
  if (!draft) {
    toast("请先生成第一版正文。");
    return;
  }
  const targetSentence = els.sentencePolish.value.trim();
  const title = els.title.value.trim() || inferTitle(draft);
  const range = parseWordCountRange(els.wordCount.value);
  lastTargetWordRange = range;

  const polishScope = targetSentence
    ? `
本次只润色指定句段。请在完整正文中找到它或语义最接近的位置，只替换这一句/这一小段，其他内容保持不变。
指定句段：
${targetSentence.slice(0, 1200)}
`.trim()
    : "本次润色全文。";

  const prompt = `
请对下面的公众号初稿进行润色定稿。

最终标题：${title}
风格：${els.style.value}
润色方向：${els.polish.value}
目标读者：${els.audience.value.trim()}
润色范围：${polishScope}

${buildWordCountClause(range)}

${buildSelfCheckClause()}

润色要求：
- 去 AI 味，压缩空泛排比和万能套话。
- 优化开头、段落节奏、转折和结尾。
- 保持事实一致，不新增未经确认的数据。
- 正文里不要出现「原文提到」「根据原文」等改写痕迹。
- 只输出完整定稿正文与文末字数注释行，不要附加解释、检查结果或额外说明。

初稿：
${draft.slice(0, 22000)}
`.trim();

  const result = await runTask("润色定稿", () => chat(prompt, 0.5, {
    streamTarget: els.polishPreview,
    onPiece: () => updatePolishCount()
  }));
  const { cleaned } = reviewWordCount(result, range, "润色");
  els.draft.value = cleaned;
  if (els.polishPreview) {
    els.polishPreview.value = cleaned;
  }
  updateDraftCount();
  updatePolishCount();
  polishManuallyEdited = false;
  activatePanel("polish");
}

async function runSave() {
  const content = currentArticleContent();
  if (!content) {
    toast("没有可保存的正文。");
    return;
  }
  const title = els.title.value.trim() || inferTitle(content);
  const result = await runTask("保存文稿", () => window.wechatApp.saveMarkdown({
    title,
    content,
    saveDir: currentSaveDir,
    assets: inlineImageAssets,
    coverAsset
  }));
  syncFormatPreview();
  toast(`已保存到文件夹：${result.folderPath || result}`);
  activatePanel("format");
}

async function runCopyDraft() {
  const text = currentArticleContent();
  if (!text) {
    toast("没有可复制的正文。");
    return;
  }
  await window.wechatApp.writeClipboard(text);
  toast("已复制正文。");
}

async function runFetch() {
  const url = els.url.value.trim() || extractFirstUrl(els.source.value);
  if (!url) {
    toast("请先输入或粘贴一个文章链接。");
    return;
  }
  const article = await runTask("抓取文章", () => window.wechatApp.fetchArticle(url));
  els.source.value = article.text;
  setNotes(`已抓取链接：${article.url}\n标题：${article.title}\n正文长度：${article.length} 字符\n\n接下来可以点击「分析素材」。`);
  setLogOpen(true);
  if (!els.title.value && article.title && article.title !== "未识别标题") {
    els.title.value = article.title;
  }
}

/* ---------- 事件 ---------- */

const ACTION_DISPATCH = {
  fetchBtn: runFetch,
  analyzeBtn: runAnalyze,
  styleBtn: runStyle,
  titleBtn: runTitle,
  rewriteBtn: runRewrite,
  polishBtn: runPolish,
  saveBtn: runSave,
  copyDraftBtn: runCopyDraft,
  copyFormattedBtn: copyFormatted,
  copyFormatTextBtn: copyFormatText,
  goPolishBtn: () => activatePanel("polish"),
  goCoverBtn: () => activatePanel("cover"),
  goSaveBtn: () => activatePanel("save"),
  goFormatBtn: () => activatePanel("format")
};

async function copyFormatted() {
  syncFormatPreview();
  if (!lastFormattedHtml) {
    toast("没有可复制的排版内容。");
    return;
  }
  await window.wechatApp.writeRichClipboard({ html: lastFormattedHtml, text: lastFormattedText });
  toast("已复制排版内容，可以粘贴到公众号编辑器。");
}

async function copyFormatText() {
  syncFormatPreview();
  if (!lastFormattedText) {
    toast("没有可复制的正文。");
    return;
  }
  await window.wechatApp.writeClipboard(lastFormattedText);
  toast("已复制纯文本。");
}

function installHandlers() {
  stepButtons.forEach((button) => {
    button.addEventListener("click", () => activatePanel(button.dataset.panel));
  });

  els.prevStepBtn.addEventListener("click", () => {
    setStepIndex(STEP_ORDER.indexOf(currentStep) - 1);
  });
  els.nextStepBtn.addEventListener("click", () => {
    setStepIndex(STEP_ORDER.indexOf(currentStep) + 1);
  });

  els.actionBarMain.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const handler = ACTION_DISPATCH[button.dataset.action];
    if (handler) {
      Promise.resolve(handler()).catch((error) => toast(error.message || String(error)));
    }
  });

  $("#openConfigBtn").addEventListener("click", () => setConfigOpen(true));
  $("#railLogBtn").addEventListener("click", () => {
    const open = els.logDrawer.classList.contains("collapsed");
    setLogOpen(open);
  });
  $("#closeConfigBtn").addEventListener("click", () => setConfigOpen(false));
  $("#closeLogBtn").addEventListener("click", () => setLogOpen(false));
  $("#openHelpBtn").addEventListener("click", () => openAbout());
  $("#openFullLogBtn")?.addEventListener("click", () => setLogOpen(true));

  els.configDrawer.addEventListener("click", (event) => {
    if (event.target === els.configDrawer) {
      setConfigOpen(false);
    }
  });

  $("#aboutCloseBtn").addEventListener("click", closeAbout);
  $("#aboutOkBtn").addEventListener("click", closeAbout);
  $("#joinQqBtn").addEventListener("click", joinQqGroup);
  $("#checkUpdateBtn").addEventListener("click", checkUpdate);
  $("#saveConfigBtn").addEventListener("click", () => saveModelSettings().catch((error) => toast(error.message)));
  $("#fetchModelsBtn").addEventListener("click", () => fetchModels().catch((error) => toast(error.message)));
  $("#useRelayBtn").addEventListener("click", () => {
    els.baseUrl.value = RECOMMENDED_RELAY_BASE_URL;
    toast("已填入推荐中转站接口。");
  });
  $("#openRelayBtn").addEventListener("click", () => {
    window.wechatApp.openExternal(RECOMMENDED_RELAY_URL).catch((error) => toast(error.message));
  });

  els.aboutOverlay.addEventListener("click", (event) => {
    if (event.target === els.aboutOverlay) closeAbout();
  });

  els.polishPreview.addEventListener("input", () => {
    polishManuallyEdited = true;
    els.draft.value = els.polishPreview.value;
    updateDraftCount();
    updatePolishCount();
  });
  els.draft.addEventListener("input", () => {
    polishManuallyEdited = false;
    if (els.polishPreview) {
      els.polishPreview.value = els.draft.value;
    }
    updateDraftCount();
    updatePolishCount();
  });

  els.audience.addEventListener("input", updateChips);
  els.wordCount.addEventListener("input", updateChips);
  els.style.addEventListener("change", updateChips);
  els.polish.addEventListener("change", updateChips);

  document.querySelectorAll(".chip[data-target]").forEach((chip) => {
    chip.addEventListener("click", () => {
      activatePanel("style");
      const target = document.getElementById(chip.dataset.target);
      if (target) {
        target.focus();
        if (typeof target.select === "function") target.select();
      }
    });
  });

  $("#chooseSaveDirBtn").addEventListener("click", () => chooseSaveDir().catch((error) => toast(error.message)));
  $("#openSaveDirBtn").addEventListener("click", () => window.wechatApp.openSaveDir().catch((error) => toast(error.message)));

  $("#selectInlineImageBtn").addEventListener("click", async () => {
    try {
      await addInlineImageAsset(await window.wechatApp.selectLocalImage());
    } catch (error) {
      toast(`选择图片失败：${error.message}`);
    }
  });
  $("#insertPathImageBtn").addEventListener("click", async () => {
    try {
      const filePath = els.inlineImagePath.value.trim();
      if (!filePath) {
        toast("请先填写图片路径。");
        return;
      }
      await addInlineImageAsset(await window.wechatApp.imageFromPath(filePath));
    } catch (error) {
      toast(`插入图片失败：${error.message}`);
    }
  });
  $("#generateInlineImageBtn").addEventListener("click", async () => {
    try {
      const prompt = els.inlineImagePrompt.value.trim();
      if (!prompt) {
        toast("请先填写 AI 图片提示词。");
        return;
      }
      if (!ensureImageModelSelected()) return;
      const asset = await runTask("生成插图", () => window.wechatApp.generateImage(imageGenerationConfig(prompt)));
      await addInlineImageAsset(asset);
    } catch (error) {
      toast(error.message);
    }
  });
  $("#selectCoverImageBtn").addEventListener("click", async () => {
    try {
      const asset = await window.wechatApp.selectLocalImage();
      if (asset) {
        setCoverAsset({ ...asset, alt: "封面图片" });
        toast("封面已设置。");
      }
    } catch (error) {
      toast(`选择封面失败：${error.message}`);
    }
  });
  $("#useCoverPathBtn").addEventListener("click", async () => {
    try {
      const filePath = els.coverImagePath.value.trim();
      if (!filePath) {
        toast("请先填写封面图片路径。");
        return;
      }
      setCoverAsset({ ...(await window.wechatApp.imageFromPath(filePath)), alt: "封面图片" });
      toast("封面已设置。");
    } catch (error) {
      toast(`设置封面失败：${error.message}`);
    }
  });
  $("#generateCoverBtn").addEventListener("click", async () => {
    try {
      const prompt = els.coverPrompt.value.trim();
      if (!prompt) {
        toast("请先填写封面提示词。");
        return;
      }
      if (!ensureImageModelSelected()) return;
      const asset = await runTask("生成封面", () => window.wechatApp.generateImage(imageGenerationConfig(prompt)));
      setCoverAsset({ ...asset, alt: "封面图片" });
      toast("封面已生成。");
    } catch (error) {
      toast(error.message);
    }
  });

  els.formatThemeList.addEventListener("change", (event) => {
    if (event.target.name !== "formatTheme") return;
    currentFormatTheme = event.target.value;
    renderFormatThemes();
    syncFormatPreview();
  });
  els.formatLayoutList.addEventListener("change", (event) => {
    if (event.target.name !== "formatLayout") return;
    currentFormatLayout = event.target.value;
    renderFormatLayouts();
    syncFormatPreview();
  });
  $("#refreshFormatBtn").addEventListener("click", () => {
    syncFormatPreview();
    toast("排版预览已刷新。");
  });

  $("#minimizeBtn").addEventListener("click", () => window.wechatApp.minimizeWindow());
  $("#maximizeBtn").addEventListener("click", async () => {
    const maximized = await window.wechatApp.toggleMaximizeWindow();
    $("#maximizeBtn").textContent = maximized ? "❐" : "□";
  });
  $("#closeBtn").addEventListener("click", () => window.wechatApp.closeWindow());

  $("#fetchBtn").addEventListener("click", () => runFetch().catch((error) => toast(error.message)));
  $("#pasteBtn").addEventListener("click", async () => {
    try {
      const text = await window.wechatApp.readClipboard();
      if (!text.trim()) {
        toast("剪贴板里没有文本。");
        return;
      }
      els.source.value = text.trim();
      const url = extractFirstUrl(text);
      if (url) {
        els.url.value = url;
      }
      toast("已粘贴素材。");
    } catch (error) {
      toast(`读取剪贴板失败：${error.message}`);
    }
  });
  $("#clearBtn").addEventListener("click", () => {
    els.url.value = "";
    els.source.value = "";
    setNotes("");
    els.draft.value = "";
    if (els.polishPreview) els.polishPreview.value = "";
    if (els.sentencePolish) els.sentencePolish.value = "";
    inlineImageAssets = [];
    coverAsset = null;
    lastTargetWordRange = null;
    renderInlineAssets();
    setCoverAsset(null);
    lastFormattedHtml = "";
    lastFormattedText = "";
    if (els.formatPreview) els.formatPreview.innerHTML = "";
    polishManuallyEdited = false;
    els.title.value = "";
    renderTitleCandidates([]);
    updateDraftCount();
    updatePolishCount();
    updateChipMeter(0, null);
    setLogOpen(false);
    activatePanel("source");
  });

  els.titleCandidates.addEventListener("change", (event) => {
    if (event.target.name !== "titleCandidate") return;
    els.titleCandidates.querySelectorAll(".title-option").forEach((item) => item.classList.remove("selected"));
    event.target.closest(".title-option")?.classList.add("selected");
    els.title.value = event.target.value;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setConfigOpen(false);
      closeAbout();
    }
  });

  // 右键菜单：从主进程发回的"插入图片占位"动作
  if (window.wechatApp.onContextMenuAction) {
    window.wechatApp.onContextMenuAction((payload) => {
      if (payload?.action === "insertImagePlaceholder") {
        const target = currentStep === "polish" ? els.polishPreview : els.draft;
        if (!target) return;
        insertAtCursor(target, "![图片说明](images/placeholder.png)");
        toast("已插入图片占位，请把 placeholder 改为图片文件名。");
      }
    });
  }

  // AI 流式输出：实时显示到目标编辑器
  if (window.wechatApp.onChatStream) {
    window.wechatApp.onChatStream((data) => {
      if (!data || !currentStreamRequestId || data.requestId !== currentStreamRequestId) return;
      currentStreamBuffer += data.piece || "";
      if (currentStreamTarget) {
        currentStreamTarget.value = currentStreamBuffer;
        currentStreamTarget.scrollTop = currentStreamTarget.scrollHeight;
      }
      if (typeof currentStreamOnPiece === "function") {
        try { currentStreamOnPiece(data.piece); } catch { /* ignore */ }
      }
    });
  }
}

async function boot() {
  fillSelect(els.style, STYLE_LIBRARY);
  fillSelect(els.polish, POLISH_DIRECTIONS);
  renderFormatThemes();
  renderFormatLayouts();

  const defaults = await window.wechatApp.defaults();
  const appInfo = await window.wechatApp.appInfo();
  els.baseUrl.value = defaults.baseUrl;
  setModelOptions([defaults.model], defaults.model);
  els.apiKey.value = defaults.apiKey;
  if (defaults.temperature !== undefined && defaults.temperature !== null) {
    els.temperature.value = String(defaults.temperature);
  }
  setImageModelOptions(defaults.imageModel ? [defaults.imageModel] : [], defaults.imageModel || "");
  setSaveDir(defaults.saveDir);
  els.aboutVersion.textContent = appInfo.version;
  els.qqGroupText.textContent = QQ_GROUP_TEXT;

  installHandlers();
  updateChips();
  activatePanel("source");
  updateDraftCount();
  updatePolishCount();

  window.wechatApp.onToast((message) => {
    if (message) toast(message);
  });
}

boot().catch((error) => {
  toast(`初始化失败：${error.message}`);
});

window.addEventListener("unhandledrejection", (event) => {
  const message = event.reason?.message || String(event.reason || "未知错误");
  toast(message);
});

window.addEventListener("error", (event) => {
  toast(event.message || "界面脚本出错。");
});
