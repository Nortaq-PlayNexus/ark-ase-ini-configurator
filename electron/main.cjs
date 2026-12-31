const { app, BrowserWindow, Menu, shell, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

app.enableSandbox();

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: "#0b0f14",
    title: "ARK ASE INI Configurator",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      devTools: false,
      preload: path.join(__dirname, "preload.cjs"),
    },
  });

  win.webContents.on("before-input-event", (e, input) => {
    const k = input.key.toLowerCase();
    if (k === "f12" || (input.control && input.shift && (k === "i" || k === "j" || k === "c"))) {
      e.preventDefault();
    }
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://") || url.startsWith("http://")) shell.openExternal(url);
    return { action: "deny" };
  });

  win.webContents.on("will-navigate", (e, url) => {
    if (!url.startsWith("file://")) e.preventDefault();
  });

  win.loadFile(path.join(__dirname, "..", "dist", "index.html"));
}

ipcMain.handle("app:save-file", async (_e, { name, content }) => {
  const { dialog } = require("electron");
  const res = await dialog.showSaveDialog({
    defaultPath: name || "GameUserSettings.ini",
    filters: [{ name: "INI / Text", extensions: ["ini", "txt"] }],
  });
  if (res.canceled || !res.filePath) return { ok: false };
  fs.writeFileSync(res.filePath, content, "utf8");
  return { ok: true, path: res.filePath };
});

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on("second-instance", () => {
    const w = BrowserWindow.getAllWindows()[0];
    if (w) w.focus();
  });
  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    createWindow();
    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });
  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });
}
