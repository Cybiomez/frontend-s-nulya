import { defineConfig } from "vite"

// Две страницы: при сборке Vite берёт только index.html, если не перечислить все
export default defineConfig({
  build: {
    rolldownOptions: {
      input: ["index.html", "lesson.html"],
    },
  },
})
