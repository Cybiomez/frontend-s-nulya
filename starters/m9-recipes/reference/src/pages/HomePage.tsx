// Главная: приветствие и ссылки на разделы
import { Link } from "react-router";

export function HomePage() {
  return (
    <section className="hero">
      <h1>Рецепты на каждый день</h1>
      <p>
        Полсотни рецептов с учебного сервера DummyJSON: выбирайте, сохраняйте в избранное,
        оценивайте.
      </p>
      <p>
        <Link className="button" to="/recipes">
          Смотреть рецепты
        </Link>
      </p>
    </section>
  );
}
