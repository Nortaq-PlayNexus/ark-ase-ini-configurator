import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import JavaScriptObfuscator from "javascript-obfuscator";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Post-build hardening: obfuscate the inlined <script> with heavy control-flow
 * flattening, string-array encoding, dead-code injection and self-defending.
 * Runs only for production builds.
 */
function protectBundle(): Plugin {
  return {
    name: "ark-protect-bundle",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (!fileName.endsWith(".html") || chunk.type !== "asset") continue;
        let html = typeof chunk.source === "string" ? chunk.source : Buffer.from(chunk.source).toString("utf8");
        html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/g, (full, attrs, code) => {
          if (!code.trim() || /type\s*=\s*["']application\/json["']/.test(attrs)) return full;
          const result = JavaScriptObfuscator.obfuscate(code, {
            compact: true,
            target: "browser",
            identifierNamesGenerator: "mangled-shuffled",
            renameGlobals: false,
            controlFlowFlattening: true,
            controlFlowFlatteningThreshold: 0.85,
            deadCodeInjection: true,
            deadCodeInjectionThreshold: 0.4,
            stringArray: true,
            stringArrayThreshold: 0.9,
            stringArrayEncoding: ["rc4", "base64"],
            stringArrayIndexShift: true,
            stringArrayRotate: true,
            stringArrayWrappersCount: 5,
            stringArrayWrappersType: "function",
            stringArrayWrappersChainedCalls: true,
            splitStrings: true,
            splitStringsChunkLength: 8,
            numbersToExpressions: true,
            simplify: true,
            transformObjectKeys: true,
            unicodeEscapeSequence: false,
            selfDefending: true,
            disableConsoleOutput: true,
            debugProtection: true,
            debugProtectionInterval: 4000,
            seed: 0,
          });
          return `<script${attrs}>${result.getObfuscatedCode()}</script>`;
        });
        chunk.source = html;
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile(), protectBundle()],
  base: "./",
  build: {
    minify: "terser",
    terserOptions: {
      compress: { drop_console: true, drop_debugger: true, passes: 3 },
      mangle: { toplevel: true },
      format: { comments: false },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
