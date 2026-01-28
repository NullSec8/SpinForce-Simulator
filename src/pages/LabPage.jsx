import styles from '../styles/LabPage.module.css';
import { resolvePublicPath } from '../utils/pathUtils';

const experiments = [
  {
    title: 'Migrimi në React Three Fiber',
    status: 'Në kërkim',
    description:
      'Përcill simulimin centripetal në një skenë deklarative React Three Fiber me asete gati për Suspense dhe post-procesim modern.',
    tags: ['react-three-fiber', 'suspense', 'refaktorim']
  },
  {
    title: 'HUD që reagon ndaj audios',
    status: 'Prototip',
    description:
      'Drejto uniformat e shader-it nga të dhënat FFT të Web Audio për ta bërë panelin orbital të pulsojë me kolonën zanore.',
    tags: ['audio', 'shader', 'hud']
  },
  {
    title: 'Kronologjia e misionit',
    status: 'Planifikuar',
    description:
      'Shto një komponent kronologjik për të rrëfyer momentet kryesore të dinamikës orbitale duke ndërthurur tranzicionet React me mbivendosje kanvasi.',
    tags: ['ui', 'timeline']
  }
];

const resources = [
  {
    label: 'Eksperienca rrotulluese futuriste',
    href: '/legacy/index.html',
    description: 'Terreni origjinal me lazer dhe scroll të pafund, i ruajtur në versionin klasik.'
  },
  {
    label: 'Modeli + teksturat',
    href: '/legacy/model.glb',
    description: 'Shkarko asetet GLB të përdorura nga skena e anijes së Njutonit.'
  },
  {
    label: 'Profili në GitHub',
    href: 'https://github.com/nullsec8',
    description: 'Ndiq eksperimentet e reja, kodin burimor dhe publikimet open-source.'
  }
];

export default function LabPage() {
  return (
    <div className={styles.container}>
      <section className={styles.intro}>
        <h1>Laboratori Orbital · Zona eksperimentale</h1>
        <p>
          Këtu përgatisim përditësimet e radhës: migrimin në React Three Fiber, ndërtimin e shtresave që reagojnë ndaj audios
          dhe prototipimin e ndërfaqeve kronologjike të misionit. Ndiq progresin, shkarko asetet dhe ndaj idetë e tua.
        </p>
      </section>

      <section className={styles.experiments}>
        {experiments.map((experiment) => (
          <article key={experiment.title} className={styles.experimentCard}>
            <header>
              <h2>{experiment.title}</h2>
              <span className={styles.status}>{experiment.status}</span>
            </header>
            <p>{experiment.description}</p>
            <ul>
              {experiment.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className={styles.resources}>
        <h3>Burime të shpejta</h3>
        <div className={styles.resourceGrid}>
          {resources.map((resource) => {
            const isExternal = resource.href.startsWith('http');
            const href = isExternal ? resource.href : resolvePublicPath(resource.href);

            return (
              <a
                key={resource.label}
                href={href}
                target={isExternal ? '_blank' : '_self'}
                rel={isExternal ? 'noreferrer' : undefined}
                className={styles.resourceCard}
              >
                <span>{resource.label}</span>
                <p>{resource.description}</p>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
