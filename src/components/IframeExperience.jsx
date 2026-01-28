import { useEffect, useMemo, useState } from 'react';
import styles from '../styles/IframeExperience.module.css';
import { resolvePublicPath } from '../utils/pathUtils.js';

export default function IframeExperience({ src, title, fallbackText }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const resolvedSrc = useMemo(() => resolvePublicPath(src), [src]);

  useEffect(() => {
    setIsLoaded(false);
    const timeout = setTimeout(() => {
      setIsLoaded(true);
    }, 1500);

    return () => clearTimeout(timeout);
  }, [resolvedSrc]);

  return (
    <div className={styles.wrapper}>
      {!isLoaded && (
        <div className={styles.loadingState}>
          <div className={styles.spinner} />
          <span>{fallbackText ?? 'Po përgatitet përvoja immersive...'}</span>
        </div>
      )}
      <iframe
        key={resolvedSrc}
        src={resolvedSrc}
        title={title}
        onLoad={() => setIsLoaded(true)}
        className={`${styles.iframe} ${isLoaded ? styles.visible : ''}`}
        allow="autoplay; fullscreen"
      />
    </div>
  );
}
