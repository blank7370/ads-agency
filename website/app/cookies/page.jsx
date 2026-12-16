import { ResetConsent } from '../../components/Consent';

export const metadata = { title: 'Cookie policy' };

export default function Page() {
  return (
    <article className="prose wrap" style={{ paddingTop: 112 }}>
      <h1 className="m-text-3">Cookie policy</h1>
      <p className="note">Draft. It needs review before launch, with the exact cookie list once tags are live.</p>
      <p>We store your cookie choice in your browser. Analytics and advertising tags (Google Analytics 4 and the Meta pixel, loaded through Google Tag Manager) run only if you accept. Rejecting does not limit the site.</p>
      <p>An embedded booking tool may set its own cookies needed to make a booking.</p>
      <p><ResetConsent /></p>
    </article>
  );
}
