// Вход — с подменённым модулем api/auth.ts: тест не ходит на настоящий сервер. Урок 10.2
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LoginPage } from "./LoginPage.tsx";
import { login } from "../api/auth.ts";
import { useAuth } from "../store/auth.ts";

// Вместо настоящего модуля — пустышки: каждая функция стала vi.fn(), ApiError — настоящий
vi.mock(import("../api/auth.ts"), async (importOriginal) => ({
  ...(await importOriginal()),
  login: vi.fn(),
}));

const emily = {
  id: 1,
  username: "emilys",
  firstName: "Emily",
  lastName: "Johnson",
  image: "",
  accessToken: "access",
  refreshToken: "refresh",
};

// Страница входа внутри роутера и кэша запросов — как в main.tsx, только адрес в памяти.
// Рядом — «главная», чтобы увидеть, куда отправит вход
function renderLogin() {
  const queryClient = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
  render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={["/login"]}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<h1>Главная</h1>} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

async function fillForm(password: string) {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText("Логин"), "emilys");
  await user.type(screen.getByLabelText("Пароль"), password);
  await user.click(screen.getByRole("button", { name: "Войти" }));
}

describe("LoginPage", () => {
  beforeEach(() => {
    useAuth.getState().logout();
  });

  afterEach(() => {
    vi.clearAllMocks(); // забыть, с чем вызывали login в прошлом тесте
  });

  it("после входа сохраняет токен и ведёт на главную", async () => {
    vi.mocked(login).mockResolvedValue(emily);
    renderLogin();

    await fillForm("emilyspass");

    expect(await screen.findByRole("heading", { name: "Главная" })).toBeInTheDocument();
    expect(login).toHaveBeenCalledWith("emilys", "emilyspass");
    expect(useAuth.getState().accessToken).toBe("access");
  });

  it("показывает ошибку по-русски и очищает пароль", async () => {
    vi.mocked(login).mockRejectedValue(new Error("Invalid credentials"));
    renderLogin();

    await fillForm("wrong");

    expect(await screen.findByRole("alert")).toHaveTextContent("Неверный логин или пароль");
    expect(screen.getByLabelText("Пароль")).toHaveValue("");
    expect(useAuth.getState().accessToken).toBeNull();
  });
});
