const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("wechatApp", {
  defaults: () => ipcRenderer.invoke("env:defaults"),
  appInfo: () => ipcRenderer.invoke("app:info"),
  saveModelConfig: (config) => ipcRenderer.invoke("config:saveModel", config),
  listModels: (config) => ipcRenderer.invoke("models:list", config),
  checkUpdate: () => ipcRenderer.invoke("update:check"),
  fetchArticle: (url) => ipcRenderer.invoke("article:fetch", url),
  chat: (options) => ipcRenderer.invoke("ai:chat", options),
  selectLocalImage: () => ipcRenderer.invoke("image:selectLocal"),
  imageFromPath: (filePath) => ipcRenderer.invoke("image:fromPath", filePath),
  generateImage: (options) => ipcRenderer.invoke("image:generate", options),
  saveMarkdown: (payload) => ipcRenderer.invoke("file:saveMarkdown", payload),
  chooseSaveDir: () => ipcRenderer.invoke("saveDir:choose"),
  openSaveDir: () => ipcRenderer.invoke("saveDir:open"),
  openDesktop: () => ipcRenderer.invoke("desktop:open"),
  openExternal: (url) => ipcRenderer.invoke("external:open", url),
  readClipboard: () => ipcRenderer.invoke("clipboard:readText"),
  writeClipboard: (text) => ipcRenderer.invoke("clipboard:writeText", text),
  writeRichClipboard: (payload) => ipcRenderer.invoke("clipboard:writeRich", payload),
  minimizeWindow: () => ipcRenderer.invoke("window:minimize"),
  toggleMaximizeWindow: () => ipcRenderer.invoke("window:toggleMaximize"),
  closeWindow: () => ipcRenderer.invoke("window:close"),
  setLogPanelOpen: (open) => ipcRenderer.invoke("window:setLogPanelOpen", open),
  onToast: (callback) => {
    ipcRenderer.on("app:toast", (_event, message) => callback(String(message || "")));
  },
  onContextMenuAction: (callback) => {
    ipcRenderer.on("context:action", (_event, payload) => callback(payload || {}));
  },
  onChatStream: (callback) => {
    ipcRenderer.on("ai:chat-chunk", (_event, data) => callback(data || {}));
  }
});
