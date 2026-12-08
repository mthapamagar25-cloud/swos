// Apology website for Swostika
// Sections: 1) cloud-popping sky  2) sorry-o-meter  3) coupons  4) the question  + scroll progress

{
  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. The sky: pop the grumpy clouds ---------- */
  const promises = [
    "I'll listen properly, without getting defensive.",
    "I'll own my mistakes instead of explaining them away.",
    "I'll check in on you, not just when things are easy.",
    "Your feelings are valid, even when I don't get them right away.",
    "I'll show you I'm sorry, not just say it."
  ];
  const reactions = [
    "Pop! One down.",
    "That one was extra grumpy.",
    "Ooh, I can see a bit of blue sky.",
    "Almost there. Just one more!"
  ];
  const spots = [[14, 8], [33, 38], [52, 4], [70, 34], [86, 10]];

  const sky = $('sky'), hero = $('hero'), tip = $('tip');
  const left = $('left'), plist = $('plist'), dots = $('dots'), flowers = $('flowers');
  let popped = 0;

  const cloudSvg = `
    <svg viewBox="0 0 160 110" aria-hidden="true">
      <path class="body" fill="#6f7d95" d="M38 92a26 26 0 0 1-4-52 34 34 0 0 1 64-14 26 26 0 0 1 36 26 20 20 0 0 1-6 40Z"/>
      <path fill="#5c6880" d="M34 92h94a20 20 0 0 0 6-4H30a26 26 0 0 0 4 4Z"/>
      <path fill="#fff" opacity=".18" d="M52 40a30 30 0 0 1 40-14 24 24 0 0 0-40 14Z"/>
      <g class="mad" stroke="#2b3550" stroke-width="5" stroke-linecap="round" fill="none">
        <path d="M56 52l14 6M104 52l-14 6"/>
        <circle cx="64" cy="64" r="2.5" fill="#2b3550"/><circle cx="96" cy="64" r="2.5" fill="#2b3550"/>
        <path d="M68 82q12-8 24 0"/>
      </g>
      <g class="glad" stroke="#2b3550" stroke-width="5" stroke-linecap="round" fill="none">
        <path d="M58 62q6-6 12 0M90 62q6-6 12 0"/><path d="M66 74q14 12 28 0"/>
      </g>
    </svg>`;

  plist.innerHTML = promises.map(() => '<li class="empty">Promise locked</li>').join('');
  dots.innerHTML = promises.map(() => '<i></i>').join('');

  // Little flowers that bloom when the sky clears
  const flowerColours = ['#ff6b5e', '#ffd23f', '#ff9fc4', '#ffffff', '#ff9f43'];
  flowers.innerHTML = Array.from({ length: 14 }, (_, i) => {
    const c = flowerColours[i % flowerColours.length];
    const x = 3 + i * 7 + (i % 2 ? 2 : 0);
    const delay = (0.6 + i * 0.08).toFixed(2);
    return `<span class="flower" style="left:${x}%;transition-delay:${delay}s">
      <svg viewBox="0 0 22 40"><path d="M11 40V18" stroke="#2f8a52" stroke-width="2.5"/>
      <g fill="${c}"><circle cx="11" cy="6" r="5"/><circle cx="5" cy="12" r="5"/><circle cx="17" cy="12" r="5"/><circle cx="11" cy="17" r="5"/></g>
      <circle cx="11" cy="11.5" r="3.5" fill="#ffb21f"/></svg></span>`;
  }).join('');

  function puff(x, y) {
    if (reduceMotion) return;
    for (let k = 0; k < 10; k++) {
      const p = document.createElement('span');
      p.className = 'puff';
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      const a = (Math.PI * 2 * k) / 10;
      p.style.setProperty('--x', Math.cos(a) * 60 + 'px');
      p.style.setProperty('--y', Math.sin(a) * 40 + 'px');
      sky.appendChild(p);
      setTimeout(() => p.remove(), 750);
    }
  }

  function say(text) {
    tip.textContent = text;
    tip.classList.remove('bump');
    void tip.offsetWidth; // restart the bump animation
    tip.classList.add('bump');
  }

  spots.forEach(([x, y], i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cloud';
    b.style.left = x + '%';
    b.style.top = y + '%';
    b.style.animationDelay = (i * 0.6) + 's';
    b.setAttribute('aria-label', 'Grumpy cloud ' + (i + 1) + ', tap to clear');
    b.innerHTML = cloudSvg + [22, 40, 58, 76]
      .map((p, k) => `<span class="drop" style="left:${p}%;animation-delay:${(k * 0.27 + i * 0.13).toFixed(2)}s"></span>`)
      .join('');

    b.addEventListener('click', () => {
      if (b.classList.contains('pop')) return;
      const r = b.getBoundingClientRect(), s = sky.getBoundingClientRect();
      puff(r.left - s.left + r.width / 2, r.top - s.top + r.height / 2);
      b.classList.add('pop');

      const n = popped++;
      left.textContent = promises.length - popped;
      dots.children[n].classList.add('on');
      const li = plist.children[n];
      li.className = '';
      li.textContent = promises[n];

      if (popped < promises.length) {
        say(reactions[n] + ' Promise: ' + promises[n]);
      } else {
        hero.classList.add('clear');
        document.body.classList.add('sunny');
        $('lead').textContent = "The sky's clear. I hope we can be too.";
        say("Sky's clear! Now for the part that really matters. Scroll down to read my letter.");
      }
    });

    sky.insertBefore(b, tip);
  });

  /* ---------- 2. Sorry-o-meter: it only goes up ---------- */
  const levels = [
    [20, "Barely sorry (not an option)"],
    [40, "Stubbed-toe sorry"],
    [60, "Forgot-to-text-back sorry"],
    [80, "Ate-your-last-fries sorry"],
    [95, "Lying-awake-at-night sorry"],
    [101, "Sorrier than a dog who ate the sofa"]
  ];
  const quips = [
    "Nice try. It only goes up.",
    "The slider refuses. It knows the truth.",
    "Error 404: lower sorry not found.",
    "Okay, it's stuck on maximum. That's just accurate.",
    "You can keep trying. I'll keep being sorry."
  ];
  const range = $('sorry'), pct = $('pct'), level = $('level'), quip = $('quip');
  const mouth = $('mouth'), browL = $('browL'), browR = $('browR'), tear = $('tear');
  let qi = 0, anim = null;

  function show(v) {
    pct.textContent = Math.round(v);
    level.textContent = levels.find((l) => v < l[0])[1];
    // Face: low = smug smile, high = very sorry frown with a tear
    const t = v / 100;
    const curve = 18 - t * 36;            // +18 smile … -18 frown
    mouth.setAttribute('d', `M56 ${112 - curve / 3} Q80 ${112 + curve} 104 ${112 - curve / 3}`);
    const tilt = 4 + t * 10;              // sad eyebrows tilt up in the middle
    browL.setAttribute('d', `M40 58 L66 ${58 - tilt}`);
    browR.setAttribute('d', `M120 58 L94 ${58 - tilt}`);
    tear.style.opacity = v > 80 ? 1 : 0;
  }

  range.addEventListener('input', () => {
    cancelAnimationFrame(anim);
    show(+range.value);
  });

  range.addEventListener('change', () => {
    const v = +range.value;
    if (v === 100) quip.textContent = "See? Maximum. Told you.";
    else if (v >= 95) quip.textContent = "Close. It really wants to be at 100.";
    else quip.textContent = quips[qi++ % quips.length];

    const step = () => {
      const next = Math.min(100, +range.value + Math.max(1, (100 - range.value) * 0.12));
      range.value = next;
      show(next);
      if (next < 100) anim = requestAnimationFrame(step);
    };
    setTimeout(() => { anim = requestAnimationFrame(step); }, 450);
  });

  show(100);

  /* ---------- 3. Coupons ---------- */
  const coupons = [
    ["One “you were right”", "Said out loud. No sarcasm, no “but”."],
    ["Your favourite food, my treat", "Any craving, any time. I'm paying."],
    ["An evening of full attention", "Phone face down. Just you and me talking."],
    ["You pick the movie", "I watch the whole thing. Zero complaints."],
    ["One plan, your choice", "You decide what we do. I just show up smiling."],
    ["Unlimited hugs", "Redeemable whenever we're together. Valid forever."]
  ];
  const KEY = 'swostika-coupons';
  let used = {};
  try { used = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { used = {}; }

  const grid = $('cgrid');
  grid.innerHTML = coupons.map((c, i) => `
    <div class="cp${used[i] ? ' used' : ''}" data-i="${i}">
      <div class="stub"><span>No. ${String(i + 1).padStart(2, '0')}</span></div>
      <div class="cbody">
        <h3>${c[0]}</h3>
        <small>${c[1]}</small>
        <button type="button" id="cp${i}">${used[i] ? 'Redeemed ✓' : 'Redeem'}</button>
      </div>
      <span class="stamp">Redeemed</span>
    </div>`).join('');

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const card = btn.closest('.cp'), i = card.dataset.i;
    const on = !card.classList.contains('used');
    card.classList.toggle('used', on);
    btn.textContent = on ? 'Redeemed ✓' : 'Redeem';
    if (on) { used[i] = 1; burst(btn, 8, true); } else { delete used[i]; }
    try { localStorage.setItem(KEY, JSON.stringify(used)); } catch (err) { /* storage unavailable */ }
  });

  /* ---------- 4. The question ---------- */
  const answer = $('answer');
  const confettiColours = ['#ffd23f', '#ffffff', '#4aa8ec', '#3cc58a', '#ff9fc4'];

  function burst(el, count, small) {
    if (reduceMotion) return;
    const r = el.getBoundingClientRect();
    for (let k = 0; k < count; k++) {
      const f = document.createElement('span');
      const isHeart = small || k % 3 === 0;
      f.className = 'fx ' + (isHeart ? 'heart' : 'bit');
      if (isHeart) f.textContent = '♥';
      else f.style.background = confettiColours[k % confettiColours.length];
      if (small) f.style.fontSize = '18px';
      f.style.left = (r.left + r.width / 2) + 'px';
      f.style.top = (r.top + r.height / 2) + 'px';
      const spread = small ? 90 : 360;
      f.style.setProperty('--x', (Math.random() * spread - spread / 2) + 'px');
      f.style.setProperty('--y', (-Math.random() * (small ? 110 : 320) - 40) + 'px');
      f.style.setProperty('--r', (Math.random() * 360 - 180) + 'deg');
      document.body.appendChild(f);
      setTimeout(() => f.remove(), 1900);
    }
  }

  function reply(title, text) {
    answer.innerHTML = '';
    const b = document.createElement('b');
    b.textContent = title;
    answer.append(b, document.createTextNode(text));
    answer.classList.remove('show');
    void answer.offsetWidth;
    answer.classList.add('show');
  }

  $('b-yes').addEventListener('click', (e) => {
    reply("Thank you. Really.",
      "I won't waste this. You've just made my whole week, and I'm going to spend the next ones proving I meant every word.");
    burst(e.currentTarget, 40, false);
  });
  $('b-talk').addEventListener('click', () => reply("Of course. Whenever you're ready.",
    "Call or message me any time. This time I'll listen first and talk second, and you can say everything you need to say."));
  $('b-wait').addEventListener('click', () => reply("That's completely fair.",
    "No pressure at all. Take the time you need. I'm not going anywhere, and the coupons don't expire."));

  /* ---------- Scroll progress bar ---------- */
  const bar = $('progress');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
