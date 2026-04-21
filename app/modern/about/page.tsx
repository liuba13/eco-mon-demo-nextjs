import { getAllStations } from '../../../lib/api';

export const metadata = {
  title: 'Про систему (SSG) | Екомоніторинг',
};

// 👇 Це робить сторінку статичною (SSG)
export const dynamic = 'force-static';

export default async function AboutPage() {
  const stations = getAllStations();
  const buildTime = new Date().toISOString();

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h1>Про систему (SSG)</h1>
          <p className="method-badge modern">Метод: Static Generation</p>
        </div>
      </div>

      <div className="info-box modern">
        <h3>📄 Що таке SSG в App Router?</h3>
        <p>
          Додайте <code>export const dynamic = force-static</code> і сторінка
          згенерується ОДИН РАЗ під час збірки (npm run build).
        </p>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <h3>⏱️ Час збірки</h3>
          <p>{new Date(buildTime).toLocaleString('uk-UA')}</p>
        </div>
        <div className="feature-card">
          <h3>📊 Станцій у системі</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stations.length}</p>
        </div>
        <div className="feature-card">
          <h3>⚡ Швидкість</h3>
          <p>Миттєво з CDN</p>
        </div>
      </div>

      <div className="code-showcase">
        <h3>📝 Код SSG:</h3>
        <pre>{`// app/modern/about/page.tsx

export const dynamic = 'force-static'; // 👈 SSG!

export default async function Page() {
  const data = getAllStations();
  return <div>{data.length} станцій</div>;
}`}</pre>
        <p className="code-note">
          ✨ Генерується під час <code>npm run build</code>
        </p>
      </div>
    </div>
  );
}