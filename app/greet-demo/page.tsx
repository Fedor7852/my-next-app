import GreetDemo from "./GreetDemo";

export default function GreetDemoPage() {
  return (
    <main>
      <h1>Server Function</h1>
      <p>
        Кнопка вызывает функцию <code>greet</code> из файла{" "}
        <code>app/actions.ts</code> с директивой{" "}
        <code>&apos;use server&apos;</code>. Функция выполняется на сервере, а
        результат возвращается в клиентский компонент.
      </p>
      <GreetDemo />
    </main>
  );
}
