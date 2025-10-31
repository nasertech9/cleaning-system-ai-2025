import { useState, useEffect, useRef } from 'react';

export const useCountUp = (end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  // Fix: Changed the ref type from HTMLSpanElement to HTMLDivElement to match the element it's attached to in HomePage.tsx.
  const ref = useRef<HTMLDivElement | null>(null);
  const observer = useRef<IntersectionObserver | null>(null);
  const frameRate = 1000 / 60;
  const totalFrames = Math.round(duration / frameRate);

  useEffect(() => {
    const currentRef = ref.current;
    if (!currentRef) return;

    const startAnimation = () => {
      let frame = 0;
      const counter = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        setCount(Math.round(end * progress));
        if (frame === totalFrames) {
          clearInterval(counter);
          setCount(end); // Ensure it ends on the exact number
        }
      }, frameRate);
    };

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        startAnimation();
        observer.current?.disconnect();
      }
    }, { threshold: 0.7 });

    observer.current.observe(currentRef);

    return () => {
      observer.current?.disconnect();
    };
  }, [end, duration, frameRate, totalFrames]);

  return { count, ref };
};
