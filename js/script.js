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
        if (lit < 1) { ctx.globalAlpha = 0.75 * (1 - lit); ctx.fillStyle = muted; ctx.fillText(words, x, y); }
        if (lit > 0) { ctx.globalAlpha = lit; ctx.fillStyle = accent; ctx.fillText(words, x, y); }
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
        // Clusters of related points; arcs connect one cluster to another
        index() {
            let seed = 7;
            const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
            const spread = () => random() + random() + random() - 1.5;
            const count = Math.max(5, Math.floor(W / 62));
            const levels = [60, 34, 66, 40, 62, 32, 56];
            const clusters = Array.from({ length: count }, (_, c) => {
                const x = (c + 0.5) * W / count;
                const y = levels[c % 7];
                const points = Array.from({ length: 14 }, () => [spread() * 19, spread() * 17]);
                // Each point is joined to its nearest neighbour already in the cluster
                const joins = points.slice(1).map((p, n) => {
                    const near = points.slice(0, n + 1).map((q, m) => [Math.hypot(p[0] - q[0], p[1] - q[1]), m]);
                    return [n + 1, near.sort((a, b) => a[0] - b[0])[0][1]];
                });
                return { x, y, points, joins };
            });
            const EVERY = 2.6;
            const pairs = Math.max(1, Math.round(count / 7));
            const pick = (n, p) => {
                const zone = count / pairs;
                const a = Math.floor(p * zone + (n * 2 + p) % Math.max(1, zone - 2));
                return [a, Math.min(count - 1, a + 2 + (n + p) % 2)];
            };
            return t => {
                const n = Math.floor(t / EVERY);
                const now = t % EVERY;
                const lit = new Array(count).fill(0);
                for (let p = 0; p < pairs; p++) {
                    const [a, b] = pick(n, p);
                    const fade = 1 - ease((now - 2.1) / 0.5);
                    const reach = ease((now - 0.3) / 0.8);
                    lit[a] = Math.max(lit[a], ease(now / 0.4) * fade);
                    lit[b] = Math.max(lit[b], ease((now - 0.95) / 0.4) * fade);
                    const from = clusters[a];
                    const to = clusters[b];
                    const lift = Math.min(34, (from.y + to.y) / 2 - 5);
                    const arc = [];
                    for (let k = 0; k <= 24; k++) {
                        const s = k / 24 * reach;
                        arc.push([mix(from.x, to.x, s), mix(from.y, to.y, s) - Math.sin(s * Math.PI) * lift]);
                    }
                    if (reach > 0) line(arc, 1, fade);
                    if (reach > 0 && reach < 1) dot(...arc[24], 1, 1.5);
                }
                clusters.forEach((cluster, c) => {
                    const at = cluster.points.map(([x, y], i) => [
                        cluster.x + x * (1 + lit[c] * 0.12) + Math.sin(t * 0.8 + i + c) * 1.4,
                        cluster.y + y * (1 + lit[c] * 0.12) + Math.cos(t * 0.7 + i * 2 + c) * 1.4
                    ]);
                    cluster.joins.forEach(([i, j]) => line([at[i], at[j]], lit[c]));
                    at.forEach(([x, y]) => dot(x, y, lit[c], 1 + lit[c] * 0.25));
                });
            };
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

        // Skill bars rising and falling, their tops joined by one line
        skills() {
            const columns = Math.floor(W / 26);
            return t => {
                const tops = [];
                for (let c = 0; c < columns; c++) {
                    const level = 0.58 + 0.26 * Math.sin(t * 1.1 + c * 0.55) + 0.12 * Math.sin(t * 1.9 + c * 1.3);
                    const x = (c + 0.5) * W / columns;
                    for (let r = 0; r < 8; r++) dot(x, 86 - r * 9.6 * level);
                    tops.push([x, 86 - 8 * 9.6 * level]);
                }
                line(tops, 1, 0.75);
                tops.forEach(([x, y]) => dot(x, y, 1, 1.45));
            };
        },

        // A chain of seals, ticked one after another
        certifications() {
            const seals = Math.max(4, Math.floor(W / 96));
            const step = Math.min(0.55, 3.2 / seals);
            const loop = seals * step + 3.6;
            const corners = [[-11, 1], [-3, 9], [13, -9]];
            return t => {
                const now = t % loop - 0.7;
                const leaving = 1 - ease((now - loop + 1.3) / 0.5);
                for (let s = 0; s < seals; s++) {
                    const x = (s + 0.5) * W / seals;
                    const age = now - s * step;
                    const done = ease(age / 0.35) * leaving;
                    const stamp = bump(age - 0.4, 0.2);
                    const ring = 26 + stamp * 5;
                    // The link to the next seal fills once this one is done
                    if (s < seals - 1) {
                        const from = x + 31;
                        const length = W / seals - 62;
                        const links = Math.max(2, Math.round(length / 8));
                        line([[from, 46], [from + length, 46]]);
                        for (let k = 0; k < links; k++) {
                            const lit = ease((age - 0.2 - k / links * step) / 0.15) * leaving;
                            dot(from + (k + 0.5) / links * length, 46, lit, 0.9 + lit * 0.2);
                        }
                    }
                    for (let k = 0; k < 20; k++) {
                        const angle = k / 20 * TURN + t * 0.25;
                        dot(x + Math.cos(angle) * ring, 46 + Math.sin(angle) * ring, stamp * 0.9, 1 + stamp * 0.4);
                    }
                    for (let k = 0; k <= 10; k++) {
                        const [a, b, part] = k < 4 ? [corners[0], corners[1], k / 4] : [corners[1], corners[2], (k - 4) / 6];
                        dot(x + mix(a[0], b[0], part), 46 + mix(a[1], b[1], part), 1, ease(done * 2.5 - k * 0.14) * 1.35);
                    }
                }
            };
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


