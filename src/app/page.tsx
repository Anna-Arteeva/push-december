import { Hero } from "./components/hero";
import { Desk } from "./components/desk";

export default function Home() {
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="i-home" viewBox="0 0 24 24">
            <path d="M3 11l9-7 9 7" />
            <path d="M5 10v10h5v-6h4v6h5V10" />
          </symbol>
          <symbol id="i-desk" viewBox="0 0 24 24">
            <rect x="3" y="5" width="18" height="11" rx="2" />
            <path d="M8 20h8M12 16v4" />
          </symbol>
          <symbol id="i-up" viewBox="0 0 24 24">
            <path d="M12 19V5M6 11l6-6 6 6" />
          </symbol>
          <symbol id="i-hand" viewBox="0 0 24 24">
            <path d="M9 11V5a1.5 1.5 0 013 0v5M12 10V4a1.5 1.5 0 013 0v7M15 10.5V6a1.5 1.5 0 013 0v8a7 7 0 01-7 7h-1a6 6 0 01-5-3l-2-3.5a1.5 1.5 0 012.5-1.5L9 15V8.5a1.5 1.5 0 013 0" />
          </symbol>
          <symbol id="i-bm" viewBox="0 0 24 24">
            <path d="M6 4h12v17l-6-4-6 4z" />
          </symbol>
        </defs>
      </svg>

      <div className="app" id="top">
        {/* side rail */}
        <nav className="rail" aria-label="Sections">
          <a className="logo" href="#top" aria-label="Anna Arteeva — top">A</a>
          <a className="btn" href="#top">
            <svg><use href="#i-home" /></svg>Intro
          </a>
          <a className="btn" href="#desk">
            <svg><use href="#i-desk" /></svg>Desk
          </a>
        </nav>

        <div className="content">
          {/* 1 · HERO */}
          <Hero />

          {/* 2 · THE DESK */}
          <main>
            <Desk />
          </main>
        </div>

        <footer>
          <span>© 2026 Anna Arteeva</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>

      {/* mobile tab bar */}
      <nav className="tabbar" aria-label="Sections (mobile)">
        <a href="#top">
          <svg><use href="#i-home" /></svg>Intro
        </a>
        <a className="mid" href="#desk" aria-label="Desk">
          <svg><use href="#i-desk" /></svg>
        </a>
        <a href="#top">
          <svg><use href="#i-up" /></svg>Top
        </a>
      </nav>
    </>
  );
}
