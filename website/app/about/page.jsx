import { PageHead, Cards, CtaBand } from '../../components/Sections';

export const metadata = { title: 'About', description: 'A Helsinki agency running Google Ads and Meta ads for small service businesses.' };

export default function Page() {
  return (
    <>
      <PageHead kicker="About" title="A small agency in Helsinki." lead="We run Google Ads and Meta ads for small service businesses, starting with Helsinki and the Nordics and working with clients abroad." />
      <Cards items={[
        ['Measured on outcomes', 'Leads and sales are what we report. Clicks and impressions are only a means.'],
        ['Tracking first', 'We fix measurement before we ask you to spend more.'],
        ['You stay in control', 'Your accounts, your card, your data. We work through partner access.'],
        ['Your time zone', 'Calls are booked at a time that works where you are.'],
      ]} />
      <CtaBand />
    </>
  );
}
