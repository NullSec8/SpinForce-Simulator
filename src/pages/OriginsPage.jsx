import styles from '../styles/OriginsPage.module.css';
import { resolvePublicPath } from '../utils/pathUtils.js';

const timeline = [
  {
    year: '2022',
    title: 'Versioni i parë Three.js',
    description:
      'Një eksperiment i pastër me Three.js dhe GLSL që simulonte forcat centripetale/centrifugale me një skenë të vetme dhe kontroll minimal UI-je.'
  },
  {
    year: '2023',
    title: 'Testime në klasë dhe feedback nga përdoruesit',
    description:
      'Edukatoret e përdorën në laboratorë fizikë, por kërkuan më shumë udhëzime gjuhësore, qasje mobile dhe rrugë të qarta për eksperimentet.'
  },
  {
    year: '2024',
    title: 'Kufizimet teknike të monolitit',
    description:
      'E vështirë të mirëmbaje tekstet dhe rrugët relativë; mungesë e strukturës SPA, përkthimit dhe testimit të aksesueshmërisë.'
  },
  {
    year: '2026+',
    title: 'Rinovimi me React + Vite',
    description:
      'Ky projekt re-platformon eksperiencën me komponentë të ripërdorshëm, routing modern, menaxhim të bazave të rrugëve dhe lokalizim të plotë në shqip.'
  }
];

const upgradeHighlights = [
  {
    heading: 'Arkitekturë modulare',
    points: [
      'Komponentë React për secilën faqe dhe seksion për të ndarë logjikën nga prezantimi',
      'Rirreshtim i skenave Three.js në iframe me kontroll të ngarkimit'
    ]
  },
  {
    heading: 'Lokalizim profesional',
    points: [
      'Tekstet janë risemantuar në shqip me ton akademik',
      'Shënime dhe kuize për të strukturuar mësimin'
    ]
  },
  {
    heading: 'Distribuim i sigurt',
    points: [
      'resolvePublicPath siguron që legacy të ngarkohet edhe nën nën-drejtoritë',
      'CI/CD gati për hoste statike moderne'
    ]
  }
];

const decisionFactors = [
  {
    label: 'Mirëmbajtje',
    detail: 'Migrimi në React mundëson cikle më të shkurtra përditësimi dhe testim komponentësh.'
  },
  {
    label: 'Pedagogji',
    detail: 'Faqet e reja u japin studentëve kontekst, quiz-e dhe lidhje për eksperimente të ardhshme.'
  },
  {
    label: 'Përfshirje',
    detail: 'Mbulimi i plotë në shqip e bën projektin të qasshëm për komunitetet lokale.'
  }
];

export default function OriginsPage() {
  return (
    <div className={styles.container}>
      <header className={styles.hero}>
        <span className={styles.heroBadge}>Trashëgimia</span>
        <h1>Kthim te origjina: nga prototipi Three.js tek suita e sotme orbitale</h1>
        <p>
          Projekti fillestar{' '}
          <a href="https://github.com/NullSec8/3D-Centripetal-Centrifugal-Force-Simulation" target="_blank" rel="noreferrer">
            3D Centripetal/Centrifugal Force Simulation
          </a>
          {' '}qëndroi si bazë për vizualizimin fizik. Këtu shpjegoj pse e riprodhova eksperiencën me React, çfarë fituam dhe si
          trashëgimia vazhdon të jetë e aksesueshme.
        </p>
        <div className={styles.heroActions}>
          <a
            className={styles.primaryAction}
            href="https://github.com/NullSec8/3D-Centripetal-Centrifugal-Force-Simulation"
            target="_blank"
            rel="noreferrer"
          >
            Shiko depo-n origjinale ↗
          </a>
          <a className={styles.secondaryAction} href={resolvePublicPath('legacy/index.html')} target="_blank" rel="noreferrer">
            Hap eksperiencën klasike
          </a>
        </div>
      </header>

      <section className={`${styles.panel} ${styles.timelinePanel}`}>
        <h2>Evolucioni në katër faza</h2>
        <div className={styles.timelineGrid}>
          {timeline.map((item, index) => (
            <article key={item.year} className={styles.timelineCard} style={{ animationDelay: `${index * 120}ms` }}>
              <span className={styles.timelineYear}>{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.panel} ${styles.highlightsPanel}`}>
        <h2>Çfarë sjell platforma e re</h2>
        <div className={styles.highlightGrid}>
          {upgradeHighlights.map((highlight, index) => (
            <article key={highlight.heading} className={styles.highlightCard} style={{ animationDelay: `${index * 140}ms` }}>
              <h3>{highlight.heading}</h3>
              <ul>
                {highlight.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.panel} ${styles.decisionPanel}`}>
        <h2>Pse ia vlente të rifillonim</h2>
        <div className={styles.decisionGrid}>
          {decisionFactors.map((factor, index) => (
            <article key={factor.label} className={styles.decisionCard} style={{ animationDelay: `${index * 160}ms` }}>
              <h3>{factor.label}</h3>
              <p>{factor.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.panel} ${styles.ctaPanel}`}>
        <div className={styles.ctaContent}>
          <h2>Trashëgo, ndërto, përsërit</h2>
          <p>
            Kjo suitë e re ruan kodin klasike dhe e shtrin me mjete për laboratorë, leksione dhe mësim autodidakt. Nëse dëshiron
            të kontribuosh, hidhni një sy te &ldquo;Issues&rdquo; në GitHub apo propozo ide për eksperimente të reja.
          </p>
          <div className={styles.ctaActions}>
            <a
              className={styles.primaryAction}
              href="https://github.com/NullSec8/3D-Centripetal-Centrifugal-Force-Simulation/issues"
              target="_blank"
              rel="noreferrer"
            >
              Sugjero një ide
            </a>
            <a className={styles.secondaryAction} href={resolvePublicPath('legacy/simulation.html')} target="_blank" rel="noreferrer">
              Krahaso simulimin klasik
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
