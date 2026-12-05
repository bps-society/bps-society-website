import Image from 'next/image';
import Link from 'next/link';
import { DonationPanel } from '../components/donation-panel';
import { society } from '../lib/society';
import {
  campaign,
  formattedDate,
  percentRaised,
  pounds,
} from '../lib/campaign';

export default function Home() {
  const figures = campaign.figures;
  const progress = figures
    ? percentRaised(figures.raisedPence, campaign.goalPence)
    : null;

  return (
    <>
      <header className="header">
        <Link className="brand" href="/" aria-label="BPS Parents’ Society home">
          <Image
            src="/society-logo.svg"
            width={64}
            height={64}
            alt=""
            priority
          />
          <strong>
            Bowdon Prep <span>Parents’ Society</span>
          </strong>
        </Link>
        <a href="#donate">Support our appeal</a>
      </header>
      <main>
        <section className="hero">
          <div className="eyebrow">The playground appeal</div>
          <h1>Big adventures begin here.</h1>
          <p>
            Help create a playground where every child can play, explore and
            belong.
          </p>
          <a className="cta" href="#donate">
            Help make it happen ↗
          </a>
          <div className="sun" aria-hidden="true">
            ✳
          </div>
        </section>

        <section className="progress" aria-labelledby="progress-title">
          <div>
            <div className="eyebrow">Together, we’re getting there</div>
            <h2 id="progress-title">Look what we can do.</h2>
            <p>Every gift brings the playground a little closer.</p>
          </div>
          <div>
            <strong>{pounds(campaign.goalPence)}</strong>
            <span> playground fundraising target</span>
            {figures && progress !== null ? (
              <>
                <p className="raised-amount">
                  <strong>{pounds(figures.raisedPence)}</strong>
                  <span> raised so far</span>
                </p>
                <div
                  className="track"
                  role="progressbar"
                  aria-label="Fundraising progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progress)}
                >
                  <div style={{ width: `${progress}%` }} />
                </div>
                <small>
                  {Math.round(progress)}% funded ·{' '}
                  {pounds(
                    Math.max(0, campaign.goalPence - figures.raisedPence),
                  )}{' '}
                  to go
                </small>
                <p className="disclaimer">
                  Last updated {formattedDate(figures.updatedOn)}. Figures
                  reflect the Society’s latest reconciliation, not live
                  payments.
                </p>
              </>
            ) : (
              <p className="figures-unavailable">
                The amount raised will be published once confirmed by the
                Society.
              </p>
            )}
          </div>
        </section>

        <div className="columns">
          <section className="story">
            <div className="eyebrow">Why we’re fundraising</div>
            <h2>
              A little space.
              <br />
              <em>A lot of magic.</em>
            </h2>
            <p>
              We’re raising funds to improve the school playground, creating
              more opportunities for movement, exploration, friendship and fun.
            </p>
          </section>
          <div id="donate">
            <DonationPanel
              paymentLinks={{
                open: process.env.NEXT_PUBLIC_SUMUP_PAYMENT_LINK,
                ten: process.env.NEXT_PUBLIC_SUMUP_PAYMENT_LINK_10,
                twentyFive: process.env.NEXT_PUBLIC_SUMUP_PAYMENT_LINK_25,
                fifty: process.env.NEXT_PUBLIC_SUMUP_PAYMENT_LINK_50,
                hundred: process.env.NEXT_PUBLIC_SUMUP_PAYMENT_LINK_100,
              }}
            />
          </div>
        </div>
      </main>
      <footer>
        {society.legalName} · Registered charity {society.charityNumber}
        <span className="footer-link">
          <Link href="/privacy">Privacy and payments</Link>
        </span>
      </footer>
    </>
  );
}
