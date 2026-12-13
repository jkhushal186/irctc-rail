import chenabVandeBharatImg from '../assets/images/chenab_vande_bharat_1796993719752.jpg';

export function ChenabBackground() {
  return (
    <div className="railway-bg-video" aria-hidden="true">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={chenabVandeBharatImg}
      >
        <source src="/chenab-vande-bharat.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
