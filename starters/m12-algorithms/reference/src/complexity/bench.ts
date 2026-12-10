// Урок 12.4. Как растёт время работы hasDuplicates, когда n удваивается. Запуск: npm run bench
import { hasDuplicates } from "./has-duplicates.ts";
import { measure } from "./measure.ts";

const rows = [];
let previous = 0;

for (let n = 2_000; n <= 32_000; n *= 2) {
  const items = Array.from({ length: n }, (_, i) => n - i); // без повторов — самый долгий случай
  // три замера, берём лучший: компьютер в любой момент может отвлечься на другие программы
  const ms = Math.min(...[1, 2, 3].map(() => measure(() => hasDuplicates(items))));
  rows.push({
    n,
    "время, мс": Number(ms.toFixed(2)),
    "во сколько раз дольше": previous ? Number((ms / previous).toFixed(1)) : "—",
  });
  previous = ms;
}

console.table(rows);
