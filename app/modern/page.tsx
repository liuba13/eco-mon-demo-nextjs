import Link from 'next/link';

export const metadata = {
  title: 'App Router | Екомоніторинг',
};

export default function ModernPage() {
  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h1>🚀 App Router: Вступ</h1>
          <p className="method-badge modern">React Server Components</p>
        </div>
      </div>

      <div className="info-box modern">
        <h3>🎯 Що таке App Router?</h3>
        <p>
          App Router — це нова система маршрутизації в Next.js, яка базується на 
          React Server Components і надає потужні можливості для оптимізації.
        </p>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <h3>⚡ Async Components</h3>
          <p>Компоненти можуть бути асинхронними і виконувати запити напряму</p>
        </div>
        <div className="feature-card">
          <h3>🎨 Layouts</h3>
          <p>Шаблони сторінок з автоматичним збереженням стану</p>
        </div>
        <div className="feature-card">
          <h3>📦 Streaming</h3>
          <p>Поступове завантаження контенту для кращого UX</p>
        </div>
      </div>

      <div className="info-section" style={{ marginTop: '3rem' }}>
        <h2>🧪 Демонстрації</h2>
        
        <div className="features-grid">
          <Link href="/modern/stations" className="demo-card">
            <h3>🔄 SSR</h3>
            <p>Server-Side Rendering</p>
            <code>async function</code>
          </Link>

          <Link href="/modern/about" className="demo-card">
            <h3>📄 SSG</h3>
            <p>Static Generation</p>
            <code>dynamic = &quot;force-static&quot;</code>
          </Link>

          <Link href="/modern/stats" className="demo-card">
            <h3>🔁 ISR</h3>
            <p>Incremental Regeneration</p>
            <code>revalidate = 60</code>
          </Link>

          <Link href="/modern/hydration" className="demo-card">
            <h3>🌊 Гідратація</h3>
            <p>Server + Client Components</p>
            <code>&quot;use client&quot;</code>
          </Link>
        </div>
      </div>

      <Link href="/modern/stations" className="demo-button modern">
        Переглянути демо зі станціями →
      </Link>
    </div>
  );
}