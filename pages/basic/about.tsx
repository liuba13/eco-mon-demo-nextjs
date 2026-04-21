import { GetStaticProps } from 'next';
import { getAllStations } from '../../lib/api';

interface Props {
  buildTime: string;
  stationsCount: number;
}

export default function AboutPage({ buildTime, stationsCount }: Props) {
  return (
    <div className="container">
      <h1>Про систему (SSG)</h1>
      <div className="info-box">
        <p>Ця сторінка згенерована під час збірки (SSG)</p>
        <p><strong>Час збірки:</strong> {buildTime}</p>
        <p><strong>Станцій у системі:</strong> {stationsCount}</p>
      </div>
      
      <div className="code-showcase">
        <h3>📝 Як це працює:</h3>
        <pre>{`export const getStaticProps: GetStaticProps = async () => {
  const stations = getAllStations();
  
  return {
    props: {
      buildTime: new Date().toISOString(),
      stationsCount: stations.length
    }
  };
};`}</pre>
        <p className="code-note">
          ✨ Виконується ОДИН РАЗ під час збірки (npm run build)
        </p>
      </div>
    </div>
  );
}

// Ця функція виконується під час збірки і передає дані у компонент як пропси
export const getStaticProps: GetStaticProps = async () => { 
  const stations = getAllStations();
  
  return {
    props: {
      buildTime: new Date().toISOString(),
      stationsCount: stations.length
    }
  };
};