import React, { useEffect, useState } from 'react';
import { Globe2, Languages } from 'lucide-react';
import { TrainEmblemSvg } from './BrandMark';

type SiteLanguage = 'en' | 'hi';

export const IntroSplash: React.FC = () => {
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [chosen, setChosen] = useState<SiteLanguage | null>(null);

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
          <div className="language-choice-icon"><Globe2 /></div>
          <span className="language-eyebrow">WELCOME TO INDIAN RAILWAYS</span>
          <h2 id="language-choice-title">Choose your language</h2>
          <p>अपनी भाषा चुनें</p>
          <div className="language-choice-actions">
            <button className="language-option" type="button" onClick={() => chooseLanguage('en')}>
              <span className="language-option-symbol">A</span>
              <span><strong>English</strong><small>Continue in English</small></span>
              <span className="language-option-arrow">→</span>
            </button>
            <button className="language-option" type="button" onClick={() => chooseLanguage('hi')}>
              <span className="language-option-symbol hindi-symbol">अ</span>
              <span><strong>हिन्दी</strong><small>हिन्दी में आगे बढ़ें</small></span>
              <span className="language-option-arrow">→</span>
            </button>
          </div>
          <div className="language-choice-footer"><Languages size={14} /> Select your preferred language to continue</div>
        </section>
      )}
      <div className="intro-rule" />
    </div>
  );
};
