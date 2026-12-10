// Главный компонент: состояние списка и выбранного города, обработчики — здесь (урок 8.4)
import { useEffect, useState } from "react";
import { CityForm } from "./components/CityForm.tsx";
import { CityList } from "./components/CityList.tsx";
import { Footer } from "./components/Footer.tsx";
import { Header } from "./components/Header.tsx";
import { Section } from "./components/Section.tsx";
import { Summary } from "./components/Summary.tsx";
import { WeatherPanel } from "./components/WeatherPanel.tsx";
import { initialCities } from "./data.ts";
import type { City } from "./types.ts";

export function App() {
  const [cities, setCities] = useState<City[]>(initialCities);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Не отдельное состояние, а вывод из двух имеющихся: удалили город — выбор пропал сам
  const selected = cities.find((city) => city.id === selectedId) ?? null;

  // Заголовок вкладки — вне React, поэтому эффект (урок 8.6)
  useEffect(() => {
    document.title = `Мои города (${cities.length})`;
  }, [cities.length]);

  function toggleVisited(id: string) {
    setCities(cities.map((city) => (city.id === id ? { ...city, visited: !city.visited } : city)));
  }

  function removeCity(id: string) {
    setCities(cities.filter((city) => city.id !== id));
  }

  function addCity(city: City) {
    setCities([...cities, city]);
  }

  return (
    <>
      <Header />
      <main className="wrapper">
        <Summary cities={cities} />
        <Section title="Список">
          <CityList
            cities={cities}
            selectedId={selectedId}
            onToggle={toggleVisited}
            onRemove={removeCity}
            onSelect={setSelectedId}
          />
        </Section>
        <Section title="Погода">
          <WeatherPanel city={selected} />
        </Section>
        <Section title="Добавить город">
          <CityForm cities={cities} onAdd={addCity} />
        </Section>
      </main>
      <Footer />
    </>
  );
}
