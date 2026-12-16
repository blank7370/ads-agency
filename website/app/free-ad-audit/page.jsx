import AuditForm from '../../components/AuditForm';

export const metadata = { title: 'Free ad audit', description: 'A free 20-minute call covering the three biggest problems in your Google and Meta ads.' };

export default function Page() {
  return (
    <section id="contact" className="contact audit">
      <div className="ct wrap grid">
        <div className="ct-copy">
          <span className="m-rule" aria-hidden="true" />
          <h1 className="m-text-2 ct-title">A free <mark className="m-mark" style={{ '--mark-color': 'var(--color-3)' }}>ad audit</mark>.</h1>
          <p className="m-text">A 20-minute call covering the three biggest problems we can see. There is no written report. If you want one, ask about the $249 Ad Account Audit.</p>
          <dl className="ct-details m-text">
            <div><dt className="m-text-5">Bring</dt><dd>Your website and a rough monthly ad spend</dd></div>
            <div><dt className="m-text-5">Helpful</dt><dd>Access to view your ad accounts, if you have them</dd></div>
            <div><dt className="m-text-5">Length</dt><dd>20 minutes, in your time zone</dd></div>
          </dl>
        </div>
        <AuditForm />
      </div>
    </section>
  );
}
