import '../../styles/globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Екомоніторинг (App Router)',
  description: 'Демонстрація App Router підходу',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body>
        <div className="layout">
          <header className="header app-router-header">
            <div className="header-content">
              <a href="" className="logo">
                Екомоніторинг (App Router)
              </a>
               {/* Pages Router Dropdown */}
            <div className="nav-dropdown">
              <span>📁 Pages Router ▼</span>
              <div className="dropdown-content">
                <Link href="/basic/stations">Станції (SSR)</Link>
                <Link href="/basic/about">Про систему (SSG)</Link>
                <Link href="/basic/stats">Статистика (ISR)</Link>
                <Link href="/basic/hydration-demo">Демо гідратації</Link>
                <Link href="/basic/rendering-methods">Методи рендерингу</Link>
              </div>
            </div>

            {/* App Router */}
            <div className="nav-dropdown">
              <span>🚀 App Router ▼</span>
              <div className="dropdown-content">
                <Link href="/modern/stations">Станції (SSR)</Link>
                <Link href="/modern/about">Про систему (SSG)</Link>
                <Link href="/modern/stats">Статистика (ISR)</Link>
                <Link href="/modern/hydration">Демо гідратації</Link>
              </div>
            </div>
            </div>
          </header>

          <main className="main">{children}</main>

          <footer className="footer">
            <p>© 2026 App Router демо | Кафедра ЦТЕ | КПІ ім. Ігоря Сікорського</p>
          </footer>
        </div>
      </body>
    </html>
  );
}