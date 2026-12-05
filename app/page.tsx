import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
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
      </header>
      <main>
        <section className="hero">
          <div className="eyebrow">The playground appeal · Design preview</div>
          <h1>Big adventures begin here.</h1>
          <p>
            Help create a playground where every child can play, explore and
            belong.
          </p>
          <div className="sun" aria-hidden="true">
            ✳
          </div>
        </section>
      </main>
      <footer>
        Bowdon Preparatory School Parents’ Society · Charity details to be
        verified before launch
      </footer>
    </>
  );
}
