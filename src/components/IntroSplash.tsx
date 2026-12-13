import React, { useEffect, useState } from 'react';
import { TrainEmblemSvg } from './BrandMark';

type SiteLanguage = 'en' | 'hi';

export const IntroSplash: React.FC = () => {
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [chosen, setChosen] = useState<SiteLanguage | null>(() => {
    try {
      const saved = localStorage.getItem('irctc_site_language');
      return saved === 'en' || saved === 'hi' ? saved : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (chosen) {
      document.documentElement.lang = chosen;
      const timer = window.setTimeout(() => {
        setFading(true);
        window.setTimeout(() => setRemoved(true), 450);
      }, 500);
      return () => window.clearTimeout(timer);
    }
    setFading(false);
    return undefined;
  }, [chosen]);

  const chooseLanguage = (language: SiteLanguage) => {
    try {
      localStorage.setItem('irctc_site_language', language);
    } catch {
      // Continue even when browser storage is unavailable.
    }
    setChosen(language);
  };

  if (removed) return null;

  return (
    <div
      id="irctc-intro"
      className={fading ? 'done' : ''}
      aria-label="Indian Railway Catering and Tourism Corporation"
    >
      <div className="intro-mark">
        <span className="i">I</span>
        <span className="r rail-emblem" aria-label="Train">
          <TrainEmblemSvg />
        </span>
        <span className="ctc">CTC</span>
      </div>
      <div className="full-name">INDIAN RAILWAY CATERING AND TOURISM CORPORATION</div>
      {!chosen && (
        <section className="language-choice" aria-labelledby="language-choice-title">
          <h2 id="language-choice-title">Choose your language</h2>
          <p>अपनी भाषा चुनें</p>
          <div className="language-choice-actions">
            <button type="button" onClick={() => chooseLanguage('en')}>
              English
            </button>
            <button type="button" onClick={() => chooseLanguage('hi')}>
              हिन्दी
            </button>
          </div>
          <small>You can change your preference later.</small>
          <small>आप अपनी पसंद बाद में बदल सकते हैं।</small>
        </section>
      )}
      <div className="intro-rule" />
    </div>
  );
};
