import "./style.css";

const root = document.querySelector("#root");

root.innerHTML = `
  <main class="page">
    <header class="brand" aria-label="GenLayer Spinner">
      <svg class="brand-mark" viewBox="0 0 97.76 91.93" aria-hidden="true">
        <polygon points="44.26 32.35 27.72 67.12 43.29 74.9 0 91.93 44.26 0 44.26 32.35"/>
        <polygon points="53.5 32.35 70.04 67.12 54.47 74.9 97.76 91.93 53.5 0 53.5 32.35"/>
        <polygon points="48.64 43.78 58.33 62.94 48.64 67.69 39.47 62.92 48.64 43.78"/>
      </svg>
      <span>GenLayer Portal</span>
    </header>

    <section class="hero" aria-labelledby="page-title">
      <div
        class="spinner"
        id="spinner"
        role="status"
        aria-label="Loading Intelligent Contract"
      >
        <div class="orbit" aria-hidden="true"></div>
        <div class="connections" aria-hidden="true"></div>

        <div class="validators" aria-hidden="true">
          <span class="validator"></span>
          <span class="validator"></span>
          <span class="validator"></span>
          <span class="validator"></span>
          <span class="validator"></span>
        </div>

        <div class="pulse" aria-hidden="true"></div>

        <div class="mark-wrap" aria-hidden="true">
          <div class="mark-glow"></div>
          <svg class="mark" viewBox="0 0 97.76 91.93">
            <polygon points="44.26 32.35 27.72 67.12 43.29 74.9 0 91.93 44.26 0 44.26 32.35"/>
            <polygon points="53.5 32.35 70.04 67.12 54.47 74.9 97.76 91.93 53.5 0 53.5 32.35"/>
            <polygon points="48.64 43.78 58.33 62.94 48.64 67.69 39.47 62.92 48.64 43.78"/>
          </svg>
        </div>
      </div>

      <p class="status">Loading Intelligent Contract…</p>
      <h1 id="page-title" class="title">Consensus Pulse</h1>
      <p class="description">
        Five validator nodes orbit, converge, reach a visual consensus pulse,
        and disperse again in a continuous loading state designed for GenLayer.
      </p>

      <div class="demo" aria-label="Spinner controls">
        <button type="button" data-size="sm">Small</button>
        <button type="button" data-size="md">Medium</button>
        <button type="button" data-size="lg">Large</button>
        <button type="button" id="theme">Light / Dark</button>
      </div>
    </section>

    <section class="info" aria-label="Spinner characteristics">
      <div class="info-item">
        <span class="info-label">Nodes</span>
        <span class="info-value">5 validators</span>
      </div>
      <div class="info-item">
        <span class="info-label">Cycle</span>
        <span class="info-value">2.4 seconds</span>
      </div>
      <div class="info-item">
        <span class="info-label">Motion</span>
        <span class="info-value">Reduced-motion ready</span>
      </div>
    </section>

    <footer class="footer">
      Design concept: Consensus Pulse · Built as a lightweight, reusable GenLayer loading-state demo.
    </footer>
  </main>
`;

const spinner = document.querySelector("#spinner");

document.querySelectorAll("[data-size]").forEach((button) => {
  button.addEventListener("click", () => {
    spinner.dataset.size = button.dataset.size;
  });
});

document.querySelector("#theme").addEventListener("click", () => {
  document.body.classList.toggle("light");
});
