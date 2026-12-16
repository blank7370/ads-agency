'use client';
import { useState } from 'react';
import { plans, USD_PER_EUR } from '../lib/site';

export default function Fees({ heading = 'h2' }) {
  const [cur, setCur] = useState('USD');
  const money = (usd) =>
    cur === 'USD' ? `$${usd.toLocaleString('en-US')}` : `€${Math.round(usd / USD_PER_EUR).toLocaleString('en-US')}`;
  const H = heading;
  const max = Math.max(...plans.map((p) => p.usd));
  return (
    <section id="fees" className="fees">
      <div className="wrap">
        <div className="fe-head grid">
          <span className="m-rule" aria-hidden="true" />
          <H className="m-text-3">Flat monthly fees. The height of each block is its price.</H>
          <p className="m-text">Prices exclude VAT and ad spend. A one-off {money(599)} setup fee covers tracking, audit and account build.</p>
          <div className="fe-switch" role="group" aria-label="Currency">
            {['USD', 'EUR'].map((c) => <button key={c} type="button" className="m-icon" aria-pressed={cur === c} onClick={() => setCur(c)}>{c}</button>)}
            {cur === 'EUR' && <span className="m-text-6">Euro figures are converted at about $1.08 to €1.</span>}
          </div>
        </div>
        <div className="fe-plans" data-8b-items=":scope > .fe-plan">
          {plans.map((p) => (
            <article key={p.name} className="fe-plan" style={{ '--plan-color': p.color, '--h': (p.usd / max).toFixed(3) }}>
              <div className="fe-stage">
                <span className="fe-fill" aria-hidden="true" />
                <div className="fe-top">
                  <h3 className="m-text-4">{p.name}</h3>
                  <p className="fe-price"><small>{p.from ? 'from ' : ''}</small>{money(p.usd)}<small>a month</small></p>
                </div>
              </div>
              <ul className="fe-list m-text" data-8b-items=":scope > li">
                <li>{p.platforms}</li>
                <li>{p.spend} {p.min ? `${money(p.min)} to ` : ''}{money(p.max)} a month</li>
                {p.extra && <li>{money(p.usd)} {p.extra}</li>}
                <li>Term: {p.contract}</li>
              </ul>
              <a className="m-btn" href="/free-ad-audit/"><span className="m-btn__label">Choose {p.name}</span><span className="m-btn__arrow" aria-hidden="true">→</span></a>
            </article>
          ))}
        </div>
        <div className="fe-audit">
          <h3 className="m-text-4">Ad Account Audit, {money(249)}</h3>
          <p className="m-text">A full written review of your ad accounts and tracking with a prioritised fix plan, credited against the setup fee if you sign.</p>
        </div>
      </div>
    </section>
  );
}
