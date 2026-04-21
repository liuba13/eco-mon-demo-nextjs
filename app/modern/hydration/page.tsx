import HydrationDemo from './HydrationDemo';

export const metadata = {
  title: 'Гідратація | Екомоніторинг',
};

// ✅ В App Router це просто async function, БЕЗ getServerSideProps!
export default function HydrationPage() {
  const serverTime = new Date().toISOString();

  return (
    <div className="container">
      <div className="page-header">
        <h1>Демонстрація гідратації (App Router)</h1>
        <p className="method-badge modern">Server Component + Client Component</p>
      </div>

      <div className="info-box modern">
        <h3>🌊 Що таке гідратація?</h3>
        <p>
          Server Component рендерить HTML на сервері. Client Component оживляє
          цей HTML в браузері, додаючи інтерактивність (onClick, useState).
        </p>
      </div>

      <div className="feature-card">
        <h3>🖥️ Server Component</h3>
        <p>Час на сервері: <strong>{new Date(serverTime).toLocaleString('uk-UA')}</strong></p>
        <small style={{ color: '#6b7280' }}>Це згенеровано на сервері ↑</small>
      </div>

      <HydrationDemo />

    </div>
  );
}

