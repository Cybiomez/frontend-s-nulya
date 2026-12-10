// Полоска прогресса: <progress max="всего" value="пройдено">
type Props = {
  done: number;
  total: number;
};

export function ProgressBar({ done, total }: Props) {
  return (
    <progress className="bar" max={total} value={done}>
      {done} из {total}
    </progress>
  );
}
