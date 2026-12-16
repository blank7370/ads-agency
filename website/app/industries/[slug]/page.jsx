import { PageHead, Cards, CtaBand } from '../../../components/Sections';
import { industries } from '../../../lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => industries.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const i = industries.find((x) => x.slug === slug);
  return { title: i.title, description: i.lead };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const i = industries.find((x) => x.slug === slug);
  return (
    <>
      <PageHead kicker={i.name} title={i.title} lead={i.lead} color="var(--color-5)" />
      <Cards items={i.points} />
      <CtaBand />
    </>
  );
}
