import IframeExperience from '../components/IframeExperience.jsx';
import styles from '../styles/ExperiencePage.module.css';
import { resolvePublicPath } from '../utils/pathUtils.js';

export default function SimulationPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Simulimi Orbital</h1>
        <p>
          Shijo shfaqjen e plotë të Njutonit me kontroll muzike dhe mbivendosje të panelit HUD nga eksperimenti origjinal.
          Versioni klasik ekzekutohet brenda një iframe ndërsa ndërtojmë variantin React + Three Fiber.
        </p>
        <div className={styles.metaRow}>
          <span>Veçori: Vektorë në kohë reale · Kamera e Njutonit · Aktivizim i kolonës zanore</span>
          <a href={resolvePublicPath('legacy/simulation.html')} target="_blank" rel="noreferrer">
            Hap në skedë të re ↗
          </a>
        </div>
      </header>
      <IframeExperience
        src="legacy/simulation.html"
        title="Simulimi i forcës centripetale"
        fallbackText="Po ndizet karuseli i Njutonit..."
      />
    </div>
  );
}
