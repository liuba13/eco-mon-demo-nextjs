export default function RenderingMethodsPage() {
  return (
    <div className="container">
      <h1>Методи рендерингу в Next.js</h1>
      
      <div className="comparison-table">
        <table>
          <thead>
            <tr>
              <th>Характеристика</th>
              <th>SSR (getServerSideProps)</th>
              <th>SSG (getStaticProps)</th>
              <th>ISR (revalidate)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Коли виконується</strong></td>
              <td>При кожному запиті</td>
              <td>Під час збірки (build time)</td>
              <td>Під час збірки + періодично</td>
            </tr>
            <tr>
              <td><strong>Швидкість відповіді</strong></td>
              <td className="yellow">Залежить від API</td>
              <td className="green">Миттєво (з CDN)</td>
              <td className="green">Миттєво (з кешу)</td>
            </tr>
            <tr>
              <td><strong>Актуальність даних</strong></td>
              <td className="green">Завжди свіжі</td>
              <td className="yellow">Тільки під час збірки</td>
              <td className="green">Оновлюються періодично</td>
            </tr>
            <tr>
              <td><strong>Використання</strong></td>
              <td>Персоналізовані дані, Auth</td>
              <td>Блоги, документація</td>
              <td>Новини, е-комерс</td>
            </tr>
            <tr>
              <td><strong>Навантаження на сервер</strong></td>
              <td className="yellow">Високе</td>
              <td className="green">Мінімальне</td>
              <td className="green">Низьке</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="features-grid" style={{ marginTop: '2rem' }}>
        <div className="feature-card">
          <h3>SSR Example</h3>
          <code>/basic/stations</code>
          <p style={{ marginTop: '1rem', fontSize: '0.875rem' }}>
            Список станцій оновлюється при кожному запиті
          </p>
        </div>

        <div className="feature-card">
          <h3>SSG Example</h3>
          <code>/basic/about</code>
          <p style={{ marginTop: '1rem', fontSize: '0.875rem' }}>
            Сторінка Про нас генерується один раз
          </p>
        </div>

        <div className="feature-card">
          <h3>ISR Example</h3>
          <code>/basic/stats</code>
          <p style={{ marginTop: '1rem', fontSize: '0.875rem' }}>
            Статистика оновлюється кожні 60 секунд
          </p>
        </div>
      </div>
    </div>
  );
}