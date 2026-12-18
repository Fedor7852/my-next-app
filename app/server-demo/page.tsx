// Server Component (по умолчанию) — нет директивы в начале файла
// Время должно вычисляться при каждом запросе, поэтому маршрут динамический.
export const dynamic = "force-dynamic";

export default async function ServerDemo() {
  const time = new Date().toISOString();

  console.log("Это сообщение появится в терминале, а не в браузере");

  return (
    <div>
      <h1>Server Component</h1>
      <p>Время на сервере: {time}</p>
      <p>
        Этот компонент объявлен как <code>async</code>. Сообщение из{" "}
        <code>console.log</code> появляется в терминале, где запущен сервер, а
        не в консоли браузера.
      </p>
    </div>
  );
}
