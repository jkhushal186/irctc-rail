import React, { useEffect, useState } from 'react';
import { TrainEmblemSvg } from './BrandMark';

export const IntroSplash: React.FC = () => {
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 2400);
    const removeTimer = window.setTimeout(() => {
      setRemoved(true);
    }, 3150);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  const skipIntro = () => {
    setFading(true);
    window.setTimeout(() => setRemoved(true), 400);
  };

  return (
    <div
      id="irctc-intro"
      className={fading ? 'done' : ''}
      aria-label="Indian Railway Catering and Tourism Corporation"
      onClick={skipIntro}
      title="Click to continue"
    >
      <div className="intro-mark">
        <span className="i">I</span>
        <span className="r rail-emblem" aria-label="Train">
          <TrainEmblemSvg />
        </span>
        <span className="ctc">CTC</span>
      </div>
      <div className="full-name">INDIAN RAILWAY CATERING AND TOURISM CORPORATION</div>
      <div className="intro-rule" />
    </div>
  );
};
