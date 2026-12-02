"use client";

import { useState, type ReactNode } from "react";

type TileId = "job" | "ai" | "h1" | "h2" | "now";

function Tile({
  id,
  area,
  teal = false,
  open,
  onToggle,
  children,
}: {
  id: TileId;
  area: string;
  teal?: boolean;
  open: boolean;
  onToggle: (id: TileId) => void;
  children: ReactNode;
}) {
  const className = ["card", teal && "teal", "tile", area, open && "on"]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={className} tabIndex={0} onClick={() => onToggle(id)}>
      {children}
    </article>
  );
}

export function Desk() {
  // Tapping a tile lifts it; tapping it again, or another tile, lowers it.
  const [openTile, setOpenTile] = useState<TileId | null>(null);
  const toggle = (id: TileId) => setOpenTile((cur) => (cur === id ? null : id));

  return (
    <section className="desk" id="desk" aria-labelledby="desk-title">
      <div className="desk-head">
        <h2 id="desk-title">
          Things on <em>my</em> desk
        </h2>
        <p className="sub">Hover or tap anything — it lifts.</p>
      </div>

      <div className="board">
        <Tile id="job" area="t-job" open={openTile === "job"} onToggle={toggle}>
          <div className="tile-top">
            <span className="badge">01</span>
            <span className="eyebrow">What I do</span>
          </div>
          <h3>
            Designer <i>by trade,</i> teacher by habit.
          </h3>
          <div className="job-content">
            <p>
              I design digital products and interfaces, and I teach other designers how to do it
              better — I run a course on Maven with lectures, practice and homework I keep rewriting
              until they actually click.
            </p>
            <img
              className="job-art"
              src="/assets/designer-teacher-workshop.webp"
              width={768}
              height={768}
              loading="lazy"
              alt="A miniature design desk beside a teaching easel showing three stages of an interface wireframe."
            />
          </div>
          <div className="chips">
            <span>Product design</span>
            <span>UI</span>
            <span>Teaching</span>
            <span>Maven</span>
          </div>
        </Tile>

        <Tile id="ai" area="t-ai" teal open={openTile === "ai"} onToggle={toggle}>
          <div className="tile-top">
            <span className="badge">02</span>
            <span className="eyebrow">How I build</span>
          </div>
          <h3>
            Design, <i>then</i> ship it myself.
          </h3>
          <p>
            Paper and Pencil for the canvas, Claude Code for the code, Vercel for the
            &quot;it&apos;s live&quot; moment. Notion holds the mess together.
          </p>
          <div className="chips">
            <span>Claude Code</span>
            <span>Paper</span>
            <span>Pencil</span>
            <span>Vercel</span>
            <span>Notion</span>
          </div>
        </Tile>

        {/* HOBBY 1: placeholder — replace with the real thing */}
        <Tile id="h1" area="t-h1" open={openTile === "h1"} onToggle={toggle}>
          <div className="tile-top">
            <span className="badge">03</span>
            <svg className="bm" aria-hidden="true">
              <use href="#i-bm" />
            </svg>
          </div>
          <span className="eyebrow">Off the clock</span>
          <h3>
            Hobby <i>no.</i> 1
          </h3>
          <p>
            Placeholder: tell me what you do when no one is asking for a deliverable — and I&apos;ll
            put it here.
          </p>
        </Tile>

        {/* HOBBY 2: placeholder — replace with the real thing */}
        <Tile id="h2" area="t-h2" open={openTile === "h2"} onToggle={toggle}>
          <div className="tile-top">
            <span className="badge">04</span>
            <svg className="bm" aria-hidden="true">
              <use href="#i-bm" />
            </svg>
          </div>
          <span className="eyebrow">Also</span>
          <h3>
            Hobby <i>no.</i> 2
          </h3>
          <p>
            Placeholder: a second obsession, a collection, a ritual, a weird skill. Short and
            specific beats long and vague.
          </p>
        </Tile>

        <Tile id="now" area="t-now" open={openTile === "now"} onToggle={toggle}>
          <div className="tile-top">
            <span className="badge">05</span>
            <span className="eyebrow" style={{ color: "var(--teal-deep)" }}>
              Currently
            </span>
          </div>
          <h3>
            Pushing <i>this</i> page live.
          </h3>
          <p>A tiny site, one file, zero frameworks.</p>
        </Tile>
      </div>
    </section>
  );
}
