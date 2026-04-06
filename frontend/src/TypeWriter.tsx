import { useState, useEffect } from 'react';

interface TypeWriterProps {
  text: string;
  speed?: number;
  startDelay?: number;
}

function TypeWriter({ text, speed = 60, startDelay = 400 }: TypeWriterProps) {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const delayTimer = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(delayTimer);
  }, [startDelay]);

  useEffect(() => {
    if (!started) return;
    setDisplayed('');
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed, started]);

  if (!started) {
    return <><span className="tw-cursor" /></>;
  }

  return (
    <>
      {displayed}
      {displayed.length < text.length && <span className="tw-cursor" />}
    </>
  );
}

export default TypeWriter;
