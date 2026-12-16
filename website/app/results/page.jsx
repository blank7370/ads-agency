import { PageHead, Cards, CtaBand } from '../../components/Sections';

export const metadata = { title: 'Results', description: 'How Reserved Route reports results.' };

export default function Page() {
  return (
    <>
      <PageHead kicker="Results" title="Real numbers, or none." lead="We are new and have no published case studies yet. When we do, each will be a real client who agreed to it." />
      <Cards items={[
        ['The problem', 'What the business needed and what was going wrong in its accounts.'],
        ['What we changed', 'Tracking, structure, budget and creative, in plain words.'],
        ['Before and after', 'Cost per lead before and after, with the period and the ad spend stated.'],
      ]} />
      <CtaBand />
    </>
  );
}
