import Fees from '../../components/Fees';
import { Faq, CtaBand } from '../../components/Sections';
import { core } from '../../lib/site';

export const metadata = { title: 'Pricing', description: 'Flat monthly fees for Google Ads and Meta ads management, from $599.' };

export default function Page() {
  return (
    <>
      <div style={{ paddingTop: 48 }}><Fees heading="h1" /></div>
      <section className="prose wrap">
        <h2 className="m-text-3">Every plan includes</h2>
        <ul>{core.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
      <Faq />
      <CtaBand />
    </>
  );
}
