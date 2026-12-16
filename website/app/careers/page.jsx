import { PageHead, Cards } from '../../components/Sections';
import { site } from '../../lib/site';

export const metadata = { title: 'Careers', description: 'Paid media jobs in Helsinki at Reserved Route, with pay ranges shown.' };

const roles = [
  {
    title: 'Head of Paid and managing director',
    pay: '€50,000 to €60,000 a year',
    when: 'First hire, before the first client',
    text: 'You run client work from day one and help build the agency.',
    does: ['Run client accounts on Google and Meta', 'Sit on the board and sign for the company in Finland', 'Set how we onboard, check accounts and report', 'Hire and lead the paid media team as we grow'],
    wants: ['Hands-on Google Ads and Meta ads experience', 'Comfortable talking with business owners about cost per lead and profit', 'Clear written English. Finnish helps with local clients', 'Lives in the EU or EEA, because of the board role'],
  },
  {
    title: 'PPC / Paid Social Executive',
    pay: '€36,000 to €46,000 a year',
    when: 'Opens once we have about 8 clients',
    text: 'You look after your own group of small business accounts.',
    does: ['Run 12 to 15 small accounts day to day', 'Optimise every week and test new creative every month', 'Write plain-English monthly reports', 'Join review calls with clients'],
    wants: ['Experience on real or practice ad accounts', 'You check tracking and data before changing things', 'Comfortable with numbers and clear writing', 'Ideas for ad hooks and offers to test'],
  },
];

function Apply({ role, dark }) {
  if (!site.hiringEmail) return <p className="note m-text">Applications are not open yet.</p>;
  return (
    <a className={`m-btn-2${dark ? ' page-head__cta' : ''}`} href={`mailto:${site.hiringEmail}?subject=${encodeURIComponent(`Application: ${role}`)}`}>
      <span className="m-btn-2__label">Apply by email</span><span className="m-btn-2__icon" aria-hidden="true">+</span>
    </a>
  );
}

export default function Page() {
  return (
    <>
      <PageHead kicker="Careers" title="Good judgement beats a long CV." lead="Paid media roles in Helsinki, with pay ranges shown up front. We hire for judgement, numbers and clear writing.">
        <a className="m-btn-2 page-head__cta" href="#roles"><span className="m-btn-2__label">See the roles</span><span className="m-btn-2__icon" aria-hidden="true">+</span></a>
      </PageHead>

      <section id="roles" className="roles wrap">
        <h2 className="m-text-3">Roles</h2>
        {roles.map((r) => (
          <article key={r.title} className="role">
            <div className="role__head">
              <h3 className="m-text-4">{r.title}</h3>
              <p className="m-text"><strong>{r.pay}</strong></p>
              <p className="m-text">Helsinki, hybrid</p>
              <p className="m-text-6">{r.when}</p>
            </div>
            <div className="role__body">
              <p className="m-text-4">{r.text}</p>
              <div className="role__cols">
                <div><p className="m-text-5">You will</p><ul>{r.does.map((x) => <li key={x}>{x}</li>)}</ul></div>
                <div><p className="m-text-5">We look for</p><ul>{r.wants.map((x) => <li key={x}>{x}</li>)}</ul></div>
              </div>
              <Apply role={r.title} />
            </div>
          </article>
        ))}
        <p className="m-text">Google Ads Search and Meta Certified Media Buying Professional certificates are wanted, or be willing to get them within 60 days. You need the right to work in Finland.</p>
      </section>

      <Cards items={[
        ['A bonus tied to results', 'A quarterly bonus based on client retention and client results, never on how much clients spend.'],
        ['Paid learning', 'We pay for certifications and one course or conference a year.'],
        ['Your own clients', 'You own your accounts, with a clear path from Executive to Manager.'],
        ['Hybrid work', 'Work on accounts from home, with one team day a week in Helsinki.'],
      ]} />

      <section className="prose wrap">
        <h2 className="m-text-3">How we hire</h2>
        <ul>
          <li>1. A short application with three questions</li>
          <li>2. A recorded one-way video interview of about 20 minutes</li>
          <li>3. A practical task of 2 to 3 hours, paid $60 to $120</li>
          <li>4. A 45-minute video call about your task and a live problem</li>
          <li>5. References, right-to-work check and a written offer</li>
        </ul>
        <p>AI helps us review the recorded interview. A person reviews every candidate and makes every decision. You can ask for a written or phone alternative, or other reasonable adjustments. See our <a className="m-link" href="/privacy/">privacy policy</a>.</p>
      </section>
    </>
  );
}
