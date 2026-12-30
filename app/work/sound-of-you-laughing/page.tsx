import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import styles from "./page.module.css";

const projectName = '"Sound of You Laughing" - ThxSoMch';
const title = `${projectName} — Brandon Graser`;
const description = "Five merchandise designs for ThxSoMch’s Sound of You Laughing.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, images: ["/work/sound-of-you-laughing/cover.jpg"] },
};

const garments = [
  ["01-Concert-Tee", "Black tee with a concert photograph inside an ornate white frame."],
  ["02-Collage-Hoodie", "Washed black hoodie with a collage of eyes, teeth and red accents."],
  ["03-Star-Tee", "Black tee with a screaming face cropped into a five-pointed star."],
  ["04-Portrait-Tee", "Black tee with a high-contrast portrait and small red lettering."],
  ["05-Layered-Tee", "Layered black shirt with a red starburst inside an open mouth."],
];

export default function SoundOfYouLaughing() {
  return (
    <main className="bayou-case">
      <SiteHeader />
      <section className="bayou-intro">
        <div className={`bayou-heading ${styles.heading}`}>
          <span>03 · Music merchandise / apparel design</span>
          <h1>{projectName}</h1>
        </div>
        <div className="bayou-copy">
          <p>I designed five pieces of merchandise for ThxSoMch’s <em>Sound of You Laughing</em>, including three tees, a hoodie, and a layered long-sleeve shirt.</p>
          <p>The open mouth on the cover echoes through the collection. A screaming face fills a star on one tee, while red rays spread across a mouth on the long sleeve.</p>
        </div>
      </section>
      <section className={styles.gallery} aria-label="ThxSoMch apparel">
        {garments.map(([name, alt], index) => (
          <a key={name} href={`/work/sound-of-you-laughing/${name}.png`}>
            <Image src={`/work/sound-of-you-laughing/${name}.png`} alt={alt} width={1000} height={1000} priority={index === 0} unoptimized />
          </a>
        ))}
      </section>
      <div className="simple-footer"><span>© 2026 Brandon Graser</span><Link href="/work">Back to work</Link></div>
    </main>
  );
}
