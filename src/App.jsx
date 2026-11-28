import React, { useEffect } from 'react';
import './style.css';
import musicUrl from './music.mp3';

window.LV_MUSIC_URL = musicUrl; // background music file (bundled by Vite)

// Levelleet: the page markup is JSX here. The game logic (worlds, quiz, hints,
// score board, profile, saved progress) lives in public/script.js and is
// loaded once, after React has put the markup on the page.
export default function App() {
  useEffect(() => {
    if (document.querySelector('script[data-levelleet]')) return;
    const s = document.createElement('script');
    s.src = '/script.js';
    s.async = false;
    s.dataset.levelleet = 'loaded';
    document.body.appendChild(s);
  }, []);

  return (
    <>
      <div id="fr">
        <div className="bg">
          <div className="world" id="fr-w">
          </div>
          <div className="shade">
          </div>
        </div>
        <header className="nav">
          <span className="coin">
          </span>
          <div style={{ display: "flex" }}>
            <svg viewBox="0 0 24 24" aria-label="Search">
              <circle cx="10" cy="10" r="6" />
              <path d="M15 15l6 6" />
            </svg>
            <svg viewBox="0 0 24 24" aria-label="Menu">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </div>
        </header>
        <div className="copy">
          <p className="kick">
            START YOUR
          </p>
          <h1>
            LEVELLEET
          </h1>
          <p className="sub">
            Learn HTML, CSS, JavaScript, Python and more by playing through six worlds. ✦
          </p>
        </div>
        <div className="cta">
          <div className="term fr">
            <div className="th">
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <span id="fr-tl">
                Python
              </span>
            </div>
            <div className="tc">
              <span id="fr-tx">
              </span>
              <b className="cur">
              </b>
            </div>
          </div>
          <button className="gbtn" id="fr-start">
            Get started
          </button>
          <p className="hint">
            Tap to begin your quest
          </p>
        </div>
      </div>
      <div id="lg">
        <div className="stage">
          <img alt="A retro computer glowing in a field at dusk" src="images/jpeg-eb692038da.jpg" />
          <div className="screen">
            <form id="lg-f" novalidate>
              <h1 id="lg-t">
                SYSTEM LOGIN
              </h1>
              <div className="f">
                <label htmlFor="lg-em">
                  Email
                </label>
                <div className="in">
                  <input id="lg-em" type="email" autoComplete="email" inputMode="email" required />
                </div>
              </div>
              <div className="f" id="lg-pw">
                <label htmlFor="lg-pa">
                  Password
                </label>
                <div className="in">
                  <input id="lg-pa" type="password" autoComplete="current-password" minLength="6" />
                  <button type="button" className="eye" id="lg-eye" aria-label="Show password">
                    SEE
                  </button>
                </div>
              </div>
              <div className="row" id="lg-opts">
                <label className="chk">
                  <input type="checkbox" id="lg-rm" />
                  Remember me
                </label>
                <button type="button" className="lnk" data-m="reset">
                  Forgot?
                </button>
              </div>
              <div className="msg" id="lg-msg" role="alert" aria-live="polite">
              </div>
              <button className="go" id="lg-go" type="submit">
                LOG IN
              </button>
              <div className="foot" id="lg-ft">
              </div>
            </form>
            <div className="done hide" id="lg-done">
              <div>
                <h1>
                  ACCESS GRANTED
                </h1>
                <p id="lg-who">
                </p>
                <button className="go" id="lg-out" style={{ padding: "0 4cqw" }}>
                  LOG OUT
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="game">
        <div id="map">
        </div>
      </div>
      <div id="toast">
      </div>
      <header id="nv">
        <div className="nlg">
          <svg viewBox="0 0 40 28" aria-hidden="true">
            <rect x="2" y="6" width="36" height="18" rx="9" fill="#38e8ff" />
            <rect x="5" y="9" width="30" height="12" rx="6" fill="#1a0f55" />
            <path d="M11 12v6M8 15h6" stroke="#38e8ff" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="27" cy="13" r="1.9" fill="#ff4fd8" />
            <circle cx="31" cy="17" r="1.9" fill="#ffd43b" />
          </svg>
          <span>
            LEVELLEET
          </span>
        </div>
        <div className="sep">
        </div>
        <nav className="its">
          <button className="it" data-p="Home">
            <svg viewBox="0 0 24 24">
              <path d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3z" />
            </svg>
            Home
          </button>
          <button className="it" data-p="Start Leveling">
            <svg viewBox="0 0 24 24">
              <path d="M7 4v16l13-8z" />
            </svg>
            Start Leveling
          </button>
          <button className="it" data-p="Lessons">
            <svg viewBox="0 0 24 24">
              <path d="M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z" />
            </svg>
            Revision Note
          </button>
          <button className="it" data-p="My Notes">
            <svg viewBox="0 0 24 24">
              <path d="M5 3h11l3 3v15H5zM8 9h8v2H8zm0 4h8v2H8z" />
            </svg>
            My Notes
          </button>
          <button className="it" data-p="Profile">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0z" />
            </svg>
            Profile
          </button>
          <button className="it" data-p="Logout">
            <svg viewBox="0 0 24 24">
              <path d="M4 4h9v3h-2V6H6v12h5v-1h2v3H4zM16 8l4 4-4 4v-3H9v-2h7z" />
            </svg>
            Logout
          </button>
        </nav>
        <svg className="ms" viewBox="0 0 64 56" aria-hidden="true">
          <path d="M32 2v8" stroke="#9a6cff" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="3" r="3" fill="#ff4fd8" />
          <rect x="8" y="10" width="48" height="38" rx="14" fill="#e9e4ff" />
          <rect x="14" y="17" width="36" height="24" rx="10" fill="#1a0f55" />
          <circle cx="25" cy="29" r="4" fill="#38e8ff" />
          <circle cx="39" cy="29" r="4" fill="#38e8ff" />
          <path d="M27 37q5 4 10 0" stroke="#38e8ff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <rect x="2" y="23" width="6" height="14" rx="3" fill="#7b4dff" />
          <rect x="56" y="23" width="6" height="14" rx="3" fill="#7b4dff" />
        </svg>
      </header>
      <div id="np">
        <div className="pn" id="npc">
        </div>
      </div>
    </>
  );
}
