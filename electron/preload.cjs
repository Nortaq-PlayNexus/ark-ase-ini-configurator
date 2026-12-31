const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("arkDesktop", {
  saveFile: (name, content) => ipcRenderer.invoke("app:save-file", { name, content }),
});
