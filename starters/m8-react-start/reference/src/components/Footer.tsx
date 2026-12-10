// Подвал: сколько секунд открыта страница. Эффект с уборкой — урок 8.6
import { useEffect, useState } from "react";

export function Footer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer); // уборка: компонент убрали — таймер больше не нужен
  }, []);

  return (
    <footer className="footer">
      <div className="wrapper">Песочница React · страница открыта {seconds} с</div>
    </footer>
  );
}
