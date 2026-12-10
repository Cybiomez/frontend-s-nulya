# Стартовый набор: каталог с сервера (урок 6.6)

Каталог товаров с учебного сервера [DummyJSON](https://dummyjson.com/docs/products): страницы, фильтр по
категории и поиск с задержкой ввода (debounce). Запускается через Live Server.

## Что в папке

| Файл | Что это |
|---|---|
| `index.html` | поле поиска, список категорий, место для карточек и кнопки страниц |
| `style.css` | оформление, готово |
| `script.js` | найденные элементы и готовая функция `createCard(product)` — дальше ваш код |
| `reference/` | эталон после урока. **Подсматривать после своей попытки** |

## Адреса DummyJSON, которые нужны в уроке

| Что | Адрес |
|---|---|
| страница товаров | `https://dummyjson.com/products?limit=12&skip=24` |
| только нужные поля | `…&select=title,price,thumbnail` |
| поиск | `https://dummyjson.com/products/search?q=phone&limit=12&skip=0` |
| категории | `https://dummyjson.com/products/categories` |
| товары категории | `https://dummyjson.com/products/category/smartphones?limit=12&skip=0` |
| нарочно медленный ответ | `…&delay=2000` — ответ через 2 секунды |

Поиск и категорию вместе DummyJSON не умеет: в эталоне выбор категории сбрасывает поиск и наоборот.
