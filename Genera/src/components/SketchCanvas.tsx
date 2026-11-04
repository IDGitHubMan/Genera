import { useEffect, useRef } from "react";
import ParticleEngine from "../../../engine/ParticleEngine";

interface CanvasProps {
  style?: React.CSSProperties;
}
export default function SketchCanvas({ style }: CanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let width = canvas.width;
    let height = canvas.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "rgb(0,0,0)";
    ctx.fillRect(0, 0, width, height);
    let p: ParticleEngine;
    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      if (p) {
        p.width = width;
        p.height = height;
      }
    };
    resize();
    p = new ParticleEngine(width, height);

    const animate = () => {
      p.update();
      p.render(ctx);
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    window.addEventListener("resize", resize);
    animate();
    return () => {
      window.removeEventListener("resize", resize);
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);
  return <canvas ref={canvasRef} style={style}></canvas>;
}
