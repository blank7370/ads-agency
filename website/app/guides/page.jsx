import { PageHead } from '../../components/Sections';

export const metadata = { title: 'Guides', description: 'Plain answers about Google Ads and Meta ads.' };

export default function Page() {
  return (
    <>
      <PageHead kicker="Guides" title="Plain answers about ads." color="var(--color-5)" />
      <section className="prose wrap">
        <h2 className="m-text-4"><a className="m-link" href="/guides/how-much-to-spend-on-google-ads/">How much should I spend on Google Ads?</a></h2>
        <p>Work backwards from the customers you want.</p>
      </section>
    </>
  );
}
