import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js: структура проекта, Server и Client Components",
  description:
    "Практическая работа: App Router, Server и Client Components, директивы 'use client' и 'use server', статические и динамические страницы",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
