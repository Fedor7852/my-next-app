# my-next-app

Практическая работа **«Структура проекта Next.js. Server и Client Components»**.
Приложение создано через `create-next-app` (Next.js **16.5.2**, React 19, TypeScript,
ESLint, App Router, без Tailwind и без `src/`).

![Главная страница](docs/next-home.png)

## Запуск

```bash
npm install        # или pnpm install
npm run dev        # http://localhost:3000
npm run build      # production-сборка
npm run start      # запуск собранного приложения
npm run lint       # проверка ESLint
```

Проект установлен через `pnpm`, но скрипты совместимы и с `npm`.

## Структура проекта

```
my-next-app/
├── app/                              App Router: маршруты, макеты, страницы
│   ├── layout.tsx                    общий каркас всех страниц (<html lang="ru">)
│   ├── globals.css                   глобальные стили
│   ├── page.tsx                      /                главная со ссылками на демо
│   ├── server-demo/page.tsx          /server-demo     Server Component (async, console.log на сервере)
│   ├── client-demo/page.tsx          /client-demo     Client Component ('use client', useState, onClick)
│   ├── actions.ts                    'use server'      Server Function greet()
│   ├── greet-demo/
│   │   ├── page.tsx                  /greet-demo      страница-обёртка
│   │   └── GreetDemo.tsx             Client Component, вызывает greet() из actions.ts
│   ├── about/page.tsx                /about           статическая страница
│   ├── blog/[slug]/page.tsx          /blog/[slug]     динамический маршрут + generateStaticParams
│   └── products/[id]/
│       ├── page.tsx                  /products/[id]   Server Component получает данные
│       └── add-to-cart-button.tsx    Client Component «В корзину»
├── public/                           статические ресурсы (доступны от /)
├── docs/                             скриншоты страниц
├── next.config.ts                    конфигурация Next.js
├── package.json                      зависимости и скрипты
└── README.md
```

| Путь | Назначение |
|---|---|
| `app/` | App Router: маршруты (папки = сегменты URL), макеты, страницы, API-маршруты |
| `public/` | статические файлы: изображения, шрифты, favicon; копируются в корень сайта как есть |
| `next.config.ts` | конфигурация Next.js (сборка, окружение, редиректы, изображения и т. п.) |
| `package.json` | зависимости и npm-скрипты (`dev`, `build`, `start`, `lint`) |
| `src/` | не используется (по заданию выбрано «No»), исходники лежат прямо в корне |

### Специальные файлы App Router

| Файл | Назначение |
|---|---|
| `page.tsx` | делает сегмент публичным маршрутом и задаёт его UI |
| `layout.tsx` | общий UI для сегмента и потомков, не перемонтируется при навигации |
| `loading.tsx` | UI загрузки (Suspense-обёртка) для сегмента |
| `error.tsx` | граница ошибок сегмента |
| `not-found.tsx` | страница 404 для сегмента |
| `route.ts` | API-эндпоинт (Route Handler), не UI |
| `template.tsx` | как `layout`, но перемонтируется при каждой навигации |

## Что сделано по заданиям

| Задание | Файл | Проверка |
|---|---|---|
| 1.1. Структура проекта | `app/`, `public/`, `next.config.ts`, `package.json` | проект создан `create-next-app@latest` |
| 1.2. Специальные файлы | `app/layout.tsx`, `app/page.tsx` и др. | таблица выше |
| 2.1. Server Component по умолчанию | `app/server-demo/page.tsx` — `async`, `new Date()`, `console.log` | в терминале dev-сервера: «Это сообщение появится в терминале, а не в браузере» |
| 2.2. Client Component | `app/client-demo/page.tsx` — `'use client'`, `useState`, `onClick` | кнопка: `Кликов: 0` → 1 → 2, `console.log` в консоли браузера |
| 2.3. Server Function | `app/actions.ts` (`'use server'`, `greet`) + `app/greet-demo/GreetDemo.tsx` | по клику: «Привет, Студент! Время на сервере: …», в терминале — `greet("Студент")` |
| 3.1. Статическая страница | `app/about/page.tsx` | `/about`: «О нас», «Мы изучаем Next.js.» |
| 3.2. Динамический маршрут | `app/blog/[slug]/page.tsx` — `await params` | `/blog/nextjs-vvedenie` → «Статья: nextjs-vvedenie» |
| 3.3. `generateStaticParams` | там же — 2 slug | при сборке — SSG-страницы `/blog/nextjs-vvedenie` и `/blog/react-osnovy` |
| Кейс «Карточка товара» | `app/products/[id]/page.tsx` + `add-to-cart-button.tsx` | `/products/1`: «Ноутбук», «Цена: 75000 ₽», кнопка «В корзину» → «Добавлено!» (disabled) |

Дополнительно главная страница (`app/page.tsx`) содержит ссылки на все демо-страницы.

### Фрагменты кода

`app/server-demo/page.tsx`:

```tsx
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
    </div>
  );
}
```

`app/actions.ts`:

```ts
"use server"; // Все экспорты файла выполняются на сервере

export async function greet(name: string) {
  const timestamp = new Date().toISOString();
  return `Привет, ${name}! Время на сервере: ${timestamp}`;
}
```

`app/greet-demo/GreetDemo.tsx`:

```tsx
"use client";

import { useState } from "react";
import { greet } from "../actions";

export default function GreetDemo() {
  const [message, setMessage] = useState("");

  return (
    <div>
      <button
        type="button"
        onClick={async () => setMessage(await greet("Студент"))}
      >
        Поздороваться
      </button>
      <p>{message}</p>
    </div>
  );
}
```

`app/blog/[slug]/page.tsx`:

```tsx
export async function generateStaticParams() {
  return [{ slug: "nextjs-vvedenie" }, { slug: "react-osnovy" }];
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <article>
      <h1>Статья: {slug}</h1>
    </article>
  );
}
```

## Проверка результата

| URL | Что видно |
|---|---|
| `/` | заголовок и ссылки на все демо-страницы |
| `/server-demo` | «Server Component», «Время на сервере: 2026-…»; сообщение — в терминале |
| `/client-demo` | «Client Component», кнопка «Кликов: 0», по клику увеличивается |
| `/greet-demo` | кнопка «Поздороваться» → «Привет, Студент! Время на сервере: …» |
| `/about` | «О нас», «Мы изучаем Next.js.» |
| `/blog/nextjs-vvedenie` | «Статья: nextjs-vvedenie» |
| `/blog/react-osnovy` | «Статья: react-osnovy» |
| `/products/1` | «Ноутбук», «Цена: 75000 ₽», кнопка «В корзину» → «Добавлено!» |
| `/products/2` | «Мышь», «Цена: 1500 ₽» |
| `/products/999` | «Товар не найден» |

Пример логов dev-сервера:

```
GET /server-demo 200
Это сообщение появится в терминале, а не в браузере
GET /client-demo 200
Это сообщение появится в консоли браузера
POST /greet-demo 200
  └─ ƒ greet("Студент") in 1ms app/actions.ts
```

`console.log` в Client Component срабатывает и на сервере при первичном рендере (SSR),
и в браузере при гидратации — поэтому в терминале он тоже виден. В браузере его можно
посмотреть в DevTools → Console (F12). Код Server Component в браузер не попадает.

Вывод `npm run build`:

```
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├   /blog/[slug]
│ ├ ● /blog/nextjs-vvedenie
│ └ ● /blog/react-osnovy
├ ○ /client-demo
├ ○ /greet-demo
├ ƒ /products/[id]
└ ƒ /server-demo

○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand
```

Обе статьи блога сгенерированы статически (SSG) через `generateStaticParams`.
`/server-demo` и `/products/[id]` рендерятся по запросу: им нужны актуальное время
и данные для любого `slug`/`id`.

> В `next.config.ts` оставлена пустая конфигурация (без экспериментальных
> `cacheComponents` / `partialPrefetching`, которые create-next-app включает по
> умолчанию): в этом режиме `new Date()` в Server Component не ломает сборку, а
> `export const dynamic = "force-dynamic"` работает как в классических примерах из
> методички.

Скриншоты: [главная](docs/next-home.png), [Client Component](docs/next-client-demo.png),
[Server Function](docs/next-greet-demo.png), [карточка товара](docs/next-product.png).

## Server Components и Client Components

| Характеристика | Server Component | Client Component |
|---|---|---|
| Где выполняется | только на сервере | сервер (HTML) + браузер (гидратация) |
| Директива | нет (по умолчанию) | `'use client'` в начале файла |
| `async/await` | да, компонент может быть `async` | нет, компонент не может быть `async` |
| Хуки React | недоступны | доступны (`useState`, `useEffect` и др.) |
| Обработчики событий | недоступны | доступны (`onClick`, `onChange`) |
| Доступ к БД/ФС | да, напрямую | нет, только через API/Server Functions |
| Размер бандла | 0 KB (код не отправляется в браузер) | добавляет код в клиентский бандл |

## Типичные ошибки

| Ошибка | Как исправить |
|---|---|
| Хуки (`useState`, `useEffect`) в Server Component | добавить `'use client'` или вынести интерактивную часть в отдельный Client Component |
| Забыта директива `'use client'` при `onClick` | сборка падает с ошибкой про обработчики событий — добавить директиву в первую строку файла |
| `async` в Client Component | клиентский компонент не может быть `async`: получить данные в родительском Server Component и передать через props (или `useEffect`) |
| Ожидание синхронного `params` в Next.js 15 | `params` — `Promise`: `const { slug } = await params` или `use(params)` в клиентском компоненте |
| `'use client'` не в первой строке | директива должна идти до всех импортов, в самом начале файла |

## Вопросы для самопроверки

1. **Какую роль играют папки `app/`, `public/` и файл `next.config.js` в структуре проекта?**
   `app/` — корень App Router: папки задают сегменты URL, файлы `page.tsx`, `layout.tsx`,
   `route.ts` и др. определяют страницы, макеты и API. `public/` — статические файлы
   (изображения, шрифты, favicon), которые отдаются по адресу от корня `/` без сборки.
   `next.config.js` (в проекте — `next.config.ts`) — конфигурация Next.js: настройки
   сборки, переменные окружения, редиректы, оптимизация изображений и т. п.

2. **Какие файлы в App Router делают маршрут публичным, а какие создают общий UI?**
   Публичный маршрут создаёт `page.tsx`. Общий UI — `layout.tsx` (общий каркас для
   сегмента и вложенных страниц; не перемонтируется при переходах) и `template.tsx`
   (похож на layout, но перемонтируется). Служебные: `loading.tsx` (состояние загрузки),
   `error.tsx` (граница ошибок), `not-found.tsx` (404), `route.ts` (API-эндпоинт).

3. **В чём разница между Server Component и Client Component с точки зрения выполнения кода?**
   Server Component выполняется только на сервере: его код не включается в клиентский
   бандл, он может быть `async` и напрямую обращаться к БД/ФС. Client Component
   рендерится на сервере для первичного HTML, а затем гидратируется в браузере: его код
   входит в клиентский бандл, доступны хуки и обработчики событий, но он не может быть
   `async`.

4. **Когда необходимо добавлять директиву `'use client'`?**
   Когда компонент использует хуки (`useState`, `useEffect`, `useReducer` и др.),
   браузерные API (`window`, `localStorage`), обработчики событий (`onClick`, `onChange`)
   или клиентские библиотеки. Директива объявляет границу модульного графа: все импорты
   этого файла попадают в клиентский бандл.

5. **Как создать динамический маршрут и получить значение параметра в Next.js 15?**
   Создать папку с именем сегмента в квадратных скобках, например `app/blog/[slug]/`,
   и файл `page.tsx`. Значение приходит в пропсе `params`, который в Next.js 15 —
   `Promise`: `const { slug } = await params` в async Server Component (в клиентском
   компоненте — `use(params)`).

6. **Что такое `generateStaticParams` и для чего она используется?**
   Функция в модуле динамического сегмента, которая возвращает массив значений
   параметров. Next.js вызывает её при сборке и заранее генерирует для них статические
   HTML-страницы (SSG). В примере возвращаются `nextjs-vvedenie` и `react-osnovy`.

7. **Почему Server Components не увеличивают размер клиентского JavaScript-бандла?**
   Их код выполняется на сервере и в браузер не отправляется: клиент получает только
   RSC-полезную нагрузку (готовую разметку и данные). В клиентский бандл попадают лишь
   Client Components и их импорты. Поэтому тяжёлые зависимости и запросы к БД остаются
   на сервере.

## Источники

- Next.js Documentation. Project Structure — https://nextjs.org/docs/app/getting-started/project-structure
- Next.js Documentation. Server and Client Components — https://nextjs.org/docs/app/getting-started/server-and-client-components
- Next.js Documentation. `'use server'` directive — https://nextjs.org/docs/app/api-reference/directives/use-server
- Next.js Documentation. Dynamic Segments — https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes
- Next.js Documentation. `generateStaticParams` — https://nextjs.org/docs/app/api-reference/functions/generate-static-params
