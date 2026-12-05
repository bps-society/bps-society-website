import { DonationPanel } from '../components/donation-panel';
import { campaign, percentRaised, pounds } from '../lib/campaign';
export default function Home() {
  const progress = percentRaised(campaign.raisedPence, campaign.goalPence);
  return (
    <>
      <header className="header">
        <strong>
          Bowdon Prep <span>Parents’ Society</span>
        </strong>
        <a href="#donate">Support our appeal</a>
      </header>
      <main>
        <section className="hero">
          <div className="eyebrow">The playground appeal · Design preview</div>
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
        <section className="progress">
          <div>
            <div className="eyebrow">Together, we’re getting there</div>
            <h2>Look what we can do.</h2>
            <p>Every gift brings the playground a little closer.</p>
          </div>
          <div>
            <strong>{pounds(campaign.raisedPence)}</strong>
            <span> raised of {pounds(campaign.goalPence)}</span>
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
              {pounds(campaign.goalPence - campaign.raisedPence)} to go
            </small>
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
            <p className="disclaimer">
              All figures and campaign copy are illustrative pending Society
              approval.
            </p>
          </section>
          <div id="donate">
            <DonationPanel />
          </div>
        </div>
      </main>
      <footer>
        Bowdon Preparatory School Parents’ Society · Charity details to be
        verified before launch
      </footer>
    </>
  );
}
