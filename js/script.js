const path = window.location.pathname;

const icons = {
    index: {
        light: `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 50.8 50.8"><path d="M41.302 15.835h6.517v9.212h-6.517z" style="fill:none;stroke:#000;stroke-width:1.14259;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="rotate(-3.717 -14.591 -.473)"/><path d="M7.435 15.485h6.517v9.212H7.435z" style="fill:none;stroke:#000;stroke-width:1.14259;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="rotate(-33.039 -1.596 -.473)"/><path d="M-4.354 17.416h6.517v9.212h-6.517z" style="fill:none;stroke:#000;stroke-width:1.14259;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="rotate(-36.553 -1.434 -.473)"/><path d="M-15.699 21.12h6.517v9.212h-6.517z" style="fill:none;stroke:#000;stroke-width:1.14259;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="rotate(-40.068 -1.298 -.473)"/><path d="M21.079 16.306h6.517v9.212h-6.517z" style="fill:none;stroke:#000;stroke-width:1.14259;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="rotate(-22.795 -2.349 -.473)"/></svg>`,
        dark: `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 50.8 50.8"><path d="M41.363 14.891h6.517v9.212h-6.517z" style="fill:#000;stroke:none;stroke-width:1.14259;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="rotate(-3.717)"/><path d="M7.952 14.691h6.517v9.212H7.952z" style="fill:#000;stroke:none;stroke-width:1.14259;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="rotate(-33.04)"/><path d="M-3.79 16.655h6.517v9.212H-3.79z" style="fill:#000;stroke:none;stroke-width:1.14259;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="rotate(-36.553)"/><path d="M-15.09 20.395h6.517v9.212h-6.517z" style="fill:#000;stroke:none;stroke-width:1.14259;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="rotate(-40.068)"/><path d="M21.446 15.433h6.517v9.212h-6.517z" style="fill:#000;stroke:none;stroke-width:1.14259;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="rotate(-22.795)"/></svg>`
    },
    about: {
        light: `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 50.8 50.8"><path d="M21.414 7.203h7.973v7.973h-7.973zM21.414 17.583h7.973v26.543h-7.973z" style="fill:none;stroke:#000;stroke-width:1.32292;stroke-linecap:square;stroke-linejoin:miter;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1;paint-order:normal" transform="translate(0 -.265)"/></svg>`,
        dark: `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 50.8 50.8"><path d="M21.414 5.639h7.973v7.973h-7.973z" style="fill:#000;stroke:none;stroke-width:1.32292;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="translate(0 1.564)"/><path d="M21.414 15.489h7.973v26.543h-7.973z" style="fill:#000;stroke:none;stroke-width:2.41384;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="translate(0 1.564)"/></svg>`
    },
    skills: {
        light: `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 50.8 50.8"><path d="M21.067-14.854h10.29v10.29h-10.29zM32.181-3.74h10.29V6.55h-10.29zM34.987-17.66h10.29v10.29h-10.29zM18.261-.934h10.29v10.29h-10.29z" style="fill:none;stroke:#000;stroke-width:.823626;stroke-linecap:square;stroke-linejoin:miter;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1;paint-order:normal" transform="rotate(45 -4.75 -5.754) scale(1.21496)"/></svg>`,
        dark: `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 50.8 50.8"><path d="M22.918-13.003H35.42V-.501H22.918zM36.421.5h12.502v12.502H36.421zM39.831-16.412h12.502V-3.91H39.831zM19.509 3.91h12.502v12.502H19.509z" style="fill:#000;stroke:none;stroke-width:1.00067;stroke-linecap:square;stroke-linejoin:miter;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1;paint-order:normal;fill-opacity:1" transform="rotate(45)"/></svg>`
    },
    certifications: {
        light: `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 50.8 50.8"><path d="M25.4 9.553 49.462 18.4 25.4 27.246 1.338 18.4Z" style="fill:none;stroke:#000;stroke-width:1.32292;stroke-linecap:square;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="matrix(.93333 0 0 .93333 1.693 .474)"/><path d="M11.47 24.215v11.967h-.002v1.163l.164.085c3.056 1.579 11.748 5.249 22.069 2.217l.475-.14V26.11L25.4 29.336Zm1.323 1.895L25.4 30.747l7.453-2.74v10.476c-9.206 2.522-16.901-.43-20.06-1.985Z" style="baseline-shift:baseline;display:inline;overflow:visible;opacity:1;vector-effect:none;stroke-miterlimit:5;enable-background:accumulate;stop-color:#000;stop-opacity:1" transform="matrix(.93333 0 0 .93333 1.693 .474)"/><path d="M32.063 41.352c-.506.18-1.01.343-1.509.49v3.498h1.51z" style="fill:#000;fill-opacity:1;stroke:#000;stroke-width:1.32292;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="matrix(.93333 0 0 .93333 4.37 -.867)"/><path d="M31.868 40.587c-.359.132-.715.251-1.068.36v3.972h1.068v-2.161z" style="fill:#fff;fill-opacity:1;stroke:none;stroke-width:.952775;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="matrix(.93333 0 0 .93333 4.37 -.867)"/><path d="M30.554 28.518v11.954c.5-.147 1.003-.31 1.51-.49V27.963Z" style="fill:#000;fill-opacity:1;stroke:#000;stroke-width:1.32292;stroke-miterlimit:5;stroke-dasharray:none;stroke-opacity:1" transform="matrix(.93333 0 0 .93333 4.37 -.867)"/><path d="M34.93 26.553v11.79a24.694 24.694 0 0 0 2.535-1.24v-11.58l-2.535 1.03z" style="fill:none;stroke:#000;stroke-width:1.36262;stroke-miterlimit:5" transform="matrix(.93333 0 0 .93333 1.693 .474)"/></svg>`,
        dark: `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 50.8 50.8"><path d="m25.4 5.14 24.062 8.847L25.4 22.833 1.338 13.987Z" style="stroke-width:.802134;stroke-linecap:square;stroke-miterlimit:5" transform="translate(0 4.413)"/><path d="M33.686 21.24v12.019a29.916 29.916 0 0 0 3.84-1.68h-.194V19.9ZM10.794 19.9v11.68h-.196c2.972 1.535 11.493 5.131 21.579 2.168V21.795l-8.114 2.983z" style="stroke-width:1.41605;stroke-miterlimit:0" transform="translate(1.338 4)"/><path d="M33.686 33.259c-.506.18-1.01.343-1.51.49v3.498h1.51z" style="fill:#000;stroke-width:1.6779;stroke-miterlimit:0" transform="translate(1.338 4)"/><path d="M32.177 21.795v11.953c.5-.146 1.003-.31 1.51-.489v-12.02Z" style="fill:#fff;stroke-width:1.6779;stroke-miterlimit:0" transform="translate(1.338 4)"/></svg>`
    },
    research: {
        light: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50.8 50.8"><circle cx="22" cy="22" r="10" stroke="#000" stroke-width="1.32292" fill="none" /><line x1="29.07" y1="29.07" x2="41" y2="41" stroke="#000" stroke-width="2" stroke-linecap="round" /></svg>`,
        dark: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50.8 50.8"><path d="M 22 8 C 14.268 8 8 14.268 8 22 C 8 29.732 14.268 36 22 36 C 29.732 36 36 29.732 36 22 C 36 14.268 29.732 8 22 8 Z M 22 14 C 26.418 14 30 17.582 30 22 C 30 26.418 26.418 30 22 30 C 17.582 30 14 26.418 14 22 C 14 17.582 17.582 14 22 14 Z M 31.9 31.9 L 41 41 L 43.8 38.2 L 34.7 34.7 Z" fill="#000" /></svg>`
    },
    project: {
        light: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50.8 50.8"><path d="M 18 14 L 6 25.4 L 18 36.8" stroke="#000" stroke-width="1.32292" fill="none" stroke-linecap="square" stroke-linejoin="miter" /><path d="M 32.8 14 L 44.8 25.4 L 32.8 36.8" stroke="#000" stroke-width="1.32292" fill="none" stroke-linecap="square" stroke-linejoin="miter" /><line x1="28.4" y1="10" x2="22.4" y2="40.8" stroke="#000" stroke-width="1.32292" /></svg>`,
        dark: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50.8 50.8"><path d="M 18 10 L 4 25.4 L 18 40.8 L 22.8 36.8 L 11.4 25.4 L 22.8 14 Z M 32.8 10 L 46.8 25.4 L 32.8 40.8 L 28 36.8 L 39.4 25.4 L 28 14 Z" fill="#000" /><polygon points="27.4,8 30.4,8 23.4,42.8 20.4,42.8" fill="#000" /></svg>`
    },
    contact: {
        light: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50.8 50.8"><g fill="none" stroke="#000" stroke-miterlimit="5" stroke-width="1.323"><path d="M9.696 2.719H1.844v7.56h7.852zM41.104 2.719h7.852v7.56h-7.852zM9.696 12.169H1.844v7.56h7.852zM11.659 12.169h7.852v7.56h-7.852zM39.141 12.169h-7.852v7.56h7.852zM41.104 12.169h7.852v7.56h-7.852zM9.696 21.62H1.844v7.56h7.852zM11.659 21.62h7.852v7.56h-7.852zM21.474 21.62h7.852v7.56h-7.852zM39.141 21.62h-7.852v7.56h7.852zM41.104 21.62h7.852v7.56h-7.852zM9.696 31.07H1.844v7.56h7.852zM11.659 31.07h7.852v7.56h-7.852zM39.141 31.07h-7.852v7.56h7.852zM41.104 31.07h7.852v7.56h-7.852zM9.696 40.521H1.844v7.56h7.852zM41.104 40.521h7.852v7.56h-7.852z"/></g></svg>`,
        dark: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50.8 50.8"><path d="M9.696 2.72H1.844v7.56h7.852zM41.105 2.72h7.852v7.56h-7.852zM9.696 12.17H1.844v7.56h7.852zM11.66 12.17h7.852v7.56h-7.853zM39.142 12.17h-7.853v7.56h7.853zM41.103 12.17h7.853v7.56h-7.853zM9.696 21.62H1.844v7.56h7.852zM11.66 21.62h7.852v7.56h-7.853zM21.474 21.62h7.852v7.56h-7.852zM39.142 21.62h-7.853v7.56h7.853zM41.103 21.62h7.853v7.56h-7.853zM9.696 31.07H1.844v7.561h7.852zM11.66 31.07h7.852v7.561h-7.853zM39.142 31.07h-7.853v7.561h-7.853zM41.103 31.07h7.853v7.561h-7.853zM9.696 40.52H1.844v7.56h7.852zM41.103 40.52h7.853v7.56h-7.853z"/></svg>`
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initDarkMode();
    loadNavBar();
    updateIntroStats();
});

// ── Dynamic intro stats (project & research counts) ───────
async function updateIntroStats() {
    const projectCountEl = document.getElementById('projectCount');
    const researchCountEl = document.getElementById('researchCount');

    // Only run on the index page
    if (!projectCountEl && !researchCountEl) return;

    async function countItems(url, selector) {
        try {
            const res = await fetch(url);
            const text = await res.text();
            const parser = new DOMParser();
            const doc = parser.parseFromString(text, 'text/html');
            return doc.querySelectorAll(selector).length;
        } catch {
            return null;
        }
    }

    if (projectCountEl) {
        const count = await countItems('/en/project.html', '.project-item');
        projectCountEl.textContent = count !== null ? count + '+' : '4+';
    }

    if (researchCountEl) {
        const count = await countItems('/en/research.html', '.research-item');
        researchCountEl.textContent = count !== null ? count + '+' : '1+';
    }
}

// ── Animated drawing beside the page title ───────────────
// Fills the space from the title to the page edge, with a different scene per page.
// Scenes work in units: 92 tall, and as wide as the space allows. More width means
// more of the scene at the same size, never a stretched one.
document.addEventListener('DOMContentLoaded', () => {
    const title = document.querySelector('.content > .pgTitle');
    if (!title) return;

    const H = 92;
    const TURN = Math.PI * 2;
    const clamp = v => Math.min(1, Math.max(0, v));
    const ease = v => { const k = clamp(v); return k * k * (3 - 2 * k); };
    const mix = (a, b, k) => a + (b - a) * k;
    const bump = (v, width) => Math.exp(-((v / width) ** 2));

    const canvas = document.createElement('canvas');
    canvas.className = 'latent';
    canvas.setAttribute('aria-hidden', 'true');
    const ctx = canvas.getContext('2d');

    const row = document.createElement('div');
    row.className = 'title-row';
    title.replaceWith(row);
    row.append(title, canvas);

    let W = 0;
    let scale = 1;
    let radius = 2;
    let muted = '';
    let accent = ''; // colour of whatever is lit: `normal`, or `bad` when things go wrong
    let normal = '';
    let bad = '';
    let present = 1; // fades whatever is being drawn in and out

    // `lit` runs from 0 (grey) to 1 (accent)
    function dot(x, y, lit = 0, size = 1) {
        if (size <= 0.02) return;
        ctx.beginPath();
        ctx.arc(x, y, radius * size, 0, TURN);
        if (lit < 1) { ctx.globalAlpha = 0.42 * present * (1 - lit); ctx.fillStyle = muted; ctx.fill(); }
        if (lit > 0) { ctx.globalAlpha = 0.95 * present * lit; ctx.fillStyle = accent; ctx.fill(); }
    }

    function line(points, lit = 0, strength = 1, width = 1.1) {
        ctx.beginPath();
        points.forEach(([x, y], n) => (n ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.lineWidth = width;
        ctx.lineJoin = 'round';
        if (lit < 1) { ctx.globalAlpha = clamp(0.3 * strength * (1 - lit)) * present; ctx.strokeStyle = muted; ctx.stroke(); }
        if (lit > 0) { ctx.globalAlpha = clamp(0.75 * strength * lit) * present; ctx.strokeStyle = accent; ctx.stroke(); }
    }

    function ring(x, y, r, lit = 0, size = 0.95, dots = 14) {
        for (let k = 0; k < dots; k++) dot(x + Math.cos(k / dots * TURN) * r, y + Math.sin(k / dots * TURN) * r, lit, size);
    }

    // Real pixels in scene units, so symbols stay readable when the drawing is small
    const unit = px => px * H / (canvas.clientHeight || H);

    function text(words, x, y, { lit, size, style = '' }) {
        ctx.font = `${style} ${size}px "STIX Two Text", serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        if (lit < 1) { ctx.globalAlpha = 0.75 * present * (1 - lit); ctx.fillStyle = muted; ctx.fillText(words, x, y); }
        if (lit > 0) { ctx.globalAlpha = present * lit; ctx.fillStyle = accent; ctx.fillText(words, x, y); }
    }

    // A gradient hopping one state back: drawn up to `reach`, with an arrow head on arrival
    function hopBack(from, to, y, height, reach, strength) {
        const at = k => [mix(from - 4, to + 4, k), y - 12 - Math.sin(k * Math.PI) * height];
        line(Array.from({ length: 21 }, (_, k) => at(k / 20 * reach)), 1, 1.25 * strength);
        if (reach < 1) { dot(...at(reach), 1, 0.6 + strength); return; }
        const [x, end] = at(1);
        line([[x + 1, end - 6], [x, end], [x + 6, end - 3]], 1, 1.25 * strength);
    }

    // Each scene prepares itself for the current width and returns a function of time
    const scenes = {
        // A timeline of AI, without words. The light brings out each model in turn, large, and
        // shows how it works; then it shrinks and goes on training, errors in red. After the
        // last one the light travels back, and the models vanish as it passes them.
        index() {
            const red = drawing => { accent = bad; drawing(); accent = normal; };
            const shape = (points, lit, strength = 1) => {
                ctx.beginPath();
                points.forEach(([x, y]) => ctx.lineTo(x, y));
                ctx.closePath();
                if (lit < 1) { ctx.globalAlpha = 0.35 * strength * (1 - lit) * present; ctx.fillStyle = muted; ctx.fill(); }
                if (lit > 0) { ctx.globalAlpha = strength * lit * present; ctx.fillStyle = accent; ctx.fill(); }
            };
            const square = (x, y, s, h = s) => [[x - s, y - h], [x + s, y - h], [x + s, y + h], [x - s, y + h], [x - s, y - h]];
            const diamond = (x, y, s) => [[x, y - s], [x + s, y], [x, y + s], [x - s, y]];
            const arc = (x, y, r, from = 0, to = TURN) => Array.from({ length: 25 }, (_, k) => {
                const angle = mix(from, to, k / 24);
                return [x + Math.cos(angle) * r, y + Math.sin(angle) * r];
            });
            const open = (x, y, lit, r = 2.6) => line(arc(x, y, r), lit, 2, 1.3);
            const noise = n => Math.abs(Math.sin(n * 127.1 + 3) * 43758.5) % 1 - 0.5;
            const range = (length, make) => Array.from({ length }, (_, n) => make(n));
            const part = (from, to, k) => [mix(from[0], to[0], k), mix(from[1], to[1], k)];
            // Splits a run into `n` rounds: which round it is, and how far through
            const rounds = (q, n) => { const k = Math.min(n - 1, Math.floor(q * n)); return [k, q * n - k]; };

            // Every model draws within x -46 to 46 and y -25 to 25, and has two parts:
            // use(p, lit) shows it at work, with p from 0 to 1. learn(q, beat, lit) shows it being
            // trained: q is how much it knows, and beat counts the rounds of training. While beat
            // is 0 it is getting ready, and q falls from 1 to 0 as it forgets.

            // Linear regression: read a value off the line; tilt the line until the misses are small
            const linear = (() => {
                const points = range(10, n => [n * 8.2 - 37, -0.42 * (n * 8.2 - 37) + noise(n + 40) * 17]);
                const mean = axis => points.reduce((sum, p) => sum + p[axis], 0) / points.length;
                const [mx, my] = [mean(0), mean(1)];
                const slope = points.reduce((sum, [x, y]) => sum + (x - mx) * (y - my), 0) / points.reduce((sum, [x]) => sum + (x - mx) ** 2, 0);
                const axes = lit => line([[-44, -25], [-44, 24], [44, 24]], lit, 0.8);
                return {
                    use(p, lit) {
                        const f = x => my + slope * (x - mx);
                        axes(lit);
                        points.forEach(([x, y]) => dot(x, y, lit * 0.6, 1.15));
                        line([[-42, f(-42)], [42, f(42)]], lit, 1.4, 1.8);
                        if (p <= 0) return;
                        const x = mix(-34, 34, ease(p));
                        line([[x, 24], [x, f(x)], [-44, f(x)]], lit, 0.7);
                        dot(x, f(x), lit, 2.1);
                        dot(-44, f(x), lit, 1.5);
                    },
                    learn(q, beat, lit) {
                        // Each round measures every miss, then moves the line to shorten them
                        const [k, f] = [Math.floor(beat), beat % 1];
                        const left = round => [1, 0.58, 0.32, 0.15, 0.05][round] ?? (round % 2 ? 0.04 : -0.04);
                        const off = beat ? mix(left(k), left(k + 1), ease((f - 0.45) / 0.4)) : 1 - q;
                        const height = x => my + off * 4 + (slope + off * 0.82) * (x - mx);
                        const measured = beat ? ease(f / 0.35) * (1 - ease((f - 0.9) / 0.1)) : 0;
                        axes(lit);
                        if (measured > 0.02) red(() => points.forEach(([x, y]) => line([[x, y], [x, mix(y, height(x), measured)]], lit, 1.2, 1.7)));
                        points.forEach(([x, y]) => dot(x, y, lit, 1.15));
                        line([[-42, height(-42)], [42, height(42)]], lit, 1.4, 1.8);
                    }
                };
            })();

            // Neural network: signals go forward; training sends the error back and reshapes the weights
            const ann = (() => {
                const layers = [3, 4, 4, 2].map((size, l) => range(size, n => [l * 25 - 37.5, (n - (size - 1) / 2) * 13.5]));
                const wires = layers.slice(1).flatMap((layer, l) => layer.flatMap((to, n) => layers[l].map((from, m) => [from, to, l, (n + m + l) % 3 ? 0.28 : 1.25])));
                return {
                    use(p, lit) {
                        wires.forEach(([from, to, l, weight]) => {
                            const reach = clamp(p * 4 - l - 0.3);
                            line([from, to], 0, 0.8);
                            if (reach > 0) line([from, part(from, to, reach)], lit, weight);
                        });
                        layers.forEach((layer, l) => layer.forEach(([x, y]) => dot(x, y, ease(p * 4 - l + 0.6) * lit, 1.9)));
                    },
                    learn(q, beat, lit) {
                        const f = beat % 1;
                        const ahead = f / 0.4 * 4 - 0.5;
                        const back = 3 - ((f - 0.45) / 0.55 * 4.6 - 0.6);
                        const error = f > 0.4 ? 1 - 0.7 * q : 0;
                        wires.forEach(([from, to, l, weight]) => {
                            line([from, to], lit, mix(0.6, weight, q));
                            const pushed = bump(back - l - 0.5, 0.45) * error;
                            if (pushed > 0.04) red(() => line([from, to], lit * pushed, 1, 1.4));
                        });
                        layers.forEach((layer, l) => layer.forEach(([x, y]) => {
                            dot(x, y, lit, 1.7 + bump(ahead - l, 0.5) * 0.8);
                            const pushed = bump(back - l, 0.45) * error;
                            if (pushed > 0.04) red(() => dot(x, y, lit * pushed, 2.3));
                        }));
                    }
                };
            })();

            // Convolution: a window slides and fills a map; training sharpens what the window looks for
            const cnn = (() => {
                const pixels = [2, 3, 7, 10, 12, 17, 18, 23, 25, 28, 32, 33];
                const tone = k => 0.35 + (k * 5 % 4) * 0.21;
                const image = lit => range(36, k => dot(k % 6 * 7 - 42, Math.floor(k / 6) * 7 - 17.5, pixels.includes(k) ? lit : 0, pixels.includes(k) ? 1.5 : 1));
                const cell = k => [k % 4 * 9 + 16, Math.floor(k / 4) * 9 - 13.5];
                const beam = (x, y, [tx, ty], lit, strength) => [-10.5, 10.5].forEach(d => line([[x + 10.5, y + d], [tx, ty]], lit, strength));
                return {
                    use(p, lit) {
                        const at = Math.min(15, Math.floor(p * 16));
                        image(lit);
                        range(16, k => shape(square(...cell(k), 3.4), k <= at ? lit : 0, k <= at && lit > 0 ? tone(k) : 0.6));
                        if (lit < 0.05) return;
                        const [x, y] = [at % 4 * 7 - 35, Math.floor(at / 4) * 7 - 10.5];
                        line(square(x, y, 10.5), lit, 1.3, 1.6);
                        beam(x, y, cell(at), lit, 0.6);
                    },
                    learn(q, beat, lit) {
                        const f = beat % 1;
                        const sure = ease(q * 1.1);
                        // The window opens up into the filter it holds
                        const opened = beat ? 1 : 1 - q;
                        const fading = present;
                        if (opened < 1) { present = fading * (1 - opened); image(lit); present = fading; }
                        range(16, k => shape(square(...cell(k), 3.4), lit, mix(0.5 + noise(k + 5) * 0.7, tone(k), sure)));
                        // The filter itself, from random to a clear pattern
                        range(9, k => shape(square(mix(-14, -27, opened) + (k % 3 - 1) * mix(7, 11, opened), mix(10.5, 0, opened) + (Math.floor(k / 3) - 1) * mix(7, 11, opened), mix(3, 4.9, opened)), lit, opened * mix(0.5 + noise(k + 50) * 0.8, k % 3 === 1 ? 1 : 0.15, sure)));
                        line(square(mix(-14, -27, opened), mix(10.5, 0, opened), mix(10.5, 18, opened)), lit, 1.3, 1.6);
                        if (!beat) return;
                        [-18, 18].forEach(d => line([[-9, d], [11, d]], lit, 0.5));
                        if (f < 0.45) { dot(mix(-8, 11, f / 0.45), 0, lit, 2); return; }
                        red(() => {
                            const k = (f - 0.45) / 0.55;
                            const wrong = lit * (1 - 0.55 * q);
                            line(square(29.5, 0, 18), wrong * (1 - k), 1.3, 1.6);
                            if (k < 0.7) dot(mix(11, -8, k / 0.7), 0, wrong, 2);
                            line(square(-27, 0, 18), wrong * bump(k - 0.8, 0.2), 1.3, 1.9);
                        });
                    }
                };
            })();

            // Recurrent network: one cell feeding itself; training unrolls it and goes back through time
            const rnn = (() => {
                const loop = k => { const angle = mix(-2.55, 2.55, k); return [12 + Math.cos(angle) * 15, Math.sin(angle) * 15]; };
                const circle = (lit, strength = 1.2) => {
                    line(range(25, k => loop(k / 24)), lit, strength, 1.5);
                    line([[0.5, 14], loop(1), [7.5, 13.5]], lit, strength, 1.5);
                };
                const cell = (x, r, lit, strength = 1) => {
                    line([[x, 25], [x, r + 1]], lit, strength);
                    line([[x, -r - 1], [x, -25]], lit, strength);
                    ring(x, 0, r, lit, 1.1 * strength);
                    dot(x, 0, lit, 1.8 * strength);
                };
                return {
                    use(p, lit) {
                        circle(lit);
                        cell(-12, 11.5, lit);
                        if (p <= 0 || p >= 1) return;
                        const [, f] = rounds(p, 4);
                        dot(-12, 0, lit, 1.8 + 2 * bump(f - 0.08, 0.15));
                        dot(...loop(f), lit, 2.1);
                        dot(-12, 25 - 13 * f, lit, 1.5);
                        dot(-12, -12 - 13 * f, lit, 1.5);
                    },
                    learn(q, beat, lit) {
                        const apart = beat ? 1 : 1 - q; // unrolled, one copy for each step in time
                        const x = n => mix(-12, n * 25 - 37.5, apart);
                        const r = mix(11.5, 8, apart);
                        if (apart < 0.98) circle(lit, 1.2 * (1 - apart));
                        range(4, n => {
                            if (n && apart < 0.05) return;
                            cell(x(n), r, lit, n ? apart : 1);
                            if (n < 3) line([[x(n) + r + 1, 0], [x(n + 1) - r - 1, 0]], lit, 1.1 * apart);
                        });
                        if (apart < 0.98) return;
                        const f = beat % 1;
                        const ahead = f / 0.35;
                        if (ahead < 1) dot(mix(x(0), x(3), ahead), 0, lit, 2.4);
                        const hops = (f - 0.38) / 0.6 * 3;
                        red(() => range(3, h => {
                            const reach = clamp(hops - h);
                            if (reach <= 0) return;
                            const weak = 0.62 ** h * (1 - 0.35 * q);
                            const [a, b] = [x(3 - h), x(2 - h)];
                            const at = s => [mix(a - 2, b + 2, s), -r - 2 - Math.sin(s * Math.PI) * (4 + 9 * weak)];
                            line(range(13, s => at(s / 12 * reach)), lit, 0.4 + weak, 1.6);
                            if (reach < 1) dot(...at(reach), lit, 0.8 + weak);
                            if (hops - h > 0.7) ring(b, 0, r, lit * weak * ease(hops - h - 0.7), 1.1);
                        }));
                    }
                };
            })();

            // LSTM: a memory line past three gates; training runs back along it, and sets the gates
            const lstm = (() => {
                const gates = [-20, 0, 20];
                const picture = (lit, opened) => {
                    line(square(0, 0, 34, 21), lit, 0.9);
                    line([[-46, -12], [46, -12]], lit, 1.3, 2);
                    line([[-46, 13], [46, 13]], lit);
                    gates.forEach((x, n) => {
                        line([[x, 13], [x, 6.5]], lit, 0.9);
                        line([[x, -4.5], [x, -12]], lit, 0.9);
                        line(arc(x, 1, 5.5), lit, 1.3, 1.4);
                        dot(x, 1, lit, 0.4 + opened[n] * 1.7);
                        dot(x, -12, lit, 1.3);
                    });
                };
                const set = [1, 0.45, 0.8];
                return {
                    use(p, lit) {
                        const [, f] = rounds(p, 2);
                        const x = mix(-46, 46, f);
                        const running = p > 0 && p < 1;
                        picture(lit, gates.map((gate, n) => (running ? set[n] * ease((x - gate + 10) / 9) : p ? set[n] : 0.2)));
                        if (!running) return;
                        dot(x, -12, lit, 2.1);
                        dot(x, 13, lit, 1.6);
                    },
                    learn(q, beat, lit) {
                        const [k, f] = [Math.floor(beat), beat % 1];
                        picture(lit, gates.map((_, n) => mix([0.2, 1, 0.1][n], set[n], beat ? ease((k + ease(f * 2 - 0.9)) / 5) : q)));
                        if (!beat) return;
                        if (f < 0.4) { dot(mix(-46, 46, f / 0.4), -12, lit, 2.1); return; }
                        const x = mix(46, -46, (f - 0.4) / 0.6);
                        red(() => {
                            line([[46, -12], [x, -12]], lit * (1 - 0.6 * q), 1.3, 2.2);
                            dot(x, -12, lit, 2.1);
                            gates.forEach(gate => {
                                const near = bump(x - gate, 8);
                                if (near > 0.04) line(arc(gate, 1, 5.5), lit * near, 1.3, 1.8);
                            });
                        });
                    }
                };
            })();

            // Sequence to sequence: read into z, write back out; the error returns through z as well
            const seq2seq = (() => {
                const reads = [-41, -28, -15];
                const writes = [15, 28, 41];
                const picture = (lit, read, wrote, full) => {
                    line([[-41, 0], [-6, 0]], lit * 0.6);
                    line([[6, 0], [41, 0]], lit * 0.6);
                    shape(square(0, 0, 5.5, 15), 0, 0.3);
                    if (full > 0) shape(square(0, 15 - 15 * full, 5.5, 15 * full), lit, 0.8);
                    line(square(0, 0, 5.5, 15), lit, 1.4, 1.7);
                    [[reads, 1, read], [writes, -1, wrote]].forEach(([cells, way, done]) => cells.forEach((x, n) => {
                        const on = lit * done(n);
                        line([[x, way * 6], [x, way * 15]], on, 0.9);
                        shape(square(x, 0, 4.6), on, 0.9);
                        shape(square(x, way * 19, 3.4), way > 0 ? Math.max(on, lit * 0.5) : on, 0.95);
                    }));
                };
                return {
                    use(p, lit) {
                        picture(lit, n => ease(p * 9 - n), n => ease(p * 9 - 5 - n), ease(p * 3.2 - 0.55));
                        if (p > 0 && p < 0.42) dot(mix(-41, 0, p / 0.42), 0, lit, 2.2);
                        else if (p >= 0.5 && p < 0.9) dot(mix(0, 41, (p - 0.5) / 0.4), 0, lit, 2.2);
                    },
                    learn(q, beat, lit) {
                        const [k, f] = [Math.floor(beat), beat % 1];
                        // Each round reads the sentence again and writes a fresh answer
                        const ahead = beat ? mix(-41, 41, clamp(f / 0.35)) : -41;
                        const clear = beat ? 1 - ease((f - 0.92) / 0.08) : q;
                        picture(lit, n => Math.max(ease((ahead - reads[n] + 8) / 8), 0.4), n => Math.max(beat ? 0 : q, ease((ahead - writes[n] + 4) / 6)) * clear, Math.max(beat ? 0 : q, ease((ahead + 8) / 14)) * clear);
                        if (!beat) return;
                        // Fewer wrong words every round, until it is only one now and then
                        const seen = lit * ease((f - 0.3) * 8) * (1 - ease((f - 0.85) / 0.15));
                        red(() => (k < 4 ? writes.slice([0, 1, 1, 2][k]) : [writes[k * 2 % 3]]).forEach(x => {
                            shape(square(x, -19, 3.4), seen);
                            if (seen > 0.02) line(square(x, -19, 5.4), seen, 1, 1.4);
                        }));
                        if (f < 0.35) { dot(mix(-41, 41, f / 0.35), 0, lit, 2.2); return; }
                        const x = mix(41, -41, (f - 0.35) / 0.6);
                        if (x < -41) return;
                        red(() => {
                            line([[41, 0], [x, 0]], lit * (1 - 0.6 * q), 1.3, 2.2);
                            if (bump(x, 9) > 0.04) line(square(0, 0, 5.5, 15), lit * bump(x, 9), 1.3, 2.2);
                            dot(x, 0, lit, 2.2);
                        });
                    }
                };
            })();

            // Transformer: every word attends to every other at once; training finds the few that matter
            const transformer = (() => {
                const at = n => n * 16 - 40;
                const weigh = (i, j) => (i === (j * 5 + 2) % 6 ? 1.4 : i === j ? 0.8 : 0.07);
                const words = (y, lit) => range(6, n => shape(square(at(n), y, 3.6), lit, 0.95));
                const picture = (lit, weight, reach) => range(36, k => {
                    const [i, j] = [k % 6, Math.floor(k / 6)];
                    line([[at(i), 19], [at(j), -19]], 0, 0.45);
                    if (reach > 0) line([[at(i), 19], part([at(i), 19], [at(j), -19], reach)], lit, weight(i, j), 1.1 + weight(i, j) * 0.35);
                });
                return {
                    use(p, lit) {
                        const focus = p * 9 - 3;
                        picture(lit, (i, j) => weigh(i, j) * (p > 0 && p < 1 ? 0.45 + 0.9 * bump(focus - j, 0.8) : 1), ease(p * 3.2));
                        words(20, lit);
                        words(-20, ease(p * 6 - 1.6) * lit);
                    },
                    learn(q, beat, lit) {
                        const [k, f] = [Math.floor(beat), beat % 1];
                        picture(lit, (i, j) => mix(0.42, weigh(i, j), ease(q * 1.1)), 1);
                        words(20, lit);
                        words(-20, lit);
                        // Wrong guesses at the top send the error down every connection together
                        const down = clamp((f - 0.35) / 0.4);
                        const wrong = lit * ease((f - 0.15) * 6) * (1 - ease((f - 0.8) / 0.2));
                        if (wrong > 0.02) red(() => (k < 5 ? [1, 4, 2, 5, 0].slice(k) : [k * 5 % 6]).forEach(j => {
                            shape(square(at(j), -20, 3.6), wrong);
                            if (down > 0) range(6, i => line([[at(j), -19], part([at(j), -19], [at(i), 19], down)], wrong, 0.6));
                        }));
                    }
                };
            })();

            // Generation: a picture out of noise; training adds the noise, and practises removing it
            const generative = (() => {
                const star = (x, y, r, dots) => range(dots, k => {
                    const angle = k / dots * TURN;
                    return [x + r * Math.cos(angle) ** 3, y + r * Math.sin(angle) ** 3];
                });
                const picture = [...star(-7, 3, 22, 28), ...star(-7, 3, 11, 12), ...star(28, -14, 10, 12)];
                const spot = ([x, y], n, blur) => [mix(x, noise(n) * 88, blur), mix(y, noise(n + 200) * 48, blur)];
                return {
                    use(p, lit) {
                        const blur = 1 - ease(p * 1.3);
                        picture.forEach((place, n) => dot(...spot(place, n, blur), lit * (1 - 0.6 * blur), 1.2));
                    },
                    learn(q, beat, lit) {
                        const [k, f] = [Math.floor(beat), beat % 1];
                        const left = round => [0, 0.55, 0.36, 0.2, 0.1][round] ?? 0.05; // the noise it fails to remove
                        const back = ease((f - 0.48) / 0.42);
                        const blur = f < 0.48 ? mix(left(k), 1, ease(f / 0.4)) : mix(1, left(k + 1), back);
                        const wrong = clamp(f < 0.48 ? left(k) * 4 * (1 - ease(f / 0.2)) : left(k + 1) * 4 * back);
                        picture.forEach((place, n) => {
                            const [x, y] = spot(place, n, blur);
                            dot(x, y, lit * (1 - 0.6 * blur), 1.2);
                            if (wrong > 0.03) red(() => dot(x, y, lit * wrong, 1.25));
                        });
                    }
                };
            })();

            // Vision transformer: an image cut into patches, read like words by one summary token
            const vit = (() => {
                const tones = [0.15, 0.15, 0.9, 0.3, 0.75, 0.3, 0.75, 1, 0.75];
                const place = n => n * 10.4 - 41.6;
                const top = -18;
                const tile = (x, y, s, tone, lit) => { shape(square(x, y, s), lit, 0.15 + tone * 0.8); line(square(x, y, s), lit, 0.8); };
                const attend = (n, reach, lit, strength) => line([[place(n), 10], part([place(n), 10], [0, top + 5], reach)], lit, strength, 1.4);
                return {
                    use(p, lit) {
                        const apart = ease(p * 4);
                        const flat = ease((p - 0.3) * 3.4);
                        const linked = ease((p - 0.62) * 4);
                        const grid = 13 + apart * 3.5;
                        tones.forEach((tone, n) => {
                            tile(mix((n % 3 - 1) * grid, place(n), flat), mix((Math.floor(n / 3) - 1) * grid, 15, flat), mix(6.5, 4.3, flat), tone, lit);
                            if (linked > 0) attend(n, linked, lit, tone * 1.3);
                        });
                        if (linked > 0) shape(diamond(0, top, 5 * ease(linked * 2)), lit);
                    },
                    learn(q, beat, lit) {
                        const f = beat % 1;
                        tones.forEach((tone, n) => {
                            tile(place(n), 15, 4.3, tone, lit);
                            attend(n, 1, lit, mix(0.55, tone * 1.3, ease(q * 1.1)));
                        });
                        shape(diamond(0, top, 5), lit);
                        const wrong = ease((f - 0.15) * 6) * (1 - ease((f - 0.8) / 0.2)) * (1 - 0.5 * q) * lit;
                        if (wrong < 0.02) return;
                        const down = clamp((f - 0.35) / 0.4);
                        red(() => {
                            shape(diamond(0, top, 6.2), wrong);
                            if (down > 0) tones.forEach((_, n) => line([[0, top + 5], part([0, top + 5], [place(n), 10], down)], wrong, 1, 1.5));
                        });
                    }
                };
            })();

            // Agent: plans, uses tools, checks; training is trial and error, and what works is kept
            const agent = (() => {
                const tools = [[-35, -14], [35, -14], [-35, 15], [35, 15]];
                const ends = ([x, y]) => [[Math.sign(x) * 13, Math.sign(y) * 4], [x - Math.sign(x) * 10, y - Math.sign(y) * 3]];
                const icons = [
                    [arc(-1.5, -1.5, 5), [[2.2, 2.2], [7, 7]]], // search
                    [[[-3, -5], [-8, 0], [-3, 5]], [[3, -5], [8, 0], [3, 5]]], // code
                    [square(0, 0, 6, 8), [[-3, -3], [3, -3]], [[-3, 2], [3, 2]]], // documents
                    [[[-7, 0], [-2, 5], [7, -6]]] // check
                ];
                const icon = (n, lit) => icons[n].forEach(points => line(points.map(([x, y]) => [tools[n][0] + x, tools[n][1] + y]), lit, 1.4, 1.6));
                const robot = (lit, busy) => {
                    line(square(0, 0.5, 11, 8.5), lit, 1.4, 1.8);
                    line([[0, -8], [0, -15]], lit, 1.2);
                    dot(0, -16, lit, 1.5 + busy * 0.8 * lit);
                    dot(-4.5, 0, lit, 1.5);
                    dot(4.5, 0, lit, 1.5);
                };
                const tries = [[2, false], [0, true], [3, false], [1, true], [2, true], [3, true]];
                return {
                    use(p, lit) {
                        const [turn, f] = rounds(p, 4);
                        const out = p < 1 ? Math.sin(f * Math.PI) : 0;
                        tools.forEach((tool, n) => {
                            const used = (n < turn || p >= 1 ? 1 : n === turn ? ease(f * 2.4) : 0) * lit;
                            const [from, to] = ends(tool);
                            line([from, to], used, 1.1);
                            icon(n, used);
                            if (n === turn && out > 0.02 && lit > 0) dot(...part(from, to, out), lit, 1.8);
                        });
                        robot(lit, out);
                    },
                    learn(q, beat, lit) {
                        const [turn, f] = [Math.floor(beat), beat % 1];
                        // Once everything has worked, it goes on practising
                        const [tried, worked] = tries[turn] ?? [turn % 4, true];
                        const judged = lit * ease((f - 0.42) * 6) * (1 - ease((f - 0.85) / 0.15));
                        tools.forEach((tool, n) => {
                            const kept = tries.some(([m, good], k) => m === n && good && (k < turn || (k === turn && f > 0.6)));
                            const [from, to] = ends(tool);
                            const sure = kept ? lit : beat ? 0 : lit * q;
                            line([from, to], sure, kept ? 1.4 : 0.9, kept ? 1.8 : 1.1);
                            icon(n, sure);
                            if (n !== tried || !beat) return;
                            const signal = () => {
                                if (judged > 0.02) { line([from, to], judged, 1.3, 1.8); icon(n, judged); }
                                dot(...part(from, to, Math.sin(f * Math.PI)), lit, 1.9);
                            };
                            if (f > 0.45 && !worked) red(signal); else signal();
                        });
                        robot(lit, Math.sin(f * Math.PI));
                        if (!worked && judged > 0.02) red(() => dot(0, -16, judged, 2.4));
                    }
                };
            })();

            const eras = [linear, ann, cnn, rnn, lstm, seq2seq, transformer, generative, vit, agent];
            const BIG = 1.4; // the model under the light
            const wide = 96 * BIG + 16; // and the room it takes
            // The others share what is left, or keep their size and slide when it is too little
            const share = (W - wide) / (eras.length - 1);
            const room = share < 111 ? 128 : share;
            const usual = Math.min(1.15, room / 111);
            const total = room * (eras.length - 1) + wide;
            const spare = Math.max(0, total - W);
            const RAIL = 84;

            const EVERY = 4.2; // at each model
            const FORGET = 1.4; // from working to untrained
            const ROUND = 1.4; // one round of training; it knows its job after five
            const LAST = 10; // the light waits while the final model trains
            const BACK = 5; // and then travels back
            const end = eras.length * EVERY;
            const loop = end + LAST + BACK;

            // Where the light is, counted in models
            const light = now => {
                if (now >= end) return (eras.length - 1) * (1 - ease((now - end - LAST) / (BACK - 0.2)));
                const step = Math.floor(now / EVERY);
                return step ? step - 1 + ease((now - step * EVERY) / 0.7) : 0;
            };

            const train = (model, age, lit) => {
                const beat = Math.max(0, age - FORGET) / ROUND;
                model.learn(beat ? clamp(beat / 5) : 1 - ease((age - 0.45) / (FORGET - 0.45)), beat, lit);
            };

            const scene = t => {
                const now = t % loop;
                const g = light(now);
                const near = eras.map((_, n) => Math.max(0, 1 - Math.abs(g - n)));
                let edge = 0;
                const places = near.map(k => { const w = mix(room, wide, k); edge += w; return edge - w / 2; });
                const left = Math.min(eras.length - 2, Math.floor(g));
                const at = mix(places[left], places[left + 1], g - left);
                // Slides along with the light, keeping the models just behind it in view
                const camera = Math.min(spare, Math.max(0, at - W * 0.72));

                line([[places[0] - camera, RAIL], [places.at(-1) - camera, RAIL]], 0, 0.8);
                if (g > 0) line([[places[0] - camera, RAIL], [at - camera, RAIL]], 1, 1, 1.8);

                const plain = radius;
                eras.forEach((model, n) => {
                    const x = places[n] - camera;
                    // Out when the light arrives, gone once it has passed on the way back
                    const here = ease((g - n + 0.7) / 0.5);
                    const shown = here * (spare ? ease((Math.min(x, W - x) + room * 0.1) / (room * 0.5)) : 1);
                    if (shown <= 0) return;
                    const size = mix(usual, BIG, near[n]) * mix(0.6, 1, here);
                    const lit = mix(0.75, 1, near[n]);
                    const working = now - n * EVERY - (n ? 0.45 : 0);
                    const training = now - (n + 1) * EVERY - 0.1;

                    radius = 2;
                    ctx.save();
                    ctx.translate(x, RAIL - 9 - 26 * size); // standing on the track
                    ctx.scale(size, size);
                    // The first model is still training when the light comes back to it
                    const again = n === 0 && t > loop ? 1 - ease(now / 0.5) : 0;
                    const swap = ease(training / 0.5);
                    if (again > 0) { present = shown * again; train(model, training + loop, lit); }
                    if (swap < 1) { present = shown * (1 - swap) * (1 - again); model.use(clamp(working / (EVERY - 0.7)), lit); }
                    if (swap > 0) { present = shown * swap; train(model, training, lit); }
                    ctx.restore();
                    radius = plain;
                    present = shown;
                    dot(x, RAIL, 1, 1.7);
                    // Turns for as long as the model is training
                    if (swap > 0) line(arc(x, RAIL, mix(5.5, 7.4, near[n]), t * 3, t * 3 + TURN * 0.4), 1, 1.1, 1.5);
                });
                present = 1;
                dot(at - camera, RAIL, 1, 2.6);
            };
            scene.still = end + LAST - 0.4; // every model out
            return scene;
        },

        // One recurrent network acting out, in turn, the reasons it fails
        about() {
            const count = Math.max(5, Math.floor(W / 84));
            const gap = (W - 48) / (count - 1);
            const MID = 54;
            const cells = Array.from({ length: count }, (_, n) => 22 + n * gap);
            const end = cells[count - 1];
            const EVERY = 4;
            const blob = (x, r, lit = 1) => dot(x, MID, lit, r / radius);

            const reasons = [
                // Each state waits for the one before it
                [false, p => {
                    const head = p / 0.92 * count;
                    cells.forEach((x, n) => {
                        const active = head >= n && head < n + 1;
                        ring(x, MID, active ? 13 : 11.5, active ? 1 : 0);
                        if (active) { blob(x, 5); line([[x, 88], [x, MID + 14]], 1); dot(x, 88, 1, 1.4); }
                        // Still waiting
                        if (head < n) for (let k = -1; k <= 1; k++) dot(x + k * 6, MID - 24, 0, 0.7 + 0.5 * bump(p * 24 % 3 - 1 - k, 0.7));
                    });
                }],
                // What the first word said is diluted at every step
                [false, p => {
                    const head = p / 0.8 * (count - 1);
                    line([[cells[0], 88], [cells[0], MID + 14]], 1);
                    dot(cells[0], 88, 1, 1.6);
                    cells.forEach((x, n) => {
                        const kept = 0.68 ** n;
                        const here = ease((head - n + 0.3) * 3);
                        ring(x, MID, 11.5, here * kept);
                        if (here > 0) blob(x, 9 * kept * here, Math.max(0.35, kept));
                    });
                    const n = Math.min(count - 2, Math.floor(head));
                    const k = head - n;
                    if (k < 1) dot(cells[n] + 13 + k * (gap - 26), MID, 1, 2.6 * 0.68 ** head + 0.3);
                }],
                // The gradient shrinks with every hop back
                [false, p => {
                    const head = p / 0.8 * (count - 1);
                    cells.forEach((x, n) => {
                        const hop = count - 1 - n;
                        const left = 0.66 ** hop;
                        ring(x, MID, 11.5, ease((head - hop + 0.2) * 4) * left);
                        if (head >= hop) blob(x, 8 * left);
                    });
                    for (let hop = 0; hop < count - 1 && head > hop; hop++) {
                        const left = 0.7 ** hop;
                        hopBack(cells[count - 1 - hop], cells[count - 2 - hop], MID, 5 + 27 * left, clamp(head - hop), left);
                    }
                }],
                // Or it grows with every hop, until training breaks
                [true, (p, t) => {
                    const head = p / 0.8 * (count - 1);
                    cells.forEach((x, n) => {
                        const hop = count - 1 - n;
                        const grown = hop / (count - 1);
                        const on = head >= hop ? 1 : 0;
                        const shake = on * grown * 3.2;
                        const sx = x + Math.sin(t * 41 + n) * shake;
                        ring(sx, MID + Math.cos(t * 37 + n * 2) * shake, 11.5 + on * grown * 7, on * (0.35 + grown * 0.65), 0.95 + on * grown * 0.6);
                        if (on) blob(sx, 1.5 + grown * 11);
                    });
                    for (let hop = 0; hop < count - 1 && head > hop; hop++) {
                        const grown = (hop + 1) / (count - 1);
                        hopBack(cells[count - 1 - hop], cells[count - 2 - hop], MID, 6 + 30 * grown, clamp(head - hop), 0.3 + 0.7 * grown);
                    }
                }],
                // The whole sequence has to fit in the last state
                [false, (p, t) => {
                    let arrived = 0;
                    cells.forEach((x, n) => {
                        if (n === count - 1) return;
                        const k = ease((p - 0.05 - (count - 1 - n) / count * 0.3) / 0.35);
                        ring(x, MID, 11.5, 1 - k);
                        if (k < 1) blob(mix(x, end, k), 4.5); else arrived++;
                    });
                    const full = arrived / (count - 1);
                    const strain = full > 0.6 ? (full - 0.6) * 4 : 0;
                    ring(end + Math.sin(t * 40) * strain, MID, 11.5 + full * 3, 1, 1 + full * 0.3);
                    blob(end, 3 + full * 9);
                    // What does not fit is lost
                    accent = bad;
                    if (p > 0.62) for (let k = 0; k < 7; k++) {
                        const fall = ((p - 0.62) * 3.2 + k / 7) % 1;
                        dot(end + (k - 3) * (5 + fall * 5), MID + 16 + fall * 26, 1, 1.3 * (1 - fall));
                    }
                }]
            ];

            return t => {
                const n = Math.floor(t / EVERY) % reasons.length;
                const p = t % EVERY / EVERY;
                const [broken, act] = reasons[n];
                cells.forEach((x, c) => {
                    line([[x, 88], [x, MID + 13]]);
                    dot(x, 88, 0, 1.2);
                    if (c === count - 1) return;
                    const beads = Math.max(3, Math.round((gap - 28) / 8));
                    line([[x + 13, MID], [x + gap - 13, MID]]);
                    for (let k = 0; k < beads; k++) dot(x + mix(13, gap - 13, (k + 0.5) / beads), MID, 0, 0.75);
                });
                if (broken) accent = bad;
                present = ease(p / 0.05) * (1 - ease((p - 0.93) / 0.07));
                act(p, t);
                present = 1;
            };
        },

        // Underfitting and overfitting. One model is fitted to noisy points: too stiff at first,
        // then about right, then so flexible that it learns the noise and misses new points.
        // The fits are real: a smoothing spline, from a straight line to one through every point.
        skills() {
            const plot = W > 900 ? 190 : 0; // room for the error chart
            const field = W - plot;
            let seed = 11;
            const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
            const truth = x => 46 + 21 * Math.sin(x / 52);
            // Noise spread evenly over its range, so few points are as noisy as many
            const NOISE = 38;
            let drawn = 0;
            const sample = x => [x, truth(x) + ((++drawn * 0.618) % 1 - 0.5) * NOISE];
            const count = Math.max(12, Math.round(field / 21));
            const gap = (field - 16) / (count - 1);
            const seen = Array.from({ length: count }, (_, n) => sample(8 + (n + (n && n < count - 1 ? (random() - 0.5) * 0.8 : 0)) * gap));
            const unseen = Array.from({ length: Math.floor(count / 2) }, (_, n) => sample(8 + (n * 2 + 0.5 + random() * 0.4) * gap));

            // Smoothing spline (Reinsch): returns its height and bend at every point it was given
            const steps = seen.slice(1).map(([x], n) => x - seen[n][0]);
            const inner = count - 2;
            const second = Array.from({ length: inner }, (_, j) => [[j, 1 / steps[j]], [j + 1, -1 / steps[j] - 1 / steps[j + 1]], [j + 2, 1 / steps[j + 1]]]);
            function fit(stiffness) {
                const rows = second.map((a, i) => {
                    const cells = new Array(inner + 1).fill(0);
                    for (let j = Math.max(0, i - 2); j <= Math.min(inner - 1, i + 2); j++) {
                        for (const [p, u] of a) for (const [q, v] of second[j]) if (p === q) cells[j] += stiffness * u * v;
                    }
                    cells[i] += (steps[i] + steps[i + 1]) / 3;
                    if (i) cells[i - 1] += steps[i] / 6;
                    if (i < inner - 1) cells[i + 1] += steps[i + 1] / 6;
                    cells[inner] = a.reduce((sum, [p, u]) => sum + u * seen[p][1], 0);
                    return cells;
                });
                // Only two cells either side of the diagonal are ever filled
                for (let i = 0; i < inner; i++) for (let k = i + 1; k <= Math.min(inner - 1, i + 2); k++) {
                    const share = rows[k][i] / rows[i][i];
                    for (let j = i; j <= Math.min(inner - 1, i + 2); j++) rows[k][j] -= share * rows[i][j];
                    rows[k][inner] -= share * rows[i][inner];
                }
                const bend = new Array(count).fill(0);
                for (let i = inner - 1; i >= 0; i--) {
                    let sum = rows[i][inner];
                    for (let j = i + 1; j <= Math.min(inner - 1, i + 2); j++) sum -= rows[i][j] * bend[j + 1];
                    bend[i + 1] = sum / rows[i][i];
                }
                const height = seen.map(([, y]) => y);
                second.forEach((a, j) => a.forEach(([p, u]) => { height[p] -= stiffness * u * bend[j + 1]; }));
                return x => {
                    let n = 0;
                    while (n < count - 2 && x > seen[n + 1][0]) n++;
                    const b = (x - seen[n][0]) / steps[n];
                    const a = 1 - b;
                    return a * height[n] + b * height[n + 1] + ((a ** 3 - a) * bend[n] + (b ** 3 - b) * bend[n + 1]) * steps[n] ** 2 / 6;
                };
            }

            const LEVELS = 40;
            const xs = Array.from({ length: Math.round((field - 16) / 3) + 1 }, (_, k, n = Math.round((field - 16) / 3)) => 8 + k / n * (field - 16));
            const spread = misses => misses.reduce((sum, d) => sum + d * d, 0) / misses.length;
            const fits = Array.from({ length: LEVELS }, (_, k) => {
                const f = fit(k === LEVELS - 1 ? 0 : 10 ** (9.5 - k / (LEVELS - 1) * 8));
                return {
                    curve: xs.map(f), onSeen: seen.map(([x]) => f(x)), onUnseen: unseen.map(([x]) => f(x)),
                    seenError: Math.sqrt(spread(seen.map(([x, y]) => f(x) - y))),
                    // What to expect on any new point: distance from the truth, plus the noise
                    unseenError: Math.sqrt(spread(xs.map(x => f(x) - truth(x))) + NOISE ** 2 / 12)
                };
            });
            const last = LEVELS - 1;
            const best = fits.reduce((b, f, k) => (f.unseenError < fits[b].unseenError ? k : b), 0);

            // [seconds, flexibility at the end]: hold, bend, hold, bend...
            const plan = [[2.6, 0], [2.2, best], [2.6, best], [2.4, last], [3.8, last], [1.8, best], [1.6, best], [1.6, 0]];
            const loop = plan.reduce((sum, [length]) => sum + length, 0);
            // Bends anything near the top or bottom edge gently back into view
            const inside = y => {
                const off = Math.abs(y - 46);
                return off < 34 ? y : 46 + Math.sign(y - 46) * (34 + 8 * Math.tanh((off - 34) / 8));
            };

            const scene = t => {
                let now = t % loop;
                let from = 0;
                let level = 0;
                for (const [length, to] of plan) {
                    if (now < length) { level = mix(from, to, ease(now / length)); break; }
                    now -= length;
                    from = to;
                }
                const k = Math.min(last - 1, Math.floor(level));
                const part = level - k;
                const between = (key, n) => mix(fits[k][key][n], fits[k + 1][key][n], part);
                const wrong = level < best ? ease((best - level) / best * 1.6 - 0.3) : ease((level - best) / (last - best) * 1.6 - 0.3);

                // How far each point is from the model, in red once it is a real miss
                const miss = ([x, y], at) => {
                    const off = Math.abs(at - y);
                    line([[x, inside(y)], [x, inside(at)]], 0, 1.2);
                    accent = bad;
                    line([[x, inside(y)], [x, inside(at)]], ease((off - 7) / 9) * wrong, off > 7 ? 1 : 0, 1.4);
                    accent = normal;
                };
                seen.forEach((p, n) => miss(p, between('onSeen', n)));
                unseen.forEach((p, n) => miss(p, between('onUnseen', n)));

                const curve = xs.map((x, n) => [x, inside(between('curve', n))]);
                line(curve, 1, 1.3 * (1 - wrong), 2.4);
                accent = bad;
                line(curve, 1, 1.3 * wrong, 2.4);
                accent = normal;

                // Points it learns from are solid; new ones are open
                seen.forEach(([x, y], n) => dot(x, inside(y), 0.25 + 0.75 * (1 - ease(Math.abs(between('onSeen', n) - y) / 7)), 1.35));
                unseen.forEach(([x, y]) => {
                    const open = Array.from({ length: 13 }, (_, c) => [x + Math.cos(c / 12 * TURN) * radius * 1.7, inside(y) + Math.sin(c / 12 * TURN) * radius * 1.7]);
                    line(open, 0, 3, 1.3);
                });

                // Error on the points it learned from keeps falling; on new points it turns back up
                if (!plot) return;
                const x0 = field + 26;
                const across = v => x0 + 8 + v / last * (plot - 44);
                const most = Math.max(...fits.map(f => Math.max(f.seenError, f.unseenError)));
                const up = v => 84 - v / most * 70;
                line([[x0, 6], [x0, 88], [W - 4, 88]]);
                line([[across(best), 10], [across(best), 88]], 0, 0.7);
                line(fits.map((f, n) => [across(n), up(f.seenError)]), 0, 1.8, 1.5);
                line(fits.map((f, n) => [across(n), up(f.unseenError)]), 0.55, 1.2, 1.5);
                const [x, a, b] = [across(level), ...['seenError', 'unseenError'].map(key => up(mix(fits[k][key], fits[k + 1][key], part)))];
                line([[x, a], [x, b]], 0, 1.4);
                dot(x, a, 0.3, 1.5);
                dot(x, b, 1, 2 * (1 - wrong));
                accent = bad;
                dot(x, b, 1, 2 * wrong);
                accent = normal;
            };
            scene.still = 12; // memorising the noise
            return scene;
        },

        // A seq2seq model and its limits. Words are shapes: the encoder packs them into z,
        // which never grows, and the decoder has nothing but z to write from.
        certifications() {
            const roomy = canvas.clientHeight >= 56;
            const MID = 50;
            const IN = 83;
            const OUT = 13;
            const mid = W / 2;
            const half = roomy ? 14 : 16; // half the width of z
            const top = roomy ? 22 : 30;
            const bottom = 78;
            const size = Math.max(6.2, Math.min(7.4, unit(2.8)));
            const room = roomy ? 4 : 3; // how many words z can hold
            const side = mid - 16 - half - 32;
            const count = Math.max(room + 1, Math.floor(side / 50) + 1);
            const gap = side / (count - 1);
            const encoder = Array.from({ length: count }, (_, n) => 16 + n * gap);
            const decoder = Array.from({ length: count }, (_, n) => mid + half + 32 + n * gap);
            const slot = s => top + (bottom - top) * (s + 0.5) / room;

            const polygon = (corners, turn = 0, inner = 1) => Array.from({ length: corners }, (_, k) => {
                const angle = turn + k / corners * TURN;
                const r = k % 2 ? inner : 1;
                return [Math.sin(angle) * r, -Math.cos(angle) * r];
            });
            const shapes = [polygon(20), polygon(3), polygon(4, TURN / 8), polygon(10, 0, 0.42), polygon(4), polygon(8, TURN / 8, 0.38), polygon(6)];
            function word(n, x, y, lit = 1, grow = 1) {
                ctx.beginPath();
                shapes[n % shapes.length].forEach(([px, py]) => ctx.lineTo(x + px * size * grow, y + py * size * grow));
                ctx.closePath();
                if (lit < 1) { ctx.globalAlpha = 0.5 * present * (1 - lit); ctx.fillStyle = muted; ctx.fill(); }
                if (lit > 0) { ctx.globalAlpha = present * lit; ctx.fillStyle = accent; ctx.fill(); }
            }
            const glow = (x, lit) => { if (lit > 0.02) ring(x, MID, 11.5, lit, 0.95 + lit * 0.2); };
            const wrongly = drawing => { accent = bad; drawing(); accent = normal; };
            const missing = (x, y, lit) => lit > 0.02 && wrongly(() => ring(x, y, size - 0.5, lit, 0.7, 9));
            const vessel = (lit, shake = 0) => {
                const x = mid + shake;
                line([[x - half, top], [x + half, top], [x + half, bottom], [x - half, bottom], [x - half, top]], lit, 1.3, 1.6);
            };
            const holding = (lit = 1) => { for (let s = 0; s < room; s++) word(count - 1 - s, mid, slot(s), lit); };
            // What the decoder writes is also what it reads next
            const feedback = (n, lit) => n < count - 1 && line([[decoder[n] + size + 2, OUT + 3], [decoder[n + 1] - 9, MID - 11]], lit);
            const write = (n, lit) => {
                glow(decoder[n], lit);
                line([[decoder[n], MID - 13], [decoder[n], OUT + size + 3]], lit);
                feedback(n, lit);
            };

            // A sentence of `words` words read into z, then written back out of it
            function translate(words, reading, writing) {
                const each = reading / words;
                const first = count - words;
                const leaves = i => 0.2 + i * each + 0.3;
                const arrives = i => leaves(i) + (words - i) * each * 0.35 + 0.2;
                const begins = arrives(words - 1) + 0.5;
                const lost = Math.max(0, words - room);
                const act = (now, t) => {
                    const forced = lost ? clamp((now - arrives(room)) / 0.3) * (1 - ease((now - begins + 0.2) / 0.4)) : 0;
                    vessel(ease((now - arrives(0)) / 0.3) * (1 - forced), Math.sin(t * 42) * 1.3 * forced);
                    if (forced > 0) wrongly(() => vessel(forced, Math.sin(t * 42) * 1.3));
                    for (let i = 0; i < words; i++) {
                        const n = first + i;
                        const x = encoder[n];
                        const up = ease((now - leaves(i) + 0.3) / 0.3);
                        if (up <= 0) continue;
                        glow(x, bump(now - leaves(i), 0.3));
                        word(n, x, IN, up);
                        const along = clamp((now - leaves(i)) / (arrives(i) - leaves(i)));
                        if (along < 1) { word(n, mix(x, mid - half, along), mix(IN, MID, up)); continue; }
                        // Every later word pushes this one further down, and in the end out
                        let place = 0;
                        for (let j = i + 1; j < words; j++) place += ease((now - arrives(j)) / 0.2);
                        const settled = ease((now - arrives(i)) / 0.2);
                        const sx = mix(mid - half, mid, settled);
                        const sy = mix(MID, slot(Math.min(place, room - 1)), settled);
                        if (place <= room - 1) { word(n, sx, sy); continue; }
                        const fall = clamp((now - arrives(i + room)) / 0.8);
                        if (fall < 1) wrongly(() => word(n, sx + Math.sin(n * 2.4) * 16 * fall, sy + 30 * fall * fall, 1 - fall, 1 - fall * 0.3));
                    }
                    for (let k = 0; k < words; k++) {
                        const age = now - begins - k * writing / words;
                        if (age <= 0) break;
                        const lit = ease(age / 0.25);
                        if (k < lost) {
                            wrongly(() => write(k, lit * 0.85));
                            missing(decoder[k], OUT, lit);
                        } else {
                            write(k, lit);
                            word(first + k, decoder[k], mix(MID, OUT, lit), lit);
                        }
                    }
                };
                return [begins + writing + 1.3, act];
            }

            const forgotten = count - room;
            const looks = Math.min(forgotten, 5);
            const EVERY = Math.max(0.9, 2.4 / looks);

            const acts = [
                // A short sentence fits in z and comes out whole
                translate(room - 1, 1.1, 1),
                // A long one does not: z stays the same size, so the early words are lost
                translate(count, 3, 2.4),
                // The decoder cannot look back at the word it needs: z is in the way
                [looks * EVERY + 0.8, now => {
                    vessel(1);
                    holding();
                    for (let k = 0; k < looks; k++) {
                        const age = (now - 0.3 - k * EVERY) * 0.9 / EVERY;
                        if (age <= 0) break;
                        const n = Math.round(k * (forgotten - 1) / Math.max(1, looks - 1));
                        const fade = 1 - ease((age - 0.75) / 0.35);
                        const reach = ease(age / 0.45);
                        const from = decoder[n];
                        const to = mid + half + 4;
                        const at = s => [
                            (1 - s) ** 2 * from + 2 * s * (1 - s) * mix(to, from, 0.4) + s * s * to,
                            (1 - s) ** 2 * (MID + 13) + 2 * s * (1 - s) * 104 + s * s * 68
                        ];
                        if (fade <= 0) continue;
                        glow(from, fade);
                        word(n, encoder[n], IN, fade, 1 + 0.35 * fade);
                        const path = Array.from({ length: 21 }, (_, s) => at(s / 20 * reach));
                        const stopped = ease((age - 0.4) / 0.12);
                        line(path, 1, 1.2 * fade * (1 - stopped));
                        if (reach < 1) dot(...at(reach), 1, 1.6);
                        wrongly(() => {
                            line(path, 1, 1.2 * fade * stopped);
                            line([[mid + half, top], [mid + half, bottom]], 1, 1.4 * fade * stopped, 3.2);
                        });
                        missing(from, OUT, stopped * fade);
                    }
                }],
                // One wrong word is fed back in, and everything after it goes wrong too
                [5, (now, t) => {
                    const slip = Math.max(1, Math.min(room, Math.floor(count * 0.35)));
                    vessel(1);
                    holding();
                    for (let k = 0; k < count; k++) {
                        const lit = ease((now - 0.3 - k * 3 / count) / 0.25);
                        if (lit <= 0) break;
                        if (k < slip) { write(k, lit); word(forgotten + k, decoder[k], mix(MID, OUT, lit), lit); continue; }
                        const worse = (k - slip + 1) / (count - slip);
                        wrongly(() => {
                            write(k, lit);
                            word(forgotten + k * 3 + 1, decoder[k] + Math.sin(t * 38 + k) * worse * 1.8, mix(MID, OUT, lit), lit);
                        });
                    }
                }],
                // Learning has to come back the same long way, and hardly reaches the first words
                [4.8, now => {
                    const hops = count * 2 - 1;
                    const head = (now - 0.2) / 3.4 * hops;
                    const left = hop => 0.07 ** (hop / hops);
                    decoder.forEach((x, n) => glow(x, ease((head - (count - 1 - n) + 0.3) * 3) * left(count - 1 - n)));
                    encoder.forEach((x, n) => {
                        const hop = hops - n;
                        const lit = ease((head - hop + 0.3) * 3) * left(hop);
                        glow(x, lit);
                        if (lit > 0.02) word(n, x, IN, lit);
                    });
                    for (let hop = 0; hop < hops && head > hop; hop++) {
                        const part = clamp(head - hop);
                        const strength = left(hop);
                        if (hop === count - 1) {
                            // Through z
                            line([[decoder[0] - 13, MID], [mix(decoder[0] - 13, encoder[count - 1] + 13, part), MID]], 1, 1.25 * strength);
                            vessel(part * strength);
                            continue;
                        }
                        const chain = hop < count - 1 ? decoder : encoder;
                        const n = hop < count - 1 ? count - 1 - hop : hops - hop;
                        hopBack(chain[n], chain[n - 1], MID, 5 + 20 * strength, part, strength);
                    }
                }]
            ];
            const starts = acts.map((_, k) => acts.slice(0, k).reduce((sum, [length]) => sum + length, 0));
            const loop = starts.at(-1) + acts.at(-1)[0];

            const scene = t => {
                const now = t % loop;
                const n = starts.filter(s => s <= now).length - 1;
                const [length, act] = acts[n];
                const age = now - starts[n];

                [encoder, decoder].forEach(chain => chain.forEach((x, k) => {
                    ring(x, MID, 11.5);
                    if (k < count - 1) line([[x + 13, MID], [x + gap - 13, MID]]);
                }));
                encoder.forEach((x, k) => {
                    line([[x, IN - size - 2], [x, MID + 13]]);
                    word(k, x, IN, 0);
                });
                line([[encoder[count - 1] + 13, MID], [mid - half, MID]]);
                line([[mid + half, MID], [decoder[0] - 13, MID]]);
                vessel(0);
                text('z', mid, roomy ? 10 : 14, { lit: 1, size: unit(roomy ? 17 : 11), style: 'italic' });

                present = ease(age / 0.25) * (1 - ease((age - length + 0.3) / 0.3));
                act(age, t);
                present = 1;
            };
            scene.still = starts[2] - 0.8; // the long sentence, with its early words missing
            return scene;
        },

        // Training a recurrent network: forward through time, back through time (BPTT),
        // then a gradient descent step. It nears the optimum, swings around it without
        // settling, and then the steps overshoot and the loss gets worse again.
        research() {
            const plot = W > 900 ? 190 : 0; // room for the loss chart
            const chain = W - Math.min(W * 0.42, 320) - plot;
            const count = Math.max(4, Math.floor(chain / 84));
            const gap = (chain - 34) / (count - 1);
            const MID = 54;
            const cells = Array.from({ length: count }, (_, n) => 16 + n * gap);
            const last = cells[count - 1];

            const left = chain + 26;
            const span = W - plot - left - 6;
            const bowl = u => [left + u * span, 86 - 72 * ((u - 0.5) / 0.5) ** 2];
            const ball = u => { const [x, y] = bowl(u); return [x, y - 5]; };
            const curve = Array.from({ length: Math.round(span / 5) + 1 }, (_, k, n = Math.round(span / 5)) => bowl(k / n));

            // Where each step lands, and how long the iteration takes
            const weights = [0.03, 0.2, 0.33, 0.43, 0.55, 0.455, 0.54, 0.465, 0.535, 0.46, 0.56, 0.41, 0.64, 0.29, 0.8, 0.07];
            const lengths = [3.2, 2.7, 2.2, 1.6, 1.2, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.2, 1.3, 1.5];
            const starts = lengths.map((_, k) => lengths.slice(0, k).reduce((a, b) => a + b, 0));
            const loop = starts.at(-1) + lengths.at(-1) + 1.6;
            const STUCK = 3;
            const WORSE = 10;
            const roomy = canvas.clientHeight >= 56;

            return t => {
                const now = t % loop;
                const step = starts.filter(s => s <= now).length - 1;
                // Every iteration plays the same phases, whatever its length
                const phase = Math.min(2.5, (now - starts[step]) / lengths[step] * 2.5);
                const leaving = 1 - ease((now - loop + 0.6) / 0.5);
                const moved = ease((phase - 1.95) / 0.45);
                const u = mix(weights[step], weights[step + 1], moved);
                const [bx, by] = ball(u);
                const mood = step + (moved > 0.5 ? 1 : 0);
                if (mood >= WORSE) accent = bad;

                // Forward runs 0 to 0.95; the gradient returns from 1.05 to 1.95
                const forward = phase / 0.85 * count;
                const settle = 1 - ease((phase - 1.0) / 0.35);
                const backward = (phase - 1.15) / 0.8 * (count - 1);
                const after = 1 - ease((phase - 2.05) / 0.35);
                const reached = ease((phase - 0.85) / 0.15);

                // The last state feeds the loss
                const feed = k => [mix(last + 13, bx - 5, k), mix(MID, by, ease(k))];
                const wire = reach => Array.from({ length: 17 }, (_, k) => feed(k / 16 * reach));
                line(wire(1), 0, leaving);
                if (reached > 0) line(wire(reached), 1, settle * leaving);
                const back = clamp((phase - 1.02) / 0.15);
                if (back > 0 && back < 1) dot(...feed(1 - back), 1, 1.6);

                cells.forEach((x, n) => {
                    const lit = ease((forward - n) * 2) * settle;
                    line([[x, 88], [x, MID + 13]], lit);
                    dot(x, 88, lit, 1.2);
                    if (n === count - 1) return;
                    const beads = Math.max(3, Math.round((gap - 28) / 8));
                    line([[x + 13, MID], [x + gap - 13, MID]], lit);
                    for (let k = 0; k < beads; k++) {
                        const at = (k + 0.5) / beads;
                        dot(x + mix(13, gap - 13, at), MID, clamp((forward - n - 0.3 - at * 0.7) * 6) * settle, 0.8);
                    }
                });

                const strength = hop => Math.max(0.28, 0.86 ** hop);
                for (let hop = 0; hop < count - 1 && backward > hop; hop++) {
                    hopBack(cells[count - 1 - hop], cells[count - 2 - hop], MID, 15 + 15 * strength(hop), clamp(backward - hop), strength(hop) * after);
                }

                cells.forEach((x, n) => {
                    const hop = count - 1 - n;
                    const ahead = ease((forward - n) * 2) * settle;
                    const behind = phase > 1.1 ? ease((backward - hop + 1) * 3 - 2) * strength(hop) * after : 0;
                    const lit = Math.max(ahead, behind);
                    ring(x, MID, 11.5, lit, 0.85 + lit * 0.3);
                    if (!roomy) { dot(x, MID, lit, 1.5); return; }
                    text('h', x - 2, MID, { lit, size: 12, style: 'italic' });
                    text(n + 1, x + 4.5, MID + 3.5, { lit, size: 8 });
                });

                // The loss curve, the last few steps across it, and the slope at the point
                line(curve);
                curve.forEach(([x, y]) => dot(x, y, 0, 0.75));
                const path = [...weights.slice(0, step + 1).map(ball), [bx, by]];
                path.slice(1).forEach((p, k) => {
                    const age = path.length - 2 - k;
                    const shown = (step < STUCK ? 0.75 : 0.85 * 0.62 ** age) * leaving;
                    if (shown < 0.05) return;
                    line([path[k], p], 1, shown);
                    dot(...path[k], 1, 0.9 * Math.sqrt(shown));
                });
                const slope = bump(phase - 1.85, 0.4) * leaving;
                if (slope > 0.03 && step < STUCK) {
                    const [x1, y1] = ball(u - 0.01);
                    const [x2, y2] = ball(u + 0.01);
                    const long = 22 / Math.hypot(x2 - x1, y2 - y1);
                    line([[bx - (x2 - x1) * long, by - (y2 - y1) * long], [bx + (x2 - x1) * long, by + (y2 - y1) * long]], 1, slope);
                }
                dot(bx, by, 1, (2.2 + bump(phase - 0.98, 0.12) * 0.8) * leaving * ease(now / 0.4));

                // Loss over time, level with the point on the curve
                if (!plot) return;
                const x0 = W - plot + 26;
                const across = k => x0 + 8 + k / (weights.length - 1) * (plot - 44);
                line([[x0, 6], [x0, 88], [W - 4, 88]]);
                line([[bx + 6, by], [across(step + moved), by]], 0, 0.8 * leaving);
                const best = weights.reduce((b, w, k) => (k <= mood && Math.abs(w - 0.5) < Math.abs(weights[b] - 0.5) ? k : b), 0);
                const losses = [...weights.slice(0, step + 1).map((w, k) => [across(k), ball(w)[1]]), [across(step + moved), by]];
                losses.slice(1).forEach((p, k) => {
                    accent = Math.min(k + 1, mood) >= WORSE ? bad : normal;
                    line([losses[k], p], 1, leaving);
                    dot(...losses[k], 1, 0.9 * leaving);
                });
                dot(...losses.at(-1), 1, 1.6 * leaving);
                accent = normal;
                if (mood >= WORSE) ring(across(best), ball(weights[best])[1], 6.5, leaving, 0.55, 12);
            };
        },

        // Theory put to work: ideas travel through what is known, get built, and come out
        // as things people use. It names no project, so new ones need no change here.
        project() {
            const roomy = canvas.clientHeight >= 56;
            const MID = 41;
            const RAIL = 72;

            // Theory: symbols joined into one web, in two staggered rows
            const symbols = [...'∑∂λ∫θ∇πƒμ√Δσ∞φ'];
            const known = Math.max(4, Math.round(W * 0.4 / 50));
            const reach = W * 0.4;
            const ideas = Array.from({ length: known }, (_, n) => [14 + n * (reach - 28) / (known - 1), n % 2 ? MID - 19 : MID + 19]);
            const hub = [reach + 30, MID];
            const between = ([x1, y1], [x2, y2], trim = 13) => {
                const cut = trim / Math.hypot(x2 - x1, y2 - y1);
                return k => [mix(x1, x2, mix(cut, 1 - cut, k)), mix(y1, y2, mix(cut, 1 - cut, k))];
            };
            const webs = ideas.flatMap((from, n) => [n + 1, n + 2].filter(m => m < known).map(m => between(from, ideas[m])));
            webs.push(between(ideas[known - 2], hub, 16), between(ideas[known - 1], hub, 16));
            // Each idea takes its own route: a different start, and different hops
            const route = turn => {
                const stops = [turn % 2];
                for (let hop = turn; stops.at(-1) < known - 2; hop++) stops.push(stops.at(-1) + (hop % 3 ? 2 : 1));
                return stops;
            };

            // Real life: products in line drawing, on a 46 x 40 field
            const round = (x, y, r) => Array.from({ length: 17 }, (_, k) => [x + Math.cos(k / 16 * TURN) * r, y + Math.sin(k / 16 * TURN) * r]);
            const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
            const products = [
                [box(2, 4, 42, 32), [[2, 13], [44, 13]], [[17, 19], [11, 24.5], [17, 30]], [[29, 19], [35, 24.5], [29, 30]]], // web app
                [box(12, 0, 22, 40), [[12, 7], [34, 7]], [[12, 32], [34, 32]], round(23, 36, 1.4)], // phone app
                [[[4, 2], [4, 38], [44, 38]], box(10, 24, 7, 14), box(22, 15, 7, 23), box(34, 6, 7, 32)], // analysis
                [box(16, 14, 14, 12), round(5, 5, 4), round(41, 5, 4), round(5, 35, 4), round(41, 35, 4), [[8, 8], [16, 14]], [[38, 8], [30, 14]], [[8, 32], [16, 26]], [[38, 32], [30, 26]]], // network
                [[[4, 4], [42, 4], [42, 28], [22, 28], [13, 37], [13, 28], [4, 28], [4, 4]], [[12, 12], [34, 12]], [[12, 20], [27, 20]]], // assistant
                [box(11, 8, 24, 24), box(18, 15, 10, 10), ...[17, 23, 29].flatMap(k => [[[k, 8], [k, 2]], [[k, 32], [k, 38]]]), ...[14, 20, 26].flatMap(k => [[[11, k], [5, k]], [[35, k], [41, k]]])], // device
                [[[2, 6], [9, 6], [15, 27], [37, 27], [42, 12], [11, 12]], round(18, 34, 3.5), round(34, 34, 3.5)], // shop
                [[[2, 20], [23, 2], [44, 20]], [[8, 15], [8, 38], [38, 38], [38, 15]], [[19, 38], [19, 25], [27, 25], [27, 38]]] // building
            ];
            const start = hub[0] + 24;
            const count = Math.min(products.length, Math.max(2, Math.floor((W - start) / 84)));
            const wide = (W - start) / count;
            const slot = n => start + (n + 0.5) * wide;
            const wayDown = [[hub[0] + 15, MID], [hub[0] + 22, MID + 3], [start + 2, RAIL - 4], [start + 10, RAIL]];

            const EVERY = 1.25;
            const turns = count + 4; // the last few pass through a finished row
            const loop = turns * EVERY + 2.4;

            const scene = t => {
                const now = t % loop;
                const leaving = 1 - ease((now - loop + 0.6) / 0.5);
                const glow = new Array(known).fill(0);
                const made = new Array(count).fill(0);
                const touched = new Array(count).fill(0);
                const signals = [];
                let working = 0;

                webs.forEach(at => line([at(0), at(1)]));
                for (let turn = 0; turn < turns; turn++) {
                    const age = now - turn * EVERY;
                    if (age < 0) break;
                    // Through theory, 0 to 1.1s
                    const stops = route(turn);
                    const head = age / 1.1 * stops.length;
                    const fade = 1 - ease((age - 1.2) / 0.6);
                    stops.forEach((n, k) => {
                        glow[n] = Math.max(glow[n], ease((head - k + 0.2) * 4) * fade);
                        const last = k === stops.length - 1;
                        const at = between(ideas[n], last ? hub : ideas[stops[k + 1]], last ? 16 : 13);
                        const part = clamp(head - k);
                        if (part <= 0 || fade <= 0) return;
                        line([at(0), at(part)], 1, fade);
                        if (part < 1) signals.push(at(part));
                    });
                    // Built, then carried along to where it is used
                    working = Math.max(working, bump(age - 1.25, 0.25));
                    const n = turn % count;
                    const travel = clamp((age - 1.35) / 0.55);
                    if (travel > 0 && travel < 1) {
                        const x = mix(hub[0] + 15, slot(n), travel);
                        const y = x > start + 10 ? RAIL : mix(MID, RAIL, ease((x - hub[0] - 15) / (start - hub[0] - 5)));
                        signals.push([x, y]);
                    }
                    made[n] = Math.max(made[n], clamp((age - 1.85) / 0.75));
                    touched[n] = Math.max(touched[n], bump(age - 2.0, 0.3));
                }

                ideas.forEach(([x, y], n) => text(symbols[n % symbols.length], x, y, { lit: glow[n] * leaving, size: unit(roomy ? 17 : 11), style: 'italic' }));

                // The build step turns like a gear
                ring(...hub, 8, 0.35 + 0.65 * working, 0.9, 12);
                for (let k = 0; k < 8; k++) {
                    const angle = k / 8 * TURN + t * 0.9;
                    dot(hub[0] + Math.cos(angle) * 13, hub[1] + Math.sin(angle) * 13, 0.35 + 0.65 * working, 1.3 + working * 0.5);
                }
                dot(...hub, 1, 1.4 + working * 1.6);

                line([...wayDown, [slot(count - 1), RAIL]]);
                for (let x = start + 14; x < slot(count - 1); x += 8) dot(x, RAIL, 0, 0.8);

                for (let n = 0; n < count; n++) {
                    const x = slot(n);
                    const strokes = products[n];
                    dot(x, RAIL, ease(made[n] * 5) * leaving, 1.7 + touched[n]);
                    strokes.forEach((stroke, k) => {
                        const points = stroke.map(([px, py]) => [x - 23 + px, MID - 22 + py]);
                        line(points);
                        const part = clamp(made[n] * strokes.length - k) * (points.length - 1);
                        if (part <= 0) return;
                        const whole = Math.floor(part);
                        const drawn = points.slice(0, whole + 1);
                        if (whole < points.length - 1) drawn.push([mix(points[whole][0], points[whole + 1][0], part - whole), mix(points[whole][1], points[whole + 1][1], part - whole)]);
                        line(drawn, 1, 1.3 * leaving, 1.7 + touched[n] * 0.7);
                    });
                }
                signals.forEach(([x, y]) => dot(x, y, 1, 1.9));
            };
            scene.still = turns * EVERY + 0.6; // everything built
            return scene;
        },

        // Two people in touch: a message crosses, and the reply comes back
        contact() {
            const columns = Math.floor(W / 17);
            const people = [W * 0.14, W * 0.86];
            const EVERY = 3;
            return t => {
                const now = t % EVERY;
                const sender = people[Math.floor(t / EVERY) % 2];
                const receiver = people[(Math.floor(t / EVERY) + 1) % 2];
                const front = ease(now / 2.5) * (W * 0.72 + 40);
                const fade = 1 - ease((now - 2.4) / 0.5);
                for (let c = 0; c < columns; c++) {
                    for (let r = 0; r < 6; r++) {
                        const x = (c + 0.5) * W / columns;
                        const y = 8.5 + r * 15;
                        const distance = Math.hypot(x - sender, (y - 46) * 1.3);
                        const crest = Math.max(bump(distance - front, 17), 0.5 * bump(distance - front + 44, 15)) * fade;
                        // Both ends stay marked, and the message leaves a line between them
                        const nearest = Math.min(Math.hypot(x - sender, y - 46), Math.hypot(x - receiver, y - 46));
                        const home = nearest < 20 ? 0.9 : 0;
                        const between = (r === 2 || r === 3) && (x - sender) * (receiver - sender) > 0
                            && Math.abs(x - sender) < Math.min(front, Math.abs(receiver - sender));
                        const lit = clamp(Math.max(crest * 1.3, home, between ? 0.55 * fade : 0));
                        dot(x, y, lit, 0.7 + lit * 1.2);
                    }
                }
            };
        }
    };

    const page = path.split('/').pop().replace('.html', '') || 'index';
    canvas.classList.toggle('tall', page === 'index');
    let draw = null;

    function resize() {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        if (!width || !height) { draw = null; return; }
        const sharp = window.devicePixelRatio || 1;
        canvas.width = Math.round(width * sharp);
        canvas.height = Math.round(height * sharp);
        scale = canvas.height / H;
        W = canvas.width / scale;
        radius = height < 50 ? 2.6 : 2; // stay visible when small
        draw = (scenes[page] || scenes.contact)();
    }

    function render(t, opening) {
        if (!draw) return;
        const style = getComputedStyle(canvas);
        muted = style.getPropertyValue('--muted');
        normal = style.getPropertyValue('--accent');
        bad = style.getPropertyValue('--bad');
        accent = normal;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        ctx.save();
        if (opening < 1) {
            // Opens outwards from the title
            ctx.beginPath();
            ctx.rect(0, 0, W * opening, H);
            ctx.clip();
        }
        draw(t);
        ctx.restore();
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // One telling moment, held still
        const still = () => draw?.still ?? { about: 10.6, research: 12.5 }[page] ?? 4.4;
        new ResizeObserver(() => { resize(); render(still(), 1); }).observe(canvas);
        new MutationObserver(() => render(still(), 1)).observe(document.documentElement, { attributeFilter: ['data-theme'] });
        return;
    }

    // Runs only while the drawing is on screen
    let start = null;
    let frame = null;
    const tick = now => {
        start ??= now;
        const t = (now - start) / 1000;
        render(t, ease(t / 1.1));
        frame = requestAnimationFrame(tick);
    };
    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    }).observe(canvas);
});

// ── Dark mode ────────────────────────────────────────────
const MOON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const SUN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;

function initDarkMode() {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = saved === 'dark' || (!saved && prefersDark);

    if (isDark) document.documentElement.setAttribute('data-theme', 'dark');

    // Inject button into top-header
    const header = document.querySelector('.top-header');
    if (!header) return;

    const btn = document.createElement('button');
    btn.id = 'darkToggle';
    btn.setAttribute('aria-label', 'Toggle dark mode');
    btn.setAttribute('title', 'Toggle dark mode');
    btn.innerHTML = isDark ? SUN_SVG : MOON_SVG;
    header.appendChild(btn);

    btn.addEventListener('click', () => {
        const dark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (dark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            btn.innerHTML = MOON_SVG;
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            btn.innerHTML = SUN_SVG;
        }
        // Refresh nav icons to match new theme
        refreshNavIcons();
    });
}

// CSS filter:invert(1) in dark mode handles icon colors automatically.
// This function is kept for any future per-icon overrides.
function refreshNavIcons() {
    // No manual swap needed — [data-theme="dark"] .nav-icon { filter: invert(1) }
    // in style.css handles this declaratively.
}

// loading the navbar
async function loadNavBar() {
    let navbarFile = "/en/navbar.html";

    try {
        const res = await fetch(navbarFile);
        const html = await res.text();

        document.body.insertAdjacentHTML("beforeend", html);

        const navBar = document.querySelector(".bottom-nav");
        const indicator = document.querySelector("#nav-indicator");
        const navItemLst = document.querySelectorAll(".nav-item");

        const currentPg = path.split("/").pop().replace(".html", "") || "index";
        let actvLink = null;

        function positionIndicator(show = false) {
            if (!actvLink) return;

            const itemRect = actvLink.getBoundingClientRect();
            const navRect = navBar.getBoundingClientRect();

            indicator.style.width = `${itemRect.width - 8}px`;
            const center = (itemRect.left - navRect.left) + (itemRect.width / 2);
            indicator.style.left = `${center}px`;
            indicator.style.transform = "translateX(-50%)";

            if (show)
                indicator.style.opacity = '1';
        }

        for (let i = 0; i < navItemLst.length; i++) {
            const item = navItemLst[i];
            const icon = item.querySelector(".nav-icon");

            const href = item.getAttribute("href").split("/").pop().replace(".html", "");
            if (href === currentPg) {
                item.classList.add("active");
                actvLink = item;
                icon.innerHTML = icons[href].dark;
            }
            else {
                item.classList.remove("active");
                icon.innerHTML = icons[href].light;
            }
        }

        // Apply dark mode icon coloring immediately on load
        refreshNavIcons();

        indicator.style.opacity = "0";
        setTimeout(() => {
            window.requestAnimationFrame(() => positionIndicator(true));
        }, 50);

        // Label widths change once the web font arrives
        document.fonts.ready.then(() => positionIndicator(true));

        window.addEventListener('resize', () => {
            window.requestAnimationFrame(positionIndicator);
        });

    } catch (err) {
        console.error("Navbar loading failed: ", err);
    }
}

// adding linking function to the logo
const logo = document.getElementById("logo");
if (logo) {
    logo.addEventListener("click", function (e) {
        e.preventDefault();
        window.location.href = "/index.html";
    });
}

// handling anonymous msg form
const anonForm = document.getElementById('anonForm');
if (anonForm) {
    anonForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const formData = new FormData(anonForm);
        try {
            await fetch(anonForm.action, {
                method: anonForm.method,
                mode: 'no-cors',
                body: formData
            });
            const message = document.createElement('p');
            message.className = "container";
            message.textContent = "message received. Thanks!";
            anonForm.parentNode.replaceChild(message, anonForm);
        } catch (err) {
            console.error('Anonymous form submission failed:', err);
        }
    });
}

// handling contact form (Web3Forms)
const contactForm = document.getElementById('form');
if (contactForm) {
    const statusEl = document.getElementById('formStatus');
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        statusEl.textContent = 'Sending...';
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: new FormData(contactForm)
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message || response.status);
            statusEl.textContent = 'Message sent successfully.';
            contactForm.reset();
        } catch (err) {
            console.error('Contact form submission failed:', err);
            statusEl.textContent = 'Failed to send message. Please try again later.';
        } finally {
            submitBtn.disabled = false;
        }
    });
}

// ── Research Search and Filter Logic ─────────────────────
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('researchSearch');
    const filterSelect = document.getElementById('researchFilter');
    const researchItems = document.querySelectorAll('.research-item');
    const researchEmpty = document.getElementById('researchEmpty');

    if (searchInput && filterSelect && researchItems.length > 0) {
        function filterPapers() {
            const searchTerm = searchInput.value.toLowerCase();
            const filterCategory = filterSelect.value;

            researchItems.forEach(item => {
                const matchesSearch = item.textContent.toLowerCase().includes(searchTerm);
                const matchesCategory = (filterCategory === 'all' || item.dataset.category === filterCategory);
                item.hidden = !(matchesSearch && matchesCategory);
            });
            researchEmpty.hidden = Array.from(researchItems).some(item => !item.hidden);
        }

        searchInput.addEventListener('input', filterPapers);
        filterSelect.addEventListener('change', filterPapers);
    }
});

// ── Project Search and Filter Logic ─────────────────────
document.addEventListener('DOMContentLoaded', () => {
    const projectSearchInput = document.getElementById('projectSearch');
    const projectFilterSelect = document.getElementById('projectFilter');
    const projectItems = document.querySelectorAll('.project-item');
    const projectGroups = document.querySelectorAll('.project-group');
    const projectEmpty = document.getElementById('projectEmpty');

    if (projectSearchInput && projectFilterSelect && projectItems.length > 0) {
        function filterProjects() {
            const searchTerm = projectSearchInput.value.toLowerCase();
            const filterCategory = projectFilterSelect.value;

            projectItems.forEach(item => {
                const categories = (item.getAttribute('data-category') || '').split(',');
                const matchesSearch = item.textContent.toLowerCase().includes(searchTerm);
                const matchesCategory = (filterCategory === 'all' || categories.includes(filterCategory));
                item.hidden = !(matchesSearch && matchesCategory);
            });

            // Hide a group's heading when nothing under it matches
            projectGroups.forEach(group => {
                group.hidden = !group.querySelector('.project-item:not([hidden])');
            });
            projectEmpty.hidden = Array.from(projectItems).some(item => !item.hidden);
        }

        projectSearchInput.addEventListener('input', filterProjects);
        projectFilterSelect.addEventListener('change', filterProjects);
    }
});

// ── Image Modal Logic ────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    // Create modal HTML
    const modalHTML = `
        <div id="imageModal" class="image-modal" aria-hidden="true" role="dialog">
            <button class="image-modal-close" aria-label="Close modal">&times;</button>
            <button class="image-modal-nav image-modal-prev" id="imageModalPrev" aria-label="Previous image">&#10094;</button>
            <button class="image-modal-nav image-modal-next" id="imageModalNext" aria-label="Next image">&#10095;</button>
            <img class="image-modal-content" id="imageModalImg" alt="Zoomed screenshot">
            <p class="image-modal-caption" id="imageModalCaption" aria-live="polite"></p>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('imageModalImg');
    const modalCaption = document.getElementById('imageModalCaption');
    const closeBtn = document.querySelector('.image-modal-close');
    const prevBtn = document.getElementById('imageModalPrev');
    const nextBtn = document.getElementById('imageModalNext');

    let currentGallery = [];
    let currentIndex = 0;
    let opener = null;

    // Make gallery images clickable
    const galleries = document.querySelectorAll('.image-gallery');
    galleries.forEach(gallery => {
        const images = Array.from(gallery.querySelectorAll('img'));
        images.forEach((img, index) => {
            // Number each image and caption it with its own title
            const figure = document.createElement('figure');
            const caption = document.createElement('figcaption');
            const number = document.createElement('span');
            number.className = 'fig-no';
            number.textContent = `Fig. ${index + 1}.`;
            caption.append(number, ` ${img.title}`);
            img.replaceWith(figure);
            figure.append(img, caption);

            img.style.cursor = 'zoom-in';
            img.tabIndex = 0;
            img.setAttribute('role', 'button');

            // Compact cards show only their cover; the viewer has the rest
            figure.hidden = Boolean(gallery.closest('.compact')) && !img.classList.contains('cover');

            img.addEventListener('click', () => openImage(images, index, img));
            img.addEventListener('keydown', (e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                e.preventDefault();
                openImage(images, index, img);
            });
        });

        const card = gallery.closest('.compact');
        if (card && images.length > 1) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = `View ${images.length} images`;
            btn.addEventListener('click', () => openImage(images, 0, btn));
            card.querySelector('.socials').prepend(btn);
        }
    });

    function openImage(images, index, from) {
        currentGallery = images;
        currentIndex = index;
        opener = from;
        showImage();
        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        closeBtn.focus();
    }

    function showImage() {
        if (currentGallery.length === 0) return;
        const img = currentGallery[currentIndex];
        modalImg.src = img.src;
        modalImg.alt = img.alt;
        modalCaption.innerHTML = img.nextElementSibling.innerHTML;

        // Hide/show nav buttons based on bounds
        prevBtn.style.display = currentGallery.length > 1 ? '' : 'none';
        nextBtn.style.display = currentGallery.length > 1 ? '' : 'none';
    }

    function showPrev(e) {
        if (e) e.stopPropagation();
        if (currentGallery.length <= 1) return;
        currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
        showImage();
    }

    function showNext(e) {
        if (e) e.stopPropagation();
        if (currentGallery.length <= 1) return;
        currentIndex = (currentIndex + 1) % currentGallery.length;
        showImage();
    }

    // Close modal logic
    function closeModal() {
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        opener?.focus();
    }

    if (prevBtn) prevBtn.addEventListener('click', showPrev);
    if (nextBtn) nextBtn.addEventListener('click', showNext);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    if (modal) {
        modal.addEventListener('click', (e) => {
            // Click outside image or on nav shouldn't necessarily close unless strictly outside
            if (e.target === modal) closeModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (!modal || !modal.classList.contains('show')) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
    });
});


