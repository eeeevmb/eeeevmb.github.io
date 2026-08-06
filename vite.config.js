import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  // 使用相对路径，部署到“用户名.github.io/仓库名/”时也能正确加载资源。
  base: "./",
});
