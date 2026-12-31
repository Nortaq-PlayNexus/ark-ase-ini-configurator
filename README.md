# ARK ASE INI Configurator

Desktop editor (React + Vite + Electron) for ARK: Survival Evolved `GameUserSettings.ini` / `Game.ini`.

## Features
- Visual editors for gameplay settings, engram points, stack sizes, breeding, taming, crafting, loot tables, spawns, weather, tribe management and more
- Raw INI editor, importer, validator, diff/compare, history snapshots and presets
- Server calculators (breeding, resources, stats, timelines) and bundled wiki/guides
- Desktop save dialog via a sandboxed Electron preload bridge

## Build
```powershell
npm ci
npm run build      # Vite + heavy JS obfuscation (control-flow flattening, rc4 string array, self-defending)
npm run dist       # Electron portable x64 exe -> release/
```
Packaged exe: `release/ARK-ASE-INI-Configurator-<version>-portable.exe`

## Hardening
- Obfuscated single-file renderer bundle (`vite.config.ts` -> `protectBundle`)
- Electron: `enableSandbox()`, `contextIsolation`, `nodeIntegration: false`, `devTools: false`, F12/Ctrl+Shift+I blocked, menu removed, navigation locked, code packed in `app.asar`

## Notes
- Unsigned exe (no code-signing certificate) -> SmartScreen "Unknown publisher"
- Obfuscation raises the cost of reverse engineering; it is not unbreakable. Ship only the portable exe, not `win-unpacked` or source, if the goal is to keep the client opaque.
