// Полоса «нет связи»: сервер учебника недоступен, показана запасная копия данных
type Props = {
  onRetry: () => void;
};

export function OfflineBar({ onRetry }: Props) {
  return (
    <div className="offline" role="status">
      <div className="wrapper offline__inner">
        <span>
          Нет связи с сервером учебника — показана копия данных. Отметки сохраняются только в этом
          браузере.
        </span>
        <button className="offline__retry" type="button" onClick={onRetry}>
          Повторить
        </button>
      </div>
    </div>
  );
}
