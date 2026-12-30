import { projectYears } from "../years";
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

const boards = [
  ["wordmark", "The custom h in Futurehood and its four companion wordmarks, with headline and body type samples."],
  ["palette", "Five color pairings with a continuous line running across the swatches."],
  ["textures", "Four vertical posters with white wordmarks over enlarged, textured loops."],
  ["community", "Photography references showing families, friends, neighborhood gatherings and marches."],
  ["icons", "A grid of black pictograms including a house, a raised fist and groups of people, alternating with colorful brushstrokes."],
  ["applications", "Mockups of a Futurehood billboard, Womanhood hoodie, event badge, protest sign and street posters."],
];

export default function FuturehoodCaseStudy() {
  return (
    <main className="bayou-case">
      <SiteHeader />
      <section className="bayou-intro">
        <div className={`bayou-heading ${styles.heading}`}>
          <span>01 · {projectYears["/work/futurehood"]} · Brand identity / art direction</span>
          <h1>Futurehood</h1>
        </div>
        <div className="bayou-copy">
          <p>I led the development of the brand identity for Futurehood, The Just Trust’s sister company, from concept through final delivery.</p>
          <p>I designed the logo, chose the typefaces, and developed a color palette that gives each of Futurehood’s four themes its own look. I also created brand guidelines and launch templates so the team could put the identity to work.</p>
        </div>
      </section>
      <div className={styles.gallery}>
        <Image src="/work/futurehood/cover.webp" alt="Futurehood. A better future starts with justice. Joined hands frame the cream logo." width={1920} height={1080} priority sizes="94vw" />
        {boards.map(([name, alt]) => (
          <a key={name} href={`/work/futurehood/${name}.webp`} aria-label={`View full size. ${alt}`}>
            <Image src={`/work/futurehood/${name}.webp`} alt={alt} width={1920} height={1080} sizes="94vw" />
          </a>
        ))}
      </div>
      <div className="simple-footer"><span>© 2026 Brandon Graser</span><Link href="/work">Back to work</Link></div>
    </main>
  );
}
