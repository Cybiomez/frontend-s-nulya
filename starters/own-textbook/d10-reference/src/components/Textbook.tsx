// Учебник после входа: загрузить модули и отметки, а пока не загрузились — «Загрузка…».
// Загрузилось — страница по адресу в <Outlet>, данные ей — через context
import { Outlet } from "react-router";
import { StateMessage } from "./StateMessage.tsx";
import type { TextbookContext } from "../hooks/useTextbook.ts";
import { useModules, useProgress } from "../queries.ts";

export function Textbook() {
  const modules = useModules();
  const progress = useProgress();

  if (modules.isError || progress.isError) {
    const error = modules.error ?? progress.error;
    return (
      <StateMessage
        title="Учебник не загрузился"
        text={error?.message ?? ""}
        onRetry={() => {
          void modules.refetch();
          void progress.refetch();
        }}
      />
    );
  }
  if (!modules.isSuccess || !progress.isSuccess) {
    return <StateMessage text="Загрузка…" />;
  }
  const context: TextbookContext = { modules: modules.data, progress: progress.data };
  return <Outlet context={context} />;
}
