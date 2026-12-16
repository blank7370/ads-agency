import { PageHead, CtaBand } from '../../../components/Sections';

export const metadata = { title: 'How much should I spend on Google Ads?', description: 'Work out a Google Ads budget from the number of customers you want.' };

export default function Page() {
  return (
    <>
      <PageHead kicker="Guide" title="How much should I spend on Google Ads?" lead="There is no right number for everyone. There is a simple way to find yours." color="var(--color-5)" />
      <article className="prose wrap">
        <h2 className="m-text-3">Work backwards</h2>
        <ul>
          <li>Decide how many new customers you want each month</li>
          <li>Estimate how many enquiries it takes to win one customer</li>
          <li>Estimate what one enquiry costs</li>
          <li>Multiply the three together</li>
        </ul>
        <h2 className="m-text-3">An example</h2>
        <p>These numbers are invented to show the sum. Say you want 10 customers, one in four enquiries becomes a customer and an enquiry costs $30. You need 40 enquiries, so about $1,200 a month in ad spend.</p>
        <h2 className="m-text-3">Then check it pays</h2>
        <p>In the example each customer costs $120 in ads, before any management fee. Compare the total cost with the profit a customer brings. If it does not add up, fix the offer, the landing page or the follow-up before raising the budget.</p>
        <p>Once real data comes in, replace your estimates with measured figures. That needs tracking that records enquiries, not only clicks.</p>
      </article>
      <CtaBand />
    </>
  );
}
