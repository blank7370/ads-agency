'use client';
import { useEffect, useState } from 'react';
import { site } from '../lib/site';

const KEY = 'rr-consent';

function loadTags() {
  if (document.getElementById('gtm')) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.id = 'gtm';
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(site.gtmId)}`;
  document.head.append(s);
}

export default function Consent() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!site.gtmId) return;
    const choice = localStorage.getItem(KEY);
    if (choice === 'yes') loadTags();
    else if (!choice) setOpen(true);
  }, []);
  if (!open) return null;
  const choose = (value) => {
    localStorage.setItem(KEY, value);
    setOpen(false);
    if (value === 'yes') loadTags();
  };
  return (
    <div className="consent" role="region" aria-label="Cookie choice">
      <p className="m-text-6">We would like to use analytics and advertising cookies to measure how this site and our ads perform. <a href="/cookies/">Cookie policy</a></p>
      <button type="button" className="m-icon" onClick={() => choose('yes')}>Accept</button>
      <button type="button" className="m-icon" onClick={() => choose('no')}>Reject</button>
    </div>
  );
}

export function ResetConsent() {
  return <button type="button" className="m-icon" onClick={() => { localStorage.removeItem(KEY); location.reload(); }}>Change my cookie choice</button>;
}
