// Урок 12.6. Дерево категорий интернет-магазина: у каждой категории — название и подкатегории
export type Category = {
  title: string;
  children: Category[];
};

export const catalog: Category = {
  title: "Каталог",
  children: [
    {
      title: "Электроника",
      children: [
        {
          title: "Ноутбуки",
          children: [
            { title: "Игровые", children: [] },
            { title: "Ультрабуки", children: [] },
          ],
        },
        { title: "Смартфоны", children: [] },
      ],
    },
    {
      title: "Книги",
      children: [
        {
          title: "Программирование",
          children: [{ title: "JavaScript", children: [] }],
        },
        { title: "Фантастика", children: [] },
      ],
    },
    { title: "Дом и сад", children: [] },
  ],
};

// Цепочка из depth категорий: у каждой ровно одна подкатегория. Нужна, чтобы переполнить стек вызовов
export function makeChain(depth: number): Category {
  let node: Category = { title: `Уровень ${depth}`, children: [] };
  for (let level = depth - 1; level >= 1; level--) {
    node = { title: `Уровень ${level}`, children: [node] };
  }
  return node;
}
