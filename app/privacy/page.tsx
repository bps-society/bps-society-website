import Link from 'next/link';
import { society } from '../../lib/society';

export const metadata = {
  title: 'Privacy and payments | BPS Society',
};

export default function Privacy() {
  return (
    <main className="legal-page">
      <Link href="/">← Back to the playground appeal</Link>
      <h1>Privacy and payments</h1>
      <p>
        {society.legalName} (registered charity {society.charityNumber}) is the
        organisation responsible for this website and enquiries about its use.
        You can contact us at{' '}
        <a href={`mailto:${society.privacyEmail}`}>{society.privacyEmail}</a>.
      </p>
      <p>
        This website provides information about the Parents’ Society fundraising
        appeal. It does not ask you to register, submit personal details or
        provide payment card information.
      </p>
      <h2>Donating</h2>
      <p>
        If you choose to donate, you will leave this site and continue to SumUp,
        which operates its own payment service and privacy terms. You choose
        your donation amount on SumUp’s website. The Society reconciles its
        payment records separately; this website does not track your individual
        payment.
      </p>
      <h2>Website hosting</h2>
      <p>
        Our hosting provider may process technical information such as IP
        addresses and access logs to serve and protect this website. We do not
        currently use a donor login or a contact form.
      </p>
      <h2>Your privacy rights</h2>
      <p>
        For questions about personal information relating to this website, or to
        exercise your data protection rights, please contact{' '}
        <a href={`mailto:${society.privacyEmail}`}>{society.privacyEmail}</a>.
      </p>
      <p className="disclaimer">
        The Society should review this notice, including its hosting and payment
        arrangements, before donations are enabled.
      </p>
    </main>
  );
}
