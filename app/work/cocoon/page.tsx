import { projectYears } from "../years";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import styles from "./page.module.css";

const projectName = '"COCOON" - Yeat';
const title = `${projectName} — Brandon Graser`;
const description = "Cover art, photo editing, and video editing for Yeat’s COCOON.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, images: ["/work/cocoon/cover.png"] },
};

const artwork = [
  { file: "cover.png", alt: "COCOON EP cover. A figure presses against a translucent surface, with a parental advisory mark in the lower right." },
  { file: "rollout-01.png", alt: "Rollout photo edit. A silhouetted figure reclines in a hanging cocoon beside a dark doorway." },
];

export default function CocoonCaseStudy() {
  return (
    <main className="bayou-case">
      <SiteHeader />
      <section className="bayou-intro">
        <div className={`bayou-heading ${styles.heading}`}>
          <span>02 · {projectYears["/work/cocoon"]} · EP cover / photo and video editing</span>
          <h1>{projectName}</h1>
        </div>
        <div className="bayou-copy">
          <p>Within three days of joining the project, I designed and delivered the cover art for Yeat’s <em>COCOON</em> EP.</p>
          <p>I worked with Yeat’s management and record label to prepare the final artwork in multiple formats. I also edited rollout photos and helped edit promotional videos and music videos for the EP.</p>
        </div>
      </section>
      <section className={styles.gallery} aria-label="EP cover and rollout visuals">
        {artwork.map(({ file, alt }, index) => (
          <a key={file} href={`/work/cocoon/${file}`}>
            <Image src={`/work/cocoon/${file}`} alt={alt} width={1000} height={1000} priority={index === 0} unoptimized />
          </a>
        ))}
      </section>
      <div className="simple-footer"><span>© 2026 Brandon Graser</span><Link href="/work">Back to work</Link></div>
    </main>
  );
}
