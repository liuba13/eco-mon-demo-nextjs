import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Head>
        <title>Next.js проєкт | Екомоніторинг</title>
        <meta name="description" content="Демонстрація Pages Router та App Router" />
      </Head>
      
      <div className="container">
        <h1>🎓 Навчальний проєкт</h1>
        <p className="subtitle">
          Порівняння Pages Router (класичний) та App Router (сучасний)
        </p>

        <div className="comparison-grid">
          <div className="approach-card pages-router">
            <h2>📁 Pages Router</h2>
            <div className="badge">Базовий підхід</div>
            <p>Класична маршрутизація Next.js</p>
            
            <ul className="features-list">
              <li>✓ getServerSideProps</li>
              <li>✓ getStaticProps</li>
              <li>✓ API Routes в pages/api/</li>
              <li>✓ Простіше для початківців</li>
            </ul>

            <Link href="/basic/stations" className="demo-button">
              Переглянути демо →
            </Link>

            <div className="code-example">
              <pre>{`// pages/stations/[id].tsx
export const getServerSideProps = async (ctx) => {
  const { id } = ctx.params;
  return { props: { id } }
}`}</pre>
            </div>
          </div>

          <div className="approach-card app-router">
            <h2>🚀 App Router</h2>
            <div className="badge modern">Сучасний підхід</div>
            <p>React Server Components</p>
            
            <ul className="features-list">
              <li>✓ Async компоненти</li>
              <li>✓ Streaming і Suspense</li>
              <li>✓ Layouts і шаблони</li>
              <li>✓ Краща продуктивність</li>
            </ul>

            <Link href="/modern" className="demo-button modern">
              Переглянути демо →
            </Link>

            <div className="code-example">
              <pre>{`// app/stations/[id]/page.tsx
export default async function Page({ params }) {
  const data = await fetch(...);
  return <div>{data}</div>
}`}</pre>
            </div>
          </div>
        </div>

        <div className="info-section">
          <h2>📊 Порівняльна таблиця</h2>
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Характеристика</th>
                <th>Pages Router</th>
                <th>App Router</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Складність навчання</td>
                <td className="green">✓ Простіше</td>
                <td className="yellow">⚠ Складніше</td>
              </tr>
              <tr>
                <td>Актуальність 2026</td>
                <td className="yellow">⚠ Legacy</td>
                <td className="green">✓ Сучасно</td>
              </tr>
              <tr>
                <td>Продуктивність</td>
                <td className="yellow">⚠ Добра</td>
                <td className="green">✓ Відмінна</td>
              </tr>
              <tr>
                <td>Документація</td>
                <td className="green">✓ Повна</td>
                <td className="green">✓ Активна</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}