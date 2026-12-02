"use client";

import { useEffect, useRef } from "react";

// Barcode bars on the ticket stub: [x, width], all 22 units tall.
const barcodeBars: [number, number][] = [
  [0, 3], [6, 2], [11, 4], [19, 2], [24, 3], [31, 2], [36, 4], [44, 2],
  [50, 3], [57, 2], [63, 4], [71, 2], [77, 3], [84, 2], [90, 4],
];

type Offset = [x: number, y: number, rot: number];

function letters(word: string) {
  return word.split("").map((c, i) => (
    <span key={i} className={i === 0 ? "ch accent" : "ch"}>
      {c}
    </span>
  ));
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chars = Array.from(hero.querySelectorAll<HTMLElement>(".ch"));
    const shapes = Array.from(hero.querySelectorAll<HTMLElement>(".shape"));
    const controller = new AbortController();
    const { signal } = controller;
    let mx = -9999;
    let my = -9999;
    let raf = 0;

    // Push an element away from the pointer, within `radius` pixels.
    function push(el: HTMLElement, strength: number, radius: number, k = 1): Offset {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = cx - mx;
      const dy = cy - my;
      const d = Math.hypot(dx, dy) || 1;
      if (d < radius) {
        const f = (1 - d / radius) * strength * k;
        return [(dx / d) * f, (dy / d) * f, (dx / d) * f * 0.12];
      }
      return [0, 0, 0];
    }

    function frame() {
      chars.forEach((el) => {
        if (el.classList.contains("dragging")) return;
        const [x, y, rot] = push(el, 70, 200);
        el.style.transform = `translate(${x}px,${y}px) rotate(${rot}deg)`;
      });
      shapes.forEach((el) => {
        const k = parseFloat(el.dataset.k ?? "1");
        const [x, y] = push(el, 60, 340, k);
        el.style.transform = `translate(${x}px,${y}px)`;
      });
    }

    hero.addEventListener(
      "pointermove",
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(frame);
      },
      { signal },
    );
    hero.addEventListener(
      "pointerleave",
      () => {
        mx = -9999;
        my = -9999;
        frame();
      },
      { signal },
    );

    // Grab a letter and fling it; CSS springs it back on release.
    chars.forEach((el) => {
      let ox = 0;
      let oy = 0;
      const release = () => {
        el.classList.remove("dragging");
        el.style.transform = "";
      };
      el.addEventListener(
        "pointerdown",
        (e) => {
          el.setPointerCapture(e.pointerId);
          el.classList.add("dragging");
          ox = e.clientX;
          oy = e.clientY;
        },
        { signal },
      );
      el.addEventListener(
        "pointermove",
        (e) => {
          if (!el.classList.contains("dragging")) return;
          const bx = e.clientX - ox;
          const by = e.clientY - oy;
          el.style.transform = `translate(${bx}px,${by}px) rotate(${bx * 0.06}deg) scale(1.08)`;
        },
        { signal },
      );
      el.addEventListener("pointerup", release, { signal });
      el.addEventListener("pointercancel", release, { signal });
    });

    return () => {
      controller.abort();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header className="hero" ref={heroRef}>
      <div className="card g-hello" id="stage">
        <span className="eyebrow">{"Hello, I'm"}</span>
        <h1 className="name" aria-label="Anna Arteeva">
          <span className="row" aria-hidden="true">{letters("Anna")}</span>
          <span className="row" aria-hidden="true">{letters("Arteeva")}</span>
        </h1>
        {/* MOTTO: edit freely */}
        <p className="motto">
          Push pixels. <b>Then push back.</b>
        </p>
      </div>

      <div className="card g-pass">
        <div className="pass-main">
          <div>
            <span className="eyebrow">Anna Arteeva</span>
            <h2 style={{ marginTop: 10 }}>Designer</h2>
          </div>
          <a className="link" href="https://annaarteeva.com">
            annaarteeva.com
          </a>
        </div>
        <div className="stub" aria-hidden="true">
          <img
            className="stub-art"
            src="/assets/designer-pass-mountain.webp"
            width={896}
            height={1200}
            alt=""
          />
          <svg className="barcode" viewBox="0 0 94 22" preserveAspectRatio="xMidYMid meet">
            <g fill="#16282b">
              {barcodeBars.map(([x, width]) => (
                <rect key={x} x={x} y={0} width={width} height={22} />
              ))}
            </g>
          </svg>
        </div>
      </div>

      <div className="g-scene">
        <div className="shape orb o1" data-k="1.2" aria-hidden="true" />
        <div className="shape orb o2" data-k="-1.6" aria-hidden="true" />
        <div className="shape orb o3" data-k="1.8" aria-hidden="true" />
        <div className="shape orb o4" data-k="-1" aria-hidden="true" />

        <img
          className="world"
          src="/assets/anna-desk-mountain-cabin.webp"
          width={1448}
          height={1086}
          alt="A miniature wooden cabin beneath snowy mountain peaks, beside a winding stream. A sign reads Anna’s Desk."
        />
      </div>

      <div className="card teal g-hint">
        <div className="ic" aria-hidden="true">
          <svg>
            <use href="#i-hand" />
          </svg>
        </div>
        <p className="big">Shove the letters around.</p>
      </div>

      <div className="card g-next">
        <p className="big">Then scroll to my desk.</p>
        <a className="go" href="#desk">
          <span>↓</span> Things on my desk
        </a>
      </div>
    </header>
  );
}
