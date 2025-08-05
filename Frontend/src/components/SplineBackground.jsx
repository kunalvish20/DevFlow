import { useEffect, useRef } from 'react';
import { Application } from '@splinetool/runtime';

const SplineBackground = ({ rotateY = 0 }) => {
  const canvasRef = useRef();

  useEffect(() => {
    const app = new Application(canvasRef.current);
    app.load('https://prod.spline.design/sMFVGMnZ4wGOAA0n/scene.splinecode');
  }, []);

  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none transition-transform duration-300"
      style={{
        transform: `rotateY(${rotateY}deg)`,
        willChange: 'transform',
      }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
      />
    </div>
  );
};

export default SplineBackground;
