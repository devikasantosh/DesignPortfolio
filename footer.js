// js/footer.js
document.addEventListener("DOMContentLoaded", () => {
  const placeholder = document.getElementById("site-footer");
  if (!placeholder) return;

  // 1. Inject the footer HTML
  placeholder.innerHTML = `
    <footer class="footer" id="footer">
      <h2>devika santosh <small>2026</small></h2>
      <p class="made">made with <span role="img" aria-label="love letter">💌</span></p>

      <div class="postcard">
        <form class="pc-msg" id="pcForm">
          <p class="pc-hi" id="pcStatus" role="status" aria-live="polite">say hello!</p>
          <input type="text" name="name" placeholder="your name" autocomplete="name" aria-label="Your name" maxlength="80">
          <input type="email" name="email" placeholder="your email" autocomplete="email" aria-label="Your email" maxlength="120" required>
          <textarea name="message" placeholder="write me a note…" aria-label="Your message" maxlength="600" required></textarea>
          <input class="pc-trap" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
          <button type="submit" class="pc-send">send →</button>
        </form>
        <div class="pc-side">
          <svg class="pc-stamp" viewBox="0 0 40 46" aria-hidden="true"><rect x="2" y="2" width="36" height="42" rx="3" fill="#c677a5" stroke="#fffdf8" stroke-width="3" stroke-dasharray="2.4 2.4"/><path d="M20.6 23.0L20.8 23.2L20.9 23.6L20.8 24.0L20.5 24.4L20.1 24.7L19.6 24.9L18.9 24.9L18.2 24.6L17.6 24.1L17.2 23.4L17.0 22.5L17.0 21.5L17.4 20.6L18.2 19.7L19.2 19.1L20.4 18.8L21.7 18.9L23.0 19.4L24.1 20.3L24.9 21.6L25.3 23.1L25.3 24.7L24.7 26.3L23.7 27.8L22.2 28.8L20.3 29.4L18.4 29.5L16.4 28.9L14.7 27.7L13.3 26.0L12.5 23.9L12.3 21.6L12.9 19.3L14.1 17.2L16.0 15.5L18.3 14.5L20.9 14.1L23.6 14.6L26.1 15.9L28.1 17.8L29.5 20.4L30.0 23.3L29.7 26.4L28.5 29.2L26.4 31.6L23.6 33.3" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <ul class="pc-lines">
            <li><a href="https://www.linkedin.com/in/devikasantosh/"><svg class="pc-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg><span>linkedin.com/in/devikasantosh</span></a></li>
            <li><a href="https://github.com/devikasantosh"><svg class="pc-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg><span>github.com/devikasantosh</span></a></li>
            <li><a href="https://www.behance.net/devikasantosh"><svg class="pc-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/></svg><span>behance.net/devikasantosh</span></a></li>
            <li><a href="mailto:devikasantosh@gmail.com"><svg class="pc-ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 7l9 6.5L21 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span>devikasantosh@gmail.com</span></a></li>
          </ul>
        </div>
      </div>

      <div class="ground"></div>
      <span class="hint" id="hint">click the mailbox · drag a letter in</span>

      <button class="mailbox" id="mailbox" aria-label="Open the mailbox">
        <svg viewBox="0 0 100 170" aria-hidden="true">
          <path d="M10 154v6a30 8 0 0 0 60 0v-6z" fill="#d77bb3"/>
          <ellipse cx="40" cy="154" rx="30" ry="8" fill="#f4b6dc" stroke="#d77bb3"/>
          <rect x="35.5" y="54" width="9" height="100" fill="#d9c2f5" stroke="#b79cf0"/>
          <rect x="39" y="16" width="2" height="10" fill="#b79cf0"/><circle cx="40" cy="14" r="4.5" fill="#b03a7f"/>
          <path d="M22 56V40Q22 22 40 22H80V56Z" fill="#f9b9de" stroke="#ee94c6"/>
          <rect x="80" y="22" width="17" height="34" rx="3" fill="#5c1d44"/>
          <rect class="door" x="80" y="22" width="17" height="34" rx="3" fill="#c0508f"/>
          <g class="flag"><rect x="56.5" y="2" width="3" height="20" fill="#d9c2f5" stroke="#b79cf0" stroke-width=".6"/><rect x="59.5" y="3" width="12" height="8" fill="#f9b9de" stroke="#ee94c6"/></g>
        </svg>
      </button>
    </footer>
  `;

  // 2. Paste your existing mailbox + postcard JS logic right below this line!
  
(() => {
  /* ===== Mailbox + letters =====
     - click the mailbox: the door opens, the flag goes up and a letter flies out onto the ground
     - drag any letter into the mailbox to post it; drop one anywhere else and it falls back to the ground */
  const footer = document.getElementById('footer');
  const box    = document.getElementById('mailbox');
  const hint   = document.getElementById('hint');
  const GROUND = 30, LW = 46, LH = 33, MAX_LETTERS = 9;                 // ground line height, letter size, most letters allowed
  const COLORS = ['#c677a5', '#ddb9f7', '#b8f5ef', '#f6f5b0', '#dff7c4'];  // same pastels as the envelopes
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let inside = 0, tick = 0, doorTimer;

  const spiral = (cx, cy, k, turns) => { let d = ''; for (let t = 0; t <= turns * Math.PI * 2; t += .3) { const r = .4 + t * k; d += (d ? 'L' : 'M') + (cx + r * Math.cos(t)).toFixed(1) + ' ' + (cy + r * Math.sin(t)).toFixed(1); } return d; };
  const letterSVG = c => `<svg viewBox="0 0 56 40"><rect x="1" y="1" width="54" height="38" rx="4" fill="${c}"/>
    <rect x="38" y="5" width="13" height="15" rx="1.5" fill="rgba(0,0,0,.22)" stroke="#fff" stroke-width="1.6" stroke-dasharray="1.6 1.6"/>
    <path d="${spiral(44.5, 12.5, .28, 2.3)}" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="1" stroke-linecap="round"/>
    <path d="M6 25h24M6 30h17M6 35h21" stroke="#222" stroke-width="1.5" stroke-linecap="round" opacity=".6"/></svg>`;
  const rand = (a, b) => a + Math.random() * (b - a);
  const groundY = () => footer.clientHeight - GROUND - LH + rand(-4, 6);   // top edge of a letter lying on the ground
  const doorPos = () => ({ x: box.offsetLeft + box.offsetWidth * .86, y: box.offsetTop + box.offsetHeight * .24 });

  function addLetter(x, y) {
    const el = document.createElement('div');
    el.className = 'letter';
    el.style.cssText = `left:${x}px; top:${y}px; --rot:${rand(-28, 28)}deg`;
    el.innerHTML = letterSVG(COLORS[tick++ % COLORS.length]);
    el.addEventListener('pointerdown', e => startDrag(e, el));
    footer.appendChild(el);
    const all = footer.querySelectorAll('.letter');
    if (all.length > MAX_LETTERS) all[0].remove();                         // keep the yard tidy
    return el;
  }

  function openDoor(ms = 900) {
    box.classList.add('open', 'up');
    clearTimeout(doorTimer);
    doorTimer = setTimeout(() => { box.classList.remove('open'); if (!inside) box.classList.remove('up'); }, ms);
  }

  /* click: a letter flies out in an arc */
  box.addEventListener('click', () => {
    hint.classList.add('gone');
    openDoor();
    if (inside > 0) inside--;
    const d = doorPos();
    const fx = box.offsetLeft + box.offsetWidth + rand(10, 150), fy = groundY();
    const el = addLetter(fx, fy);
    const rot = parseFloat(el.style.getPropertyValue('--rot'));
    const dx = d.x - fx, dy = d.y - fy;
    if (!reduce) el.animate([
      { transform: `translate(${dx}px, ${dy}px) rotate(0deg) scale(.3)`, opacity: 0 },
      { transform: `translate(${dx * .45}px, ${dy - 70}px) rotate(${rot * .4}deg) scale(1)`, opacity: 1, offset: .45 },
      { transform: `translate(0, 0) rotate(${rot}deg) scale(1)`, opacity: 1 }
    ], { duration: 750, easing: 'cubic-bezier(.3,.6,.4,1)' });
  });

  /* drag a letter; drop it on the mailbox to post it */
  function startDrag(e, el) {
    e.preventDefault(); hint.classList.add('gone');
    el.setPointerCapture(e.pointerId);
    el.classList.remove('fall'); el.classList.add('drag');
    const f = footer.getBoundingClientRect(), r = el.getBoundingClientRect();
    const offX = e.clientX - r.left, offY = e.clientY - r.top;
    const move = ev => {
      el.style.left = Math.min(footer.clientWidth - LW, Math.max(0, ev.clientX - f.left - offX)) + 'px';
      el.style.top  = Math.min(footer.clientHeight - LH, Math.max(0, ev.clientY - f.top - offY)) + 'px';
    };
    const up = ev => {
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
      el.classList.remove('drag');
      const b = box.getBoundingClientRect(), pad = 12;
      const over = ev.clientX > b.left - pad && ev.clientX < b.right + pad && ev.clientY > b.top - pad && ev.clientY < b.bottom + pad;
      if (over) post(el);
      else { el.classList.add('fall'); el.style.top = groundY() + 'px'; }
    };
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }

  function post(el) {
    inside++; openDoor(1100);
    const d = doorPos(), r = { x: el.offsetLeft, y: el.offsetTop };
    if (reduce) return el.remove();
    el.animate([
      { transform: `rotate(${el.style.getPropertyValue('--rot')}) scale(1.18)`, opacity: 1 },
      { transform: `translate(${d.x - r.x - 20}px, ${d.y - r.y - 10}px) rotate(0deg) scale(.35)`, opacity: 0 }
    ], { duration: 450, easing: 'ease-in', fill: 'forwards' }).onfinish = () => el.remove();
  }

  /* ===== Contact form on the postcard =====
     FORM_ENDPOINT: paste the URL from a form service (Formspree, Web3Forms, Basin, Netlify Forms...) and messages arrive in your inbox.
     Leave it empty and "send" opens the visitor's email app with the note filled in, addressed to MAIL_TO. */
  const FORM_ENDPOINT = '';
  const MAIL_TO = 'devikasantosh@gmail.com';
  const form = document.getElementById('pcForm'), statusEl = document.getElementById('pcStatus');
  const sendBtn = form.querySelector('.pc-send');
  const say = (txt, cls = '', ms = 0) => { statusEl.textContent = txt; statusEl.className = 'pc-hi ' + cls; if (ms) setTimeout(() => say('say hello!'), ms); };

  function mailAway() {                                    // the sent letter flies into the mailbox
    const f = footer.getBoundingClientRect(), b = sendBtn.getBoundingClientRect();
    post(addLetter(b.left - f.left, b.top - f.top - 8));
  }
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(form);
    if (fd.get('website')) return say('sent! thank you ♡', 'ok', 4000);          // spam trap filled in: pretend it worked
    sendBtn.disabled = true; say('sending…');
    try {
      if (FORM_ENDPOINT) {
        const r = await fetch(FORM_ENDPOINT, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error(r.status);
      } else {
        const name = fd.get('name') || 'a friend';
        location.href = 'mailto:' + MAIL_TO + '?subject=' + encodeURIComponent('hello from ' + name) +
          '&body=' + encodeURIComponent(fd.get('message') + '\n\n' + name + ' <' + fd.get('email') + '>');
      }
      form.reset(); mailAway(); say('sent! thank you ♡', 'ok', 5000);
    } catch (err) { say('oops, please try again', 'err', 5000); }
    sendBtn.disabled = false;
  });

  /* start with a few letters lying by the post; keep them on the ground if the window changes */
  const seed = () => { const x0 = box.offsetLeft + box.offsetWidth + 6; [0, 1, 2].forEach(i => addLetter(x0 + i * 38 + rand(0, 10), groundY())); };
  document.fonts.ready.then(seed);
  addEventListener('resize', () => footer.querySelectorAll('.letter').forEach(l => { l.style.top = groundY() + 'px'; }));
})();
  // (Everything that was inside your (() => { ... })() block)
});