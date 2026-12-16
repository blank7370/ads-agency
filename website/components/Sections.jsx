import { services, faqs, core } from '../lib/site';
import { Cta } from './Chrome';

export const photo = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=60`;

const rule = <span className="m-rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': '0s' }} />;

const tiles = [
  ['photo-1635273051937-a0ddef9573b6', 'Barber', "A barber trimming a customer's hair", 640],
  ['photo-1782038522371-a9c8455d6c3b', 'Florist', 'A florist holding a white peony', 420],
  ['photo-1615774925655-a0e97fc85c14', 'Electrician', 'An electrician testing a fuse board', 400],
  ['photo-1625489409904-324a5e9591e1', 'Baker', 'A baker setting rolls on a tray', 540],
  ['photo-1739117441029-9f2a8e59e8b2', 'Tailor', 'A tailor at a sewing machine', 340],
  ['photo-1619642737579-a7474bee1044', 'Mechanic', 'A mechanic working on an engine', 420],
  ['photo-1753351052617-62818ffc9173', 'Café owners', 'Two café owners behind their counter', 590],
  ['photo-1675034741473-afed58a142e8', 'Salon', "A hairdresser cutting a client's hair", 400],
];

export function Opening() {
  return (
    <section id="opening" className="opening">
      <div className="op-stage">
        <div className="op-tiles" data-8b-items=":scope > .op-tile" data-8b-fixed="8">
          {tiles.map(([id, label, alt, w]) => (
            <figure className="op-tile" key={id}>
              <div className="op-tile__frame m-photo"><img className="m-photo__img" src={photo(id, w)} alt={alt} /></div>
              <figcaption className="m-badge">{label}</figcaption>
            </figure>
          ))}
        </div>
        <div className="op-ground" aria-hidden="true" />
        <div className="op-cover">
          <div className="op-head">
            <h1 className="m-text-2 op-title">Ads that bring enquiries.</h1>
            <p className="m-text-4 op-lead">Google and Meta ads for small service businesses, run from Helsinki. Flat monthly fees from $599, judged on leads and sales, not clicks.</p>
          </div>
          <div className="op-actions">
            <Cta />
            <a className="m-link-2" href="#fees">See the fees</a>
          </div>
        </div>
      </div>
      <div className="op-second">
        <p className="m-text-2 op-statement">
          Your ads should do more than collect clicks, whether you <mark className="m-mark" style={{ '--mark-color': 'var(--color-3)' }}>cut hair</mark>, <mark className="m-mark" style={{ '--mark-color': 'var(--color-4)' }}>run a clinic</mark> or <mark className="m-mark" style={{ '--mark-color': 'var(--color-5)' }}>wire houses</mark>.
        </p>
        <ul className="op-ledger" data-8b-items=":scope > li">
          {[
            ['Flat fee', 'A set monthly price for your plan. On smaller budgets we gain nothing by getting you to spend more.'],
            ['Your accounts', 'You own the ad accounts and pay Google and Meta directly. We never hold your ad budget.'],
            ['Plain reports', 'A monthly report in plain English and a 30-minute call to go through it.'],
          ].map(([title, text]) => (
            <li key={title}><span className="m-rule" aria-hidden="true" /><span className="m-text-5">{title}</span><p className="m-text">{text}</p></li>
          ))}
        </ul>
        <a className="m-link-2 op-more" href="#month">See what a monthly report looks like</a>
      </div>
    </section>
  );
}

const weeks = [['Week 1', 18], ['Week 2', 22], ['Week 3', 27], ['Week 4', 31]];

export function Report() {
  const notes = [
    ['Leads, not clicks', 'How many enquiries the ads produced and what each one cost.'],
    ['Where they came from', 'Google and Meta side by side, so budget can move to what works.'],
    ['What we tested', 'Which new ads and changes ran, and what we learned from them.'],
    ['What happens next', 'The plan for the coming month, with anything we need from you.'],
  ];
  const Rows = ({ rows }) => (
    <dl className="mo-rows">
      {rows.map(([k, v, total]) => <div key={k} className={total ? 'is-total' : undefined}><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
  );
  return (
    <section id="month" className="month">
      <div className="mo-grid wrap grid">
        <div className="mo-intro">
          {rule}
          <h2 className="m-text-3">Your month, on one page.</h2>
          <p className="m-text mo-lead">What you spent, what it brought in and what we will do next. The figures here are an invented example, not a client result.</p>
        </div>
        <ol className="mo-notes" data-8b-items=":scope > li">
          {notes.map(([title, text], i) => (
            <li className="mo-note" key={title}><span className="mo-key" aria-hidden="true">{i + 1}</span><h3 className="m-text-4">{title}</h3><p className="m-text">{text}</p></li>
          ))}
        </ol>
        <article className="mo-sheet" aria-label="Sample monthly report with invented figures">
          <header className="mo-sheet__head">
            <p className="m-text-5">Sample report · invented figures</p>
            <p className="mo-client">Example Beauty Clinic</p>
            <p className="m-text-6">One month of Google and Meta ads</p>
          </header>
          <div className="mo-part" role="group" aria-label="1. Leads">
            <h3 className="m-text-5">1 · Leads</h3>
            <Rows rows={[['Ad spend', '$1,800'], ['Enquiries', '98'], ['Cost per enquiry', '$18.37', true]]} />
          </div>
          <div className="mo-part" role="group" aria-label="2. Sources">
            <h3 className="m-text-5">2 · Enquiries by week</h3>
            <div className="mo-cash">
              <p className="mo-big">98</p>
              <ol className="mo-bars" data-8b-items=":scope > .mo-bar" data-8b-fixed="4" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                {weeks.map(([label, v], i) => (
                  <li className="mo-bar" key={label} style={{ '--v': (v / 31).toFixed(3) }}><span className="mo-bar__fill" aria-hidden="true" /><data className="sr-only" value={v}>{label}: {v}</data><span className="mo-bar__label" aria-hidden="true">{i + 1}</span></li>
                ))}
              </ol>
            </div>
            <Rows rows={[['Google Ads', '57'], ['Meta Ads', '41']]} />
          </div>
          <div className="mo-part" role="group" aria-label="3. Tests">
            <h3 className="m-text-5">3 · What we tested</h3>
            <Rows rows={[['Offer in the headline', 'kept'], ['Broad keyword group', 'paused']]} />
          </div>
          <div className="mo-part" role="group" aria-label="4. Next">
            <h3 className="m-text-5">4 · Next</h3>
            <p className="mo-pot">Move budget to the campaign with the lowest cost per booking.</p>
          </div>
        </article>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="services">
      <div className="sv-head wrap grid">
        {rule}
        <h2 className="m-text-3">Three jobs, done properly.</h2>
        <p className="m-text">Google, Meta or both, with the tracking that tells you what is working.</p>
      </div>
      <div className="sv-slabs" data-8b-items=":scope > .sv-slab" data-8b-fixed="3">
        {services.map((s) => (
          <article key={s.slug} className="sv-slab" style={{ '--slab-color': s.color, '--photo-tint': s.tint }}>
            <div className="sv-slab__in wrap grid">
              <span className="m-rule" aria-hidden="true" />
              <h3 className="m-text-2 sv-name">{s.name}</h3>
              <div className="sv-copy"><p className="m-text-4">{s.lead}</p><p className="m-text">{s.text}</p></div>
              <div className="sv-photo m-photo"><img className="m-photo__img" src={photo(s.img, 770)} alt={s.alt} loading="lazy" /><span className="sv-dots" aria-hidden="true" /></div>
              <div className="sv-list">
                <p className="m-text-5">Included</p>
                <ul className="m-text" data-8b-items=":scope > li">{s.list.map((x) => <li key={x}>{x}</li>)}</ul>
                <a className="m-btn" href={`/${s.slug}/`}><span className="m-btn__label">More about {s.name}</span><span className="m-btn__arrow" aria-hidden="true">→</span></a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Steps() {
  const steps = [
    ['Free audit call', 'Twenty minutes on your accounts and goals. You hear the three biggest problems we can see.'],
    ['Setup', 'Tracking, audit and account build for a one-off $599 fee. Tracking is fixed before money is spent on new campaigns.'],
    ['Run and improve', 'Weekly optimisation, new creative every month, one report and one review call a month.'],
  ];
  return (
    <section id="switch" className="switch">
      <div className="sw wrap grid">
        <figure className="sw-photo m-photo" data-8b-motion="tint" style={{ '--tint-delay': '0s' }}><img className="m-photo__img" src={photo('photo-1753351052617-62818ffc9173', 1270)} alt="Two business owners behind their counter" loading="lazy" /></figure>
        <div className="sw-copy">
          {rule}
          <h2 className="m-text-3">Starting takes <mark className="m-mark" style={{ '--mark-color': 'var(--color-3)', '--mark-delay': '0s' }} data-8b-motion="mark">one short call.</mark></h2>
          <p className="m-text">Whether you have run ads for years or never, this is the whole process.</p>
          <ol className="sw-steps" data-8b-items=":scope > li">
            {steps.map(([title, text], i) => (
              <li key={title}>{rule}<span className="sw-num">{i + 1}</span><div><h3 className="m-text-4">{title}</h3><p className="m-text">{text}</p></div></li>
            ))}
          </ol>
          <a className="m-link" href="/free-ad-audit/">Book the call</a>
        </div>
      </div>
    </section>
  );
}

export function Faq({ items = faqs }) {
  return (
    <section id="faq" className="faq">
      <div className="fq wrap grid">
        <div className="fq-head">
          {rule}
          <h2 className="m-text-3">Questions people ask before they start.</h2>
          <p className="m-text">Anything else, ask on the free call.</p>
        </div>
        <div className="fq-list" data-8b-items=":scope > details">
          {items.map(([q, a]) => (
            <details className="fq-item" key={q}>
              <summary><span className="m-text-4">{q}</span><span className="fq-icon m-icon" aria-hidden="true"><span>+</span></span></summary>
              <p className="m-text fq-a">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PageHead({ kicker, title, lead, children, color = 'var(--color-4)' }) {
  return (
    <section className="page-head wrap" style={{ '--head-color': color }}>
      <p className="m-text-5">{kicker}</p>
      <h1 className="m-text-2">{title}</h1>
      {lead && <p className="m-text-4 page-head__lead">{lead}</p>}
      {children ?? <Cta className="page-head__cta" />}
    </section>
  );
}

export function Cards({ items }) {
  return (
    <ul className="cards wrap">
      {items.map(([title, text]) => <li key={title}><h2 className="m-text-4">{title}</h2><p className="m-text">{text}</p></li>)}
    </ul>
  );
}

export function CtaBand() {
  return (
    <section className="band wrap">
      <h2 className="m-text-3">Find out what is wasting your budget.</h2>
      <p className="m-text">A free 20-minute call. No written report and no obligation.</p>
      <Cta />
    </section>
  );
}

export function ServicePage({ slug }) {
  const s = services.find((x) => x.slug === slug);
  return (
    <>
      <PageHead kicker={s.name} title={s.lead} lead={s.text} color={s.color}>
        {slug === 'tracking' ? <Cta className="page-head__cta">Book a call</Cta> : undefined}
      </PageHead>
      <Cards items={s.list.map((x, i) => [`0${i + 1}`, x])} />
      <section className="prose wrap">
        <h2 className="m-text-3">With every management plan</h2>
        <ul>{core.map((x) => <li key={x}>{x}</li>)}</ul>
        <p><a className="m-link" href="/pricing/">See the fees</a></p>
      </section>
      <CtaBand />
    </>
  );
}
