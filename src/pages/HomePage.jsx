import { Link } from 'react-router-dom';
import styles from '../styles/HomePage.module.css';

const highlights = [
  {
    title: 'Laboratori i Simulimit 3D',
    description:
      'Kontrollo të gjithë përvojën newtoniane me llogaritje orbitale, vektorë të animuar dhe lëvizje kinematike kamerash.',
    to: '/simulation',
    accent: 'ω · r'
  },
  {
    title: 'Shpjegimi i Forcave',
    description:
      'Lëviz ndër kartat informuese ndërsa nebulat dhe grimcat reagojnë ndaj lëvizjes tënde. Kupto forcën centripetale, centrifugale dhe shpejtësinë tangjente.',
    to: '/facts',
    accent: 'F = m · ω² · r'
  },
  {
    title: 'Zona Eksperimentale',
    description:
      'Provo koncepte të reja UI, gradientë që reagojnë ndaj audios dhe misionet e ardhshme nga backlog-u i Laboratorit Orbital.',
    to: '/lab',
    accent: 'Δ imagjinatë'
  }
];

export default function HomePage() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div>
          <h1>
            Çoje fizikën orbitale
            <span>në një univers interaktiv profesional.</span>
          </h1>
          <p>
            Ky përditësim me React ofron navigim të shpejtë, një faqe pritjeje të rafinuar dhe një platformë
            për eksperimente të reja. Hyni në simulimin immersiv, rishikoni faktet e animuara ose eksploroni çfarë po vjen.
          </p>
          <div className={styles.ctaRow}>
            <Link className={styles.primaryCta} to="/simulation">
              Nis simulimin
            </Link>
            <Link className={styles.secondaryCta} to="/facts">
              Zbulo faktet
            </Link>
          </div>
        </div>
        <aside className={styles.heroStats}>
          <div>
            <span className={styles.statLabel}>Asetet e migruara</span>
            <strong>100%</strong>
          </div>
          <div>
            <span className={styles.statLabel}>Rrugë të fuqizuara nga React</span>
            <strong>4</strong>
          </div>
          <div>
            <span className={styles.statLabel}>Skena aktive Three.js</span>
            <strong>3</strong>
          </div>
        </aside>
      </section>

      <section className={styles.grid}>
        {highlights.map((item) => (
          <Link key={item.to} to={item.to} className={styles.card}>
            <div className={styles.cardAccent}>{item.accent}</div>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <span className={styles.cardLink}>Hyr në modul →</span>
          </Link>
        ))}
      </section>

      <section className={styles.updateBlock}>
        <h3>Çfarë është e re në këtë valë React?</h3>
        <ul>
          <li>Navigim i unifikuar me ruter në anën e klientit dhe një krye kozmik të qëndrueshëm.</li>
          <li>
            Faqet origjinale Three.js janë të integruara përmes iframe-ve pa ndërprerje ndërsa përgatisim portimin natyral React.
          </li>
          <li>Zonë e re eksperimentale me road map, parashikime komponentësh dhe kartele thirrëse për veprim.</li>
          <li>Mjete ndërtimi më të pastra me Vite për reagim të menjëhershëm dhe rifreskim në kohë reale.</li>
        </ul>
      </section>
    </div>
  );
}
