# Эталон: переключатель темы на личном сайте (уроки 5.7 и 5.9)

Стартового набора нет: урок продолжает ваш сайт `about-me` из модуля 3. В `reference/` — эталон модуля 3
(`starters/m3-site/reference`) с переключателем темы.

Что изменилось по сравнению с модулем 3:

| Файл | Что изменилось |
|---|---|
| `style.css` | палитра на `light-dark()`, правила `:root[data-theme="light"]` и `:root[data-theme="dark"]` вместо медиазапроса, стиль кнопки `.theme-toggle` |
| `index.html`, `projects.html`, `contact.html` | кнопка `.theme-toggle` в шапке и `<script src="theme.js" defer>` в `head` |
| `theme.js` | переключение темы (урок 5.7) и запоминание выбора в localStorage (урок 5.9) |
