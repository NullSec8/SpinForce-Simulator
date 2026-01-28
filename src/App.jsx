import { NavLink, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import SimulationPage from './pages/SimulationPage.jsx';
import FactsPage from './pages/FactsPage.jsx';
import LabPage from './pages/LabPage.jsx';
import OriginsPage from './pages/OriginsPage.jsx';
import styles from './styles/App.module.css';
import { resolvePublicPath } from './utils/pathUtils.js';

const navItems = [
  { to: '/', label: 'Kreu', exact: true },
  { to: '/simulation', label: 'Simulimi' },
  { to: '/facts', label: 'Faktet' },
  { to: '/origins', label: 'Trashëgimia' },
  { to: '/lab', label: 'Laboratori' }
];

export default function App() {
  return (
    <div className={styles.appShell}>
      <header className={styles.header}>
        <div className={styles.branding}>
          <span className={styles.badge}>Laboratori Orbital</span>
          <p>Forca interaktive, mësim kinematik dhe eksperimente kozmike në një suitë të unifikuar.</p>
        </div>
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
              }
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </header>

      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/simulation" element={<SimulationPage />} />
          <Route path="/facts" element={<FactsPage />} />
          <Route path="/origins" element={<OriginsPage />} />
          <Route path="/lab" element={<LabPage />} />
        </Routes>
      </main>

      <footer className={styles.footer}>
        <div>
          <strong>Ke nevojë për versionet e mëparshme?</strong>
          <span>
            <a href={resolvePublicPath('legacy/index.html')} target="_blank" rel="noreferrer">
              Eksperienca rrotulluese futuriste
            </a>
            {' '}
            ·
            {' '}
            <a href={resolvePublicPath('legacy/simulation.html')} target="_blank" rel="noreferrer">
              Simulimi klasik
            </a>
            {' '}
            ·
            {' '}
            <a href={resolvePublicPath('legacy/facts.html')} target="_blank" rel="noreferrer">
              Faktet klasike
            </a>
          </span>
        </div>
        <span className={styles.footerNote}>© {new Date().getFullYear()} NullSec8 · Ndërtuar me React, Three.js dhe shumë pasion.</span>
      </footer>
    </div>
  );
}
