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
        <Link className="brand" href="/">
          <Image
            src="/society-logo.svg"
            width={64}
            height={64}
            alt=""
            priority
          />
          <strong>
            The BPS Society <span>Bowdon Preparatory School</span>
          </strong>
        </Link>
        <a href="#donate">Support our appeal</a>
      </header>
      <main>
        <section className="hero">
          <div className="eyebrow">The BPS Society Playground Appeal</div>
          <h1>Same values, new chapter: building a playground for everyone.</h1>
          <p>
            As we welcome both girls and boys through our big red door, The BPS
            Society is fundraising to create a vibrant playground where
            pupils can play, belong, and flourish together.
          </p>
          <a className="cta" href="#donate">
            Support the playground appeal ↗
          </a>
          <div className="sun" aria-hidden="true">
            ✳
          </div>
        </section>

        <section className="progress" aria-labelledby="progress-title">
          <div>
            <div className="eyebrow">One big school family</div>
            <h2 id="progress-title">
              Believing, persevering and succeeding together.
            </h2>
            <p>
              Every gift from our parents, families, and friends brings our
              reimagined playground a step closer for every child at Bowdon
              Prep.
            </p>
          </div>
          <div>
            <strong>{pounds(campaign.goalPence)}</strong>
            <span> playground fundraising target</span>
            {figures && progress !== null ? (
              <>
                <p className="raised-amount">
                  <strong>{pounds(figures.raisedPence)}</strong>
                  <span> raised so far with your support</span>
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
                  Last updated {formattedDate(figures.updatedOn)}. Figures are
                  updated following the Society’s latest reconciliation rather
                  than in real time.
                </p>
              </>
            ) : (
              <p className="figures-unavailable">
                Our fundraising total will be shared here as soon as it is
                confirmed by the Society.
              </p>
            )}
          </div>
        </section>

        <div className="columns">
          <section className="story">
            <div className="eyebrow">Why we’re fundraising</div>
            <h2>
              A space to explore,
              <br />
              <em>belong and grow.</em>
            </h2>
            <p>
              At Bowdon Preparatory School, every child is known, valued, and
              encouraged to reach their full potential—both inside and outside
              the classroom. Working in partnership with the school, The BPS
              Society is raising funds to transform our playground into an
              inspiring outdoor space that sparks curiosity, builds resilience,
              and brings our whole school community together.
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
