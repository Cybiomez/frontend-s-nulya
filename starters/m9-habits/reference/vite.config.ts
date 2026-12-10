import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Сайт живёт в папке: https://<логин>.github.io/habits/ — урок 4.4.
// Назвали репозиторий иначе — поменяйте имя и здесь.
export default defineConfig({
  plugins: [react()],
  base: "/habits/",
});
