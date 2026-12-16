import { PageHead } from '../components/Sections';

export default function NotFound() {
  return <PageHead kicker="404" title="This route is not reserved." lead="The page you asked for does not exist."><a className="m-link" href="/">Back to the home page</a></PageHead>;
}
