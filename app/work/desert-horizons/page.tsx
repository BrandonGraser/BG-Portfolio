import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import styles from "./page.module.css";

const title = "Desert Horizons — Brandon Graser";
const description = "Creative direction, digital ads, pitch decks, and promotional materials for Desert Horizons’ first marketing campaign.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, images: ["/work/desert-horizons/valley.webp"] },
};

function Logo() {
  return <Image className={styles.logo} src="/work/desert-horizons/logo.webp" width={1967} height={600} alt="Desert Horizons" unoptimized />;
}

const ads = [
  ["golf", "A morning on the green."],
  ["club", "An afternoon at the club."],
  ["clock", "An evening with friends."],
];

export default function DesertHorizons() {
  return (
    <main className="bayou-case">
      <SiteHeader />
      <section className="bayou-intro">
        <div className={`bayou-heading ${styles.heading}`}>
          <span>04 · Campaign branding / art direction</span>
          <h1>Desert<br />Horizons</h1>
        </div>
        <div className="bayou-copy">
          <p>I led creative development for the first marketing campaign at Desert Horizons, a private golf and country club in Indian Wells, California. I designed digital ads, pitch decks, and promotional materials for prospective members.</p>
          <p>The course makes a strong first impression. I wanted people to picture the rest of their day here, too. I paired wide views of the valley with closer glimpses of club life, using the colors of the club’s striped sun to tie the pieces together.</p>
          <small>Campaign layouts recreated for this portfolio using the logo and photography from <a href="https://deserthorizons.org/">Desert Horizons</a>.</small>
        </div>
      </section>
      <div className={styles.work}>
        <section className={styles.hero} aria-label="Campaign presentation cover">
          <div><Logo /><span>Indian Wells, California</span></div>
          <h2>Stay for the <em>day.</em></h2>
          <Image src="/work/desert-horizons/valley.webp" width={1764} height={760} priority unoptimized alt="Mountain ridges above the palm-lined fairways and lake" />
        </section>
        <section className={styles.ads} aria-label="Digital campaign series">
          {ads.map(([photo, line]) => (
            <div key={photo} style={{ backgroundImage: `linear-gradient(transparent 30%, #002f36e6), url(/work/desert-horizons/${photo}.webp)` }}>
              <Image src="/work/desert-horizons/sun.webp" width={917} height={916} alt="Desert Horizons sun" unoptimized />
              <h2>{line}</h2>
              <span>Desert Horizons</span>
            </div>
          ))}
        </section>
        <section className={styles.deck} aria-label="Membership pitch deck slide">
          <div>
            <span>01 &nbsp; / &nbsp; Golf</span>
            <h2>Room to <em>play.</em></h2>
            <p>Follow the palms through 18 holes designed by Ted Robinson, with the mountains of Indian Wells in view.</p>
            <Logo />
          </div>
          <div className={styles.fairway} role="img" aria-label="Looking down the fairway toward the mountains" />
        </section>
        <section className={styles.print} aria-label="Membership invitation, front and back">
          <div><h2>Spend a day<br />with <em>us.</em></h2><span>Desert Horizons</span></div>
          <div><Logo /><h2>You’re invited.</h2><p>Join us in Indian Wells for a private tour of the course and clubhouse.</p><span>deserthorizons.org</span></div>
        </section>
      </div>
      <div className="simple-footer"><span>© 2026 Brandon Graser</span><Link href="/work">Back to work</Link></div>
    </main>
  );
}
