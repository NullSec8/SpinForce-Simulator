import IframeExperience from '../components/IframeExperience.jsx';
import QuizSection from '../components/QuizSection.jsx';
import styles from '../styles/ExperiencePage.module.css';
import { orbitalQuizQuestions } from '../data/orbitalQuiz.js';
import { resolvePublicPath } from '../utils/pathUtils.js';

const orbitalInsights = [
  {
    title: 'Ekuilibri gravitacional',
    description:
      'Forca gravitacionale është gjithmonë radiale, duke u balancuar me shpejtësinë tangjenciale të trupit për të mbajtur orbitën rrethore.',
    tags: ['gravitacion', 'tangjencë']
  },
  {
    title: 'Energjia e qëndrueshme',
    description:
      'Shuma e energjisë kinetike dhe potenciale mbetet konstante në mungesë të fërkimit, gjithçka kanalizohet në trajektore të qëndrueshme.',
    tags: ['energji', 'ruajtje']
  },
  {
    title: 'Forcat centripetale',
    description:
      'Një komponent i vazhdueshëm drejt qendrës ruan banakimin e orbitës – kjo forcë mund të vijë nga graviteti, kabllot ose fushat elektromagnetike.',
    tags: ['centripetal', 'forca neto']
  }
];

export default function FactsPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Udhëzuesi i forcave orbitale</h1>
        <p>
          Lëviz nëpër shpjegimet në gjuhën shqipe ndërsa një nebulë e animuar, fusha e yjeve dhe sferat informative
          reagojnë me lëvizjen tënde. Përmbajtja është e integruar nga faqja artizanale Three.js.
        </p>
        <div className={styles.metaRow}>
          <span>Pikat kryesore: Shader nebular · Grimca të fushës së rrjedhës · Karta të varura të dijes</span>
          <a href={resolvePublicPath('legacy/facts.html')} target="_blank" rel="noreferrer">
            Hap në ekran të plotë ↗
          </a>
        </div>
      </header>
      <IframeExperience
        src="legacy/facts.html"
        title="Fakte mbi forcat orbitale"
        fallbackText="Po thirren shtresat e nebulës..."
      />
      <section className={styles.insights}>
        <div className={styles.insightsIntro}>
          <h2>Parimet thelbësore që do të përforcosh</h2>
          <p>
            Shfleto këtë përmbledhje para ose pas udhëtimit interaktiv për të ankoruar nocionet kryesore. Kjo të ndihmon
            të lidhësh animacionet me formulat që i përdor në laborator.
          </p>
        </div>
        <div className={styles.insightGrid}>
          {orbitalInsights.map(({ title, description, tags }) => (
            <article key={title} className={styles.insightCard}>
              <header>
                <h3>{title}</h3>
              </header>
              <p>{description}</p>
              <ul className={styles.tagRow}>
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <QuizSection questions={orbitalQuizQuestions} questionCount={50} />
    </div>
  );
}
