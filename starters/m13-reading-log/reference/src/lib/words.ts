// 1 страница, 2 страницы, 5 страниц — Intl.PluralRules знает правила русского языка
const rules = new Intl.PluralRules("ru-RU");

export function pagesWord(count: number): string {
  const rule = rules.select(count);
  return `${count} ${rule === "one" ? "страница" : rule === "few" ? "страницы" : "страниц"}`;
}
