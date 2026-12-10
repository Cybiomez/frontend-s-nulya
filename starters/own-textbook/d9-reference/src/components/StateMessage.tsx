// Загрузка или ошибка на месте страницы; onRetry — кнопка «Повторить»
type Props = {
  title?: string;
  text: string;
  onRetry?: () => void;
};

export function StateMessage({ title, text, onRetry }: Props) {
  return (
    <section className="state" aria-busy={title === undefined}>
      {title && <h1 className="state__title">{title}</h1>}
      <p className="state__text">{text}</p>
      {onRetry && (
        <button className="button" type="button" onClick={onRetry}>
          Повторить
        </button>
      )}
    </section>
  );
}
