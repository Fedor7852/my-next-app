import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>Next.js: структура проекта, Server и Client Components</h1>
      <p>
        Практическая работа. Откройте любую страницу из списка, чтобы увидеть
        работу Server Components, Client Components, директив{" "}
        <code>&apos;use client&apos;</code> и <code>&apos;use server&apos;</code>,
        а также статических и динамических маршрутов.
      </p>

      <h2>Server и Client Components</h2>
      <ul>
        <li>
          <Link href="/server-demo">Server Component</Link> —{" "}
          <code>app/server-demo/page.tsx</code>, <code>async</code>-компонент
          без директивы
        </li>
        <li>
          <Link href="/client-demo">Client Component</Link> —{" "}
          <code>app/client-demo/page.tsx</code> с директивой{" "}
          <code>&apos;use client&apos;</code> и хуком <code>useState</code>
        </li>
        <li>
          <Link href="/greet-demo">Server Function (&apos;use server&apos;)</Link>{" "}
          — вызов серверной функции <code>greet</code> из клиентского компонента
        </li>
      </ul>

      <h2>Маршруты</h2>
      <ul>
        <li>
          <Link href="/about">О нас</Link> — статическая страница{" "}
          <code>/about</code>
        </li>
        <li>
          <Link href="/blog/nextjs-vvedenie">Статья: nextjs-vvedenie</Link> —{" "}
          динамический маршрут <code>/blog/[slug]</code>
        </li>
        <li>
          <Link href="/blog/react-osnovy">Статья: react-osnovy</Link> — второй
          slug из <code>generateStaticParams</code>
        </li>
        <li>
          <Link href="/products/1">Товар 1 — Ноутбук</Link> — карточка товара
          с интерактивной кнопкой «В корзину»
        </li>
        <li>
          <Link href="/products/2">Товар 2 — Мышь</Link> — ещё одна карточка
        </li>
        <li>
          <Link href="/products/999">Товар 999</Link> — пример «Товар не найден»
        </li>
      </ul>
    </main>
  );
}
