import { useEffect, useRef } from 'react';
import type { Order } from '../../hooks/useOrderStream';

const HEIGHT = 92;
const STEP = 3; // px between samples
const SPEED = 54; // px per second

/** Shape of one beat, as fractions of its peak height. */
const beat = [0.06, 0.14, -0.1, -0.28, 0.35, 1, 0.45, -0.42, -0.2, 0.08, 0.16, 0.07];

const noise = (i: number) => Math.sin(i * 1.7) * 0.9 + Math.sin(i * 0.53) * 1.4;

/** The page's signature: each simulated order lands as a heartbeat on the trace. */
export function PulseStrip({ playing, latest }: { playing: boolean; latest: Order }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const samples = useRef<number[]>([]);
  const queued = useRef<number[]>([]);
  const counter = useRef(0);
  const seenOrder = useRef(latest.id);

  useEffect(() => {
    if (latest.id === seenOrder.current) return;
    seenOrder.current = latest.id;
    const peak = 16 + Math.min(latest.total, 90) * 0.26;
    queued.current.push(...beat.map((v) => v * peak));
  }, [latest]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    let width = 0;
    let frame = 0;
    let last = performance.now();
    let carry = 0;

    const nextSample = () => queued.current.shift() ?? noise(counter.current++);

    const draw = () => {
      const data = samples.current;
      context.clearRect(0, 0, width, HEIGHT);
      context.beginPath();
      const offset = width - (data.length - 1) * STEP - carry;
      data.forEach((value, i) => {
        const x = offset + i * STEP;
        const y = HEIGHT * 0.66 - value;
        if (i === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      });
      context.strokeStyle = '#ffc233';
      context.lineWidth = 2;
      context.lineJoin = 'round';
      context.stroke();
    };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      canvas.width = width * ratio;
      canvas.height = HEIGHT * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const needed = Math.ceil(width / STEP) + 2;
      const data = samples.current;
      if (data.length < needed) {
        // Pre-fill with a few past beats so the first frame already looks alive.
        const history = Array.from({ length: needed - data.length }, (_, i) => {
          const position = i % 64;
          return position < beat.length ? beat[position]! * (22 + (i % 3) * 8) : noise(i);
        });
        data.unshift(...history);
      }
      data.splice(0, data.length - needed);
      draw();
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      // 30fps is smooth enough for a slow trace and halves the drawing work.
      if (now - last < 32) return;
      carry += (Math.min(now - last, 100) / 1000) * SPEED;
      last = now;
      while (carry >= STEP) {
        samples.current.push(nextSample());
        samples.current.shift();
        carry -= STEP;
      }
      draw();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    if (playing) frame = requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [playing]);

  return <canvas ref={canvasRef} aria-hidden="true" className="block w-full" style={{ height: HEIGHT }} />;
}
