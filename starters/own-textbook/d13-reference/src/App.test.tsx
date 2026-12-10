// Сайт целиком, но без сервера: модуль api.ts подменён, данные — из копии в src/data. Урок 10.Д
import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App.tsx";
import * as api from "./api.ts";
import { todayKey } from "./dates.ts";
import modulesJson from "./data/modules.json";
import lesson43 from "./data/lessons/4-3.json";
import { queryClient } from "./queryClient.ts";
import { readDoneLog } from "./stats.ts";
import { useSession } from "./store/session.ts";

// Все запросы — шпионы. ApiError, isOffline и работа с токеном — настоящие
vi.mock(import("./api.ts"), async (importOriginal) => ({
  ...(await importOriginal()),
  login: vi.fn(),
  logout: vi.fn(),
  getMe: vi.fn(),
  getModules: vi.fn(),
  getLesson: vi.fn(),
  getProgress: vi.fn(),
  saveProgress: vi.fn(),
}));

function renderApp(path: string) {
  render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("сайт учебника", () => {
  beforeEach(() => {
    // Страницы прокручивают окно наверх, а в jsdom прокрутки нет — подменяем пустышкой
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    vi.mocked(api.getMe).mockResolvedValue({ login: "tester", name: "Тест" });
    vi.mocked(api.getModules).mockResolvedValue(modulesJson);
    vi.mocked(api.getLesson).mockResolvedValue(lesson43);
    vi.mocked(api.getProgress).mockResolvedValue({ "fsn:done:4-2.html": true });
    vi.mocked(api.saveProgress).mockResolvedValue({ ok: true });
  });

  afterEach(() => {
    queryClient.clear(); // кэш запросов общий на весь сайт — между тестами чистим
    useSession.setState({ loggedIn: false, offline: false, message: "" });
    vi.clearAllMocks();
    vi.restoreAllMocks();
  });

  it("прямая ссылка без входа → вход → тот же урок", async () => {
    const user = userEvent.setup();
    vi.mocked(api.login).mockResolvedValue({
      token: "t",
      login: "tester",
      name: "Тест",
      expires: 0,
    });
    renderApp("/lessons/4-3");

    await user.type(screen.getByLabelText("Логин"), "tester");
    await user.type(screen.getByLabelText("Пароль"), "secret");
    await user.click(screen.getByRole("button", { name: "Войти" }));

    expect(
      await screen.findByRole("heading", { level: 1, name: "CSS Modules и Tailwind" }),
    ).toBeInTheDocument();
    expect(api.login).toHaveBeenCalledWith("tester", "secret");
  });

  it("главная считает процент по отметкам с сервера", async () => {
    useSession.setState({ loggedIn: true });
    renderApp("/");

    const total = await screen.findByRole("region", { name: "Мой прогресс" });
    const all = modulesJson
      .flatMap((module) => module.lessons)
      .filter((lesson) => !lesson.optional);
    expect(within(total).getByText(`основной путь: 1 из ${all.length} уроков`)).toBeInTheDocument();
  });

  it("галочка уходит на сервер", async () => {
    const user = userEvent.setup();
    useSession.setState({ loggedIn: true });
    renderApp("/lessons/4-3");

    const [first] = await screen.findAllByRole("checkbox");
    await user.click(first);

    expect(await screen.findByText("Сохранено на сервере.")).toBeInTheDocument();
    expect(api.saveProgress).toHaveBeenCalledWith({
      "fsn:4-3.html": [true, false, false, false],
      "fsn:done:4-3.html": false,
    });
  });

  it("сервер не принял отметку — галочка снимается сама", async () => {
    const user = userEvent.setup();
    vi.mocked(api.saveProgress).mockRejectedValue(new api.ApiError("Ошибка сервера: 500", 500));
    useSession.setState({ loggedIn: true });
    renderApp("/lessons/4-3");

    const [first] = await screen.findAllByRole("checkbox");
    await user.click(first);

    expect(await screen.findByText(/Отметка отменена/)).toBeInTheDocument();
    expect(first).not.toBeChecked();
  });

  it("нет связи — полоса «нет связи» и копия данных", async () => {
    vi.mocked(api.getModules).mockRejectedValue(new api.ApiError("Нет связи", 0));
    useSession.setState({ loggedIn: true });
    renderApp("/");

    expect(await screen.findByText(/Нет связи с сервером учебника/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Учебник, который я собираю сам" })).toBeVisible();
  });

  // Урок 13.Д: поиск и статистика
  it("поиск на главной находит урок по слову и по номеру", async () => {
    const user = userEvent.setup();
    useSession.setState({ loggedIn: true });
    renderApp("/");

    const input = await screen.findByLabelText("Найти урок");
    // Та же ссылка есть и в карточке модуля — ищем только в результатах поиска
    const search = screen.getByRole("search", { name: "Поиск по урокам" });
    await user.type(input, "TAILWIND");
    expect(
      within(search).getByRole("link", { name: /4\.3 CSS Modules и Tailwind/ }),
    ).toBeInTheDocument();

    await user.clear(input);
    await user.type(input, "4,3");
    expect(
      within(search).getByRole("link", { name: /4\.3 CSS Modules и Tailwind/ }),
    ).toBeInTheDocument();

    await user.type(input, " ёжик");
    expect(screen.getByRole("status")).toHaveTextContent("Ничего не нашлось");
  });

  it("все галочки урока — день в дневнике статистики", async () => {
    const user = userEvent.setup();
    useSession.setState({ loggedIn: true });
    renderApp("/lessons/4-3");

    for (const box of await screen.findAllByRole("checkbox")) {
      await user.click(box);
    }

    expect(await screen.findByText("✓ Урок пройден")).toBeInTheDocument();
    await waitFor(() => expect(readDoneLog()).toEqual({ "4-3": todayKey() }));
  });

  it("статистика: серия и сегодня — из дневника, пройденное — с сервера", async () => {
    localStorage.setItem("my:done-log", JSON.stringify({ "4-2": todayKey() }));
    useSession.setState({ loggedIn: true });
    renderApp("/stats");

    expect(await screen.findByText("серия: 1 день подряд")).toBeInTheDocument();
    expect(screen.getByText("сегодня: 1 урок")).toBeInTheDocument();
    expect(screen.getByText("всего пройдено: 1 урок")).toBeInTheDocument();
  });
});
