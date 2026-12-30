import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import styles from "./page.module.css";

const title = "Futurehood — Brandon Graser";
const description = "A visual identity for Futurehood that connects childhood, neighborhood, womanhood and livelihood through one handwritten letter.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, images: ["/work/futurehood/cover.webp"] },
};

const chapters = [
  {
    heading: "One letter ties four names together",
    copy: "In each lowercase wordmark, the “h” in “hood” loops up like a handwritten signature. It gives the eye a familiar place to land, even as the length of the name changes. Helony carries that character into headlines, while Helvetica keeps longer passages easy to read.",
    boards: [
      ["wordmark", "The custom h in Futurehood and its four companion wordmarks, with headline and body type samples."],
    ],
  },
  {
    heading: "A color for each story",
    copy: "Futurehood pairs charcoal with cream. Womanhood takes burgundy and pink, livelihood pairs green with pale yellow, neighborhood uses orange on lavender, and childhood brings pink to golden yellow. Up close, the sweeping lines break into tiny halftone dots.",
    boards: [
      ["palette", "Five color pairings with a continuous line running across the swatches."],
      ["textures", "Four vertical posters with white wordmarks over enlarged, textured loops."],
    ],
  },
  {
    heading: "From a name badge to a billboard",
    copy: "The photography moves between small gestures and public gatherings. A circle of hands fills the billboard, while a single cropped loop fits on a name badge. On the street, four posters hang side by side, each recognizable by color before the words come into focus.",
    boards: [
      ["community", "Photography references showing families, friends, neighborhood gatherings and marches."],
      ["icons", "A grid of black pictograms including a house, a raised fist and groups of people, alternating with colorful brushstrokes."],
      ["applications", "Mockups of a Futurehood billboard, Womanhood hoodie, event badge, protest sign and street posters."],
    ],
  },
];

export default function FuturehoodCaseStudy() {
  return (
    <main className="bayou-case">
      <SiteHeader />
      <section className="bayou-intro">
        <div className={`bayou-heading ${styles.heading}`}>
          <span>01 · Brand identity / art direction</span>
          <h1>Futurehood</h1>
        </div>
        <div className="bayou-copy">
          <p>I led the development of the brand identity for Futurehood, The Just Trust’s sister company, from concept through final delivery.</p>
          <p>I designed the logo, chose the typefaces, and developed a color palette that gives each of Futurehood’s four themes its own look. I also created brand guidelines and launch templates so the team could put the identity to work.</p>
        </div>
      </section>
      <div className={styles.gallery}>
        <Image src="/work/futurehood/cover.webp" alt="Futurehood. A better future starts with justice. Joined hands frame the cream logo." width={1920} height={1080} priority sizes="94vw" />
        {chapters.map(({ heading, copy, boards }) => (
          <section key={heading}>
            <div className={styles.caption}>
              <h2>{heading}</h2>
              <p>{copy}</p>
            </div>
            {boards.map(([name, alt]) => (
              <a key={name} href={`/work/futurehood/${name}.webp`} aria-label={`View full size. ${alt}`}>
                <Image src={`/work/futurehood/${name}.webp`} alt={alt} width={1920} height={1080} sizes="94vw" />
              </a>
            ))}
          </section>
        ))}
      </div>
      <div className="simple-footer"><span>© 2026 Brandon Graser</span><Link href="/work">Back to work</Link></div>
    </main>
  );
}
