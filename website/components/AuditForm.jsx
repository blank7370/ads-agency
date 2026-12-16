'use client';
import { useState } from 'react';
import { site } from '../lib/site';

const connected = Boolean(site.hubspotPortal && site.hubspotForm);

export default function AuditForm() {
  const [state, setState] = useState('idle');

  async function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const platforms = data.getAll('platforms').join(';');
    const fields = ['firstname', 'email', 'website', 'monthly_ad_spend', 'main_goal']
      .map((name) => ({ name, value: String(data.get(name) || '') }))
      .concat({ name: 'platforms', value: platforms });
    setState('sending');
    try {
      const res = await fetch(`https://api-eu1.hsforms.com/submissions/v3/integration/submit/${site.hubspotPortal}/${site.hubspotForm}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields, context: { pageUri: location.href, pageName: document.title } }),
      });
      if (!res.ok) throw new Error(String(res.status));
      window.dataLayer?.push({ event: 'audit_form_submitted' });
      location.assign('/free-ad-audit/thank-you/');
    } catch {
      setState('error');
    }
  }

  return (
    <form className="ct-form" onSubmit={submit}>
      <div className="ct-pair">
        <label className="m-field"><span className="m-field__label">Your name</span><input className="m-field__input" name="firstname" autoComplete="given-name" required /></label>
        <label className="m-field"><span className="m-field__label">Email</span><input className="m-field__input" name="email" type="email" autoComplete="email" required /></label>
      </div>
      <label className="m-field"><span className="m-field__label">Website</span><input className="m-field__input" name="website" inputMode="url" placeholder="yourbusiness.com" required /></label>
      <label className="m-field">
        <span className="m-field__label">Monthly ad spend</span>
        <select className="m-field__input" name="monthly_ad_spend" required defaultValue="">
          <option value="" disabled>Choose one</option>
          {['Not advertising yet', 'Under $600', '$600 to $2,500', '$2,500 to $10,000', '$10,000 to $30,000', 'Over $30,000'].map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
      <fieldset className="ct-choices">
        <legend className="m-text-5">Platforms</legend>
        {[['Google Ads', 'var(--color-3)'], ['Meta Ads', 'var(--color-5)'], ['Not sure', 'var(--color-4)']].map(([x, c]) => (
          <label key={x} className="ct-choice" style={{ '--choice-color': c }}><input type="checkbox" name="platforms" value={x} />{x}</label>
        ))}
      </fieldset>
      <label className="m-field"><span className="m-field__label">Your main goal</span><textarea className="m-field__input" name="main_goal" rows={3} required /></label>
      <button className="m-btn-2" type="submit" disabled={!connected || state === 'sending'}>
        <span className="m-btn-2__label">{state === 'sending' ? 'Sending…' : 'Submit and book a slot'}</span>
        <span className="m-btn-2__icon" aria-hidden="true">+</span>
      </button>
      {!connected && <p className="ct-status" role="status">This form is not open yet.{site.email && <> Email <a href={`mailto:${site.email}`}>{site.email}</a> instead.</>}</p>}
      {state === 'error' && <p className="ct-status" role="alert">Your request did not send. Please try again.{site.email && ` You can also email ${site.email}.`}</p>}
      <p className="ct-note m-text-6">We use these details to prepare for and arrange your call. See our <a href="/privacy/">privacy policy</a>.</p>
    </form>
  );
}
