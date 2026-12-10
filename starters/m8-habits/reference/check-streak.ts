// Проверка серии: node check-streak.ts — четыре true
import { streak } from "./src/lib/habits.ts";

const habit = { id: "1", name: "Бег", days: ["2026-12-01", "2026-12-02", "2026-12-03"] };

console.log(streak(habit, "2026-12-03") === 3); // сегодня отмечено — три дня подряд
console.log(streak(habit, "2026-12-04") === 3); // сегодня ещё нет — серия не прервана
console.log(streak(habit, "2026-12-05") === 0); // вчера пропущено — серии нет
console.log(streak({ ...habit, days: ["2026-11-30", "2026-12-01"] }, "2026-12-01") === 2); // через месяц
