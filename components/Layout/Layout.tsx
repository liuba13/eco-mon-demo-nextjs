import Link from 'next/link';
import { useRouter } from 'next/router';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const router = useRouter();

  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <Link href="/" className="logo">
            🌍 Екомоніторинг (Гібрид)
          </Link>
          <nav className="nav">
            <Link 
              href="/" 
              className={router.pathname === '/' ? 'active' : ''}
            >
              Головна
            </Link>
            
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
            {/* <Link 
              href="/modern" 
              className={router.pathname.startsWith('/modern') ? 'active' : ''}
            >
              🚀 App Router
            </Link> */}
          </nav>
        </div>
      </header>

      <main className="main">
        {children}
      </main>

      <footer className="footer">
        <p>
          © 2026 Гібридний демо-проєкт | Кафедра ЦТЕ | КПІ ім. Ігоря Сікорського
        </p>
        <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
          <strong>Pages Router:</strong> /basic/* | <strong>App Router:</strong> /modern/*
        </p>
      </footer>
    </div>
  );
}