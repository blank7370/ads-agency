/* Generated from the Tallyhouse template by 8B (MIT). See THIRD_PARTY.md. */
/* section-script:nav */
(() => {
  const nav = document.getElementById('nav');
  const toggle = nav.querySelector('.nav__menu');
  const menu = nav.querySelector('.menu');
  const close = menu.querySelector('.menu__close');
  const setOpen = open => {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) { window.motionKit?.wheel?.stop(); close.focus(); } else { window.motionKit?.wheel?.start(); }
  };
  toggle.addEventListener('click', () => setOpen(true));
  close.addEventListener('click', () => { setOpen(false); toggle.focus(); });
  menu.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !menu.hidden) { setOpen(false); toggle.focus(); } });
  let last = window.scrollY, travel = 0, ticking = false;
  const update = () => {
    ticking = false;
    const y = window.scrollY, delta = y - last;
    last = y;
    if (!delta) return;
    travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
    if (y < 80) nav.classList.remove('is-hidden');
    else if (travel > 24) nav.classList.add('is-hidden');
    else if (travel < -24) nav.classList.remove('is-hidden');
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  nav.addEventListener('focusin', () => nav.classList.remove('is-hidden'));
})();

/* section-script:opening */
if (document.querySelector('#opening')) {
(() => {
  const stage = document.querySelector('#opening .op-stage');
  if (!('IntersectionObserver' in window)) return;
  new IntersectionObserver(([entry]) => stage.classList.toggle('is-idle', !entry.isIntersecting)).observe(stage);
})();
}

/* motion-kit */
(() => {
const live = document.documentElement.hasAttribute('data-8b-live');
const measures = new Set();
let queued = false;
const run = fn => { try { fn(); } catch (error) { console.error('[motion-kit] measure failed', error); } };
const remeasure = () => {
if (queued) return;
queued = true;
requestAnimationFrame(() => { queued = false; measures.forEach(run); realign(); });
};
const realign = () => document.getAnimations().forEach(animation => {
if (animation.timeline && animation.timeline !== document.timeline && animation.playState === 'running') { animation.pause(); animation.play(); }
});
window.motionKit = {
live,
box(element) {
if (!(element instanceof HTMLElement)) { const r = element.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; }
let x = 0, y = 0, node = element;
while (node) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent; }
return { x, y, w: element.offsetWidth, h: element.offsetHeight };
},
set(element, vars) { for (const [name, value] of Object.entries(vars)) element.style.setProperty(name, String(value)); },
measure(fn) { if (!live) return; measures.add(fn); run(fn); },
scene(id, fn) {
if (!live) return;
try { fn(); } catch (error) {
console.error(`[motion-kit] scene ${id} failed; its section stays static`, error);
document.querySelector(`style[data-8b-part="scene:${id}"]`)?.setAttribute('media', 'not all');
}
}
};
if (!live) { window.motionReady = Promise.resolve(); return; }
const number = () => document.querySelectorAll('[data-8b-items]').forEach(group => {
let items;
try { items = [...group.querySelectorAll(group.getAttribute('data-8b-items'))]; } catch { return; }
items.forEach((item, index) => { item.style.setProperty('--i', index); item.style.setProperty('--n', items.length); });
});
number();
measures.add(number);
requestAnimationFrame(realign);
new ResizeObserver(remeasure).observe(document.body);
document.fonts?.ready.then(remeasure);
addEventListener('load', remeasure);
window.motionReady = (document.fonts?.ready ?? Promise.resolve()).then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
})();
(() => {
const kit = window.motionKit;
if (!kit.live || !matchMedia('(pointer: fine)').matches) return;
let target = scrollY, current = scrollY, last = 0, running = false, paused = false;
const inner = (node, dy) => {
for (; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
if (!/(auto|scroll)/.test(getComputedStyle(node).overflowY) || node.scrollHeight <= node.clientHeight) continue;
if (dy > 0 ? node.scrollTop + node.clientHeight < node.scrollHeight - 1 : node.scrollTop > 0) return true;
}
return false;
};
const step = now => {
current += (target - current) * (1 - Math.exp(-5.3 * Math.min(0.05, (now - last) / 1000)));
last = now;
if (Math.abs(target - current) < 0.5) current = target;
scrollTo({ top: current, behavior: 'instant' });
if (current !== target) requestAnimationFrame(step); else running = false;
};
addEventListener('wheel', event => {
if (paused || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || inner(event.target, event.deltaY)) return;
event.preventDefault();
if (!running) target = current = scrollY;
const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? innerHeight : 1;
target = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, target + event.deltaY * unit * 0.95));
if (!running) { running = true; last = performance.now(); requestAnimationFrame(step); }
}, { passive: false });
kit.wheel = { stop() { paused = true; }, start() { paused = false; } };
})();
(() => {
const kit = window.motionKit;
if (!kit.live) return;
const at = element => {
const own = /^(\d{1,3}(?:\.\d+)?)%$/.exec((element.getAttribute('data-8b-enter') || '').trim());
return own && +own[1] <= 100 ? own[1] / 100 : 0.88;
};
let pending = [...document.querySelectorAll('[data-8b-motion]')].map(element => ({ element, y: 0, at: at(element) }));
let queued = false;
const check = () => {
queued = false;
pending = pending.filter(item => {
if (item.y > scrollY + innerHeight * item.at) return true;
item.element.classList.add('is-in');
return false;
});
};
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(check); } };
kit.measure(() => { pending.forEach(item => { item.y = kit.box(item.element).y; }); queue(); });
addEventListener('scroll', queue, { passive: true });
})();
(() => {
if (!window.motionKit.live) return;
const sheet = new CSSStyleSheet();
sheet.replaceSync('[data-8b-off],[data-8b-off]::before,[data-8b-off]::after{animation-play-state:paused!important}');
document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
const watch = new IntersectionObserver(entries => entries.forEach(entry => entry.target.toggleAttribute('data-8b-off', !entry.isIntersecting)));
const watched = new WeakSet();
const scan = () => document.getAnimations().forEach(animation => {
const element = animation.effect?.target;
if (!element || watched.has(element) || animation.effect.getTiming().iterations !== Infinity || animation.timeline !== document.timeline) return;
watched.add(element);
watch.observe(element);
});
scan();
addEventListener('load', scan);
document.addEventListener('animationstart', scan, true);
})();
(() => {
const kit = window.motionKit;
kit.track = () => {};
if (!kit.live) return;
const named = { top: 0, center: 0.5, bottom: 1 };
const point = text => text.trim().split(/\s+/).map(word => named[word] ?? parseFloat(word) / 100);
kit.track = (element, start, end, fn) => {
const [s0, v0] = point(start), [s1, v1] = point(end);
let queued = false;
const run = () => {
queued = false;
const box = element.getBoundingClientRect(), vh = innerHeight;
const d0 = box.top + box.height * s0 - vh * v0, d1 = box.top + box.height * s1 - vh * v1;
fn(d1 === d0 ? (d0 <= 0 ? 1 : 0) : Math.min(1, Math.max(0, -d0 / (d1 - d0))));
};
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(run); } }, { passive: true });
kit.measure(run);
};
})();

/* scene-script:opening-cover */
if (document.querySelector('#opening')) {
motionKit.scene('opening-cover', () => {
  const section = document.getElementById('opening');
  const stage = section.querySelector('.op-stage');
  const cover = stage.querySelector('.op-cover');
  const tiles = [...stage.querySelectorAll('.op-tile')];
  motionKit.measure(() => {
    const s = motionKit.box(stage), c = motionKit.box(cover);
    const cx = c.x + c.w / 2, cy = c.y + c.h / 2;
    tiles.forEach(tile => {
      const t = motionKit.box(tile);
      const dx = t.x + t.w / 2 - cx, dy = t.y + t.h / 2 - cy, len = Math.hypot(dx, dy) || 1;
      motionKit.set(tile, { '--opening-dx': (dx / len * s.w * 0.5).toFixed(2) + 'px', '--opening-dy': (dy / len * s.h * 0.5).toFixed(2) + 'px' });
    });
  });
});
}

/* scene-script:month-walk */
if (document.querySelector('#month')) {
motionKit.scene('month-walk', () => {
  if (!motionKit.live) return;
  const section = document.getElementById('month');
  const sheet = section.querySelector('.mo-sheet');
  const parts = [...sheet.querySelectorAll('.mo-part')];
  const notes = [...section.querySelectorAll('.mo-note')];
  const keys = notes.map(note => note.querySelector('.mo-key'));
  const cash = parts.findIndex(part => part.querySelector('.mo-bar__fill'));
  const band = document.createElement('span');
  band.className = 'mo-band';
  band.setAttribute('aria-hidden', 'true');
  sheet.prepend(band);
  const reached = { notes: notes.map(() => false), parts: parts.map(() => false) };
  const update = () => {
    const steps = matchMedia('(min-width: 900px)').matches ? reached.notes : reached.parts;
    const index = steps.lastIndexOf(true);
    keys.forEach((key, i) => key?.classList.toggle('is-on', i === index));
    const part = parts[index];
    if (part) motionKit.set(band, { '--month-band-y': (part.offsetTop - 6) + 'px', '--month-band-s': ((part.offsetHeight + 12) / 100).toFixed(4) });
    sheet.toggleAttribute('data-lit', Boolean(part));
    sheet.toggleAttribute('data-cash', cash >= 0 && index >= cash);
  };
  for (const [name, steps] of Object.entries({ notes, parts })) steps.forEach((step, i) => motionKit.track(step, 'top 58%', 'bottom 58%', progress => {
    reached[name][i] = progress > 0;
    update();
  }));
});
}

/* scene-script:services-clarity */
if (document.querySelector('#services')) {
motionKit.scene('services-clarity', () => {
  const list = document.querySelector('#services .sv-slabs');
  const slabs = [...list.querySelectorAll('.sv-slab')];
  motionKit.measure(() => {
    let at = 0;
    slabs.forEach(slab => {
      const height = slab.offsetHeight;
      motionKit.set(slab, { '--services-at': at + 'px', '--services-next': (at + height) + 'px' });
      at += height;
    });
  });
});
}

/* scene-script:fees-rise */
motionKit.scene('fees-rise', () => {
  const plans = [...document.querySelectorAll('#fees .fe-plan')];
  motionKit.measure(() => plans.forEach(plan => motionKit.set(plan, { '--fees-rise': (plan.querySelector('.fe-fill')?.offsetHeight || 0) + 'px' })));
});

