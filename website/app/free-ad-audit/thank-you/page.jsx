import { PageHead } from '../../../components/Sections';
import { site } from '../../../lib/site';

export const metadata = { title: 'Pick a time', robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHead kicker="Request received" title="Now pick a time." lead={site.bookingUrl ? 'Choose a 20-minute slot below.' : 'We will email you to arrange your 20-minute call.'}>
        <a className="m-link" href="/">Back to the home page</a>
      </PageHead>
      {site.bookingUrl && <section className="prose wrap"><iframe className="booking" src={site.bookingUrl} title="Book your call" /></section>}
    </>
  );
}
