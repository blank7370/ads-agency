export const metadata = { title: 'Terms of business' };

export default function Page() {
  return (
    <article className="prose wrap" style={{ paddingTop: 112 }}>
      <h1 className="m-text-3">Terms of business</h1>
      <p className="note">Draft summary. The client contract, reviewed by a Finnish lawyer, is what binds both sides.</p>
      <ul>
        <li>Starter and Growth plans run for 3 months, then roll every 30 days. Scale and Enterprise run for 6 months, then roll</li>
        <li>The monthly fee is paid in advance by card or direct debit. The setup fee is paid upfront</li>
        <li>You pay Google and Meta for ad spend directly. We do not hold or advance it</li>
        <li>You own your ad accounts and data. We work through partner access, removed when the work ends</li>
        <li>Prices are in US dollars and exclude VAT. European clients can be invoiced in euros</li>
        <li>We do not guarantee a particular number of leads, sales or return on ad spend</li>
        <li>A data processing agreement is signed with every client</li>
      </ul>
    </article>
  );
}
