import { site } from '../../lib/site';

export const metadata = { title: 'Privacy policy' };

export default function Page() {
  return (
    <article className="prose wrap" style={{ paddingTop: 112 }}>
      <h1 className="m-text-3">Privacy policy</h1>
      <p className="note">Draft. It needs review by a Finnish lawyer before launch.</p>
      <h2 className="m-text-4">Who we are</h2>
      <p>Reserved Route, Helsinki, Finland{site.yTunnus && `, Y-tunnus ${site.yTunnus}`}. {site.email ? `Contact: ${site.email}.` : ''}</p>
      <h2 className="m-text-4">What we collect and why</h2>
      <ul>
        <li>Audit form: name, email, website, ad spend, platforms and goal, to arrange and prepare your call</li>
        <li>Job applications: your details, answers and any interview recording, to decide on your application. A person makes every decision</li>
        <li>Analytics and advertising cookies, only if you accept them</li>
      </ul>
      <h2 className="m-text-4">Legal basis</h2>
      <p>Steps you ask us to take before a contract, our legitimate interest in replying to enquiries and hiring, and your consent for cookies.</p>
      <h2 className="m-text-4">Who processes it</h2>
      <p>HubSpot (enquiries), our booking tool, Google and Meta (only after cookie consent), and our hosting provider. Photos on this site load from Unsplash, which receives your IP address. Some providers process data outside the EEA under approved safeguards.</p>
      <h2 className="m-text-4">How long we keep it</h2>
      <p>Candidate data is deleted after 6 months. Enquiry data is kept while we are in contact with you, then deleted on request or when no longer needed.</p>
      <h2 className="m-text-4">Your rights</h2>
      <p>You can ask to see, correct, delete or move your data, object to its use and withdraw consent. You can complain to the Office of the Data Protection Ombudsman in Finland (tietosuoja.fi).</p>
    </article>
  );
}
