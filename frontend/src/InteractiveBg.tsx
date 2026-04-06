import { useRef, useEffect, useCallback } from 'react';

const PARALLAX_DEPTHS = [0.03, 0.05, 0.02, 0.04, 0.035, 0.025];

function InteractiveBg() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrappersRef = useRef<(HTMLDivElement | null)[]>([]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;

    wrappersRef.current.forEach((el, i) => {
      if (!el) return;
      const depth = PARALLAX_DEPTHS[i] || 0.03;
      el.style.transform = `translate(${dx * depth}px, ${dy * depth}px)`;
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    wrappersRef.current.forEach((el) => {
      if (!el) return;
      el.style.transform = 'translate(0, 0)';
    });
  }, []);

  const handleClick = useCallback((e: MouseEvent) => {
    const container = containerRef.current;
    if (!container) return;

    const target = e.target as HTMLElement;
    if (target.closest('.auth-card')) return;

    const x = e.clientX;
    const y = e.clientY;

    const ripple = document.createElement('div');
    ripple.className = 'click-ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    container.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());

    for (let i = 0; i < 8; i++) {
      const spark = document.createElement('div');
      spark.className = 'click-spark';
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.setProperty('--angle', `${(360 / 8) * i}deg`);
      container.appendChild(spark);
      spark.addEventListener('animationend', () => spark.remove());
    }
  }, []);

  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('click', handleClick);
    };
  }, [handleMouseMove, handleMouseLeave, handleClick]);

  const setWrapperRef = (i: number) => (el: HTMLDivElement | null) => {
    wrappersRef.current[i] = el;
  };

  return (
    <div ref={containerRef} className="interactive-bg">
      {/* Aurora ribbons */}
      <div className="aurora aurora--1" />
      <div className="aurora aurora--2" />
      <div className="aurora aurora--3" />

      {/* Parallax wrappers → JS moves these, CSS animates inner shapes */}
      <div className="parallax-shapes">
        <div ref={setWrapperRef(0)} className="parallax-wrap">
          <div className="parallax-shape parallax-shape--hexagon" />
        </div>
        <div ref={setWrapperRef(1)} className="parallax-wrap">
          <div className="parallax-shape parallax-shape--ring" />
        </div>
        <div ref={setWrapperRef(2)} className="parallax-wrap">
          <div className="parallax-shape parallax-shape--square" />
        </div>
        <div ref={setWrapperRef(3)} className="parallax-wrap">
          <div className="parallax-shape parallax-shape--triangle" />
        </div>
        <div ref={setWrapperRef(4)} className="parallax-wrap">
          <div className="parallax-shape parallax-shape--diamond" />
        </div>
        <div ref={setWrapperRef(5)} className="parallax-wrap">
          <div className="parallax-shape parallax-shape--circle-sm" />
        </div>
      </div>

      {/* Rising particles */}
      <span className="particle particle--glow" />
      <span className="particle" />
      <span className="particle particle--glow" />
      <span className="particle" />
      <span className="particle" />
      <span className="particle particle--glow" />
      <span className="particle" />
      <span className="particle" />
      <span className="particle particle--glow" />
      <span className="particle" />
      {/* Twinkling particles */}
      <span className="particle particle--static" />
      <span className="particle particle--static particle--glow" />
      <span className="particle particle--static" />
      <span className="particle particle--static particle--glow" />
      <span className="particle particle--static" />
    </div>
  );
}

export default InteractiveBg;
