import { projectYears } from "./years";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";

const projects = [
  { number: "01", title: "Futurehood", type: "Brand identity / art direction", format: "landscape", href: "/work/futurehood", image: "/work/thumbnails/futurehood.jpg", alt: "Futurehood wordmark over a circle of joined hands" },
  { number: "02", title: '"COCOON" - Yeat', type: "EP cover / photo and video editing", format: "square", href: "/work/cocoon", image: "/work/cocoon/cover.png", alt: "Yeat’s COCOON EP cover with a figure pressing against a translucent surface" },
  { number: "03", title: '"Sound of You Laughing" - ThxSoMch', type: "Music merchandise / apparel design", format: "square", href: "/work/sound-of-you-laughing", image: "/work/sound-of-you-laughing/cover.jpg", alt: "ThxSoMch cover art with white lettering over a close-up of an open mouth" },
  { number: "04", title: "Desert Horizons", type: "Campaign branding / art direction", format: "square", href: "/work/desert-horizons", image: "/work/desert-horizons/thumbnail.png", alt: "Welcome to a new era in desert living. Palm trees reflected in the lake at Desert Horizons." },
  { number: "05", title: "The Bayou", type: "Social campaign / food photography", format: "portrait", href: "/work/the-bayou", image: "/work/the-bayou/chickn.png" },
  { number: "06", title: "Polysynth", type: "Identity concept / campaign system", format: "square", href: "/work/polysynth", image: "/work/polysynth/work-thumbnail.png", alt: "Polysynth identity system with geometric P mark and oversized wordmark" },
  { number: "07", title: "Bun Busterz", type: "Brand identity / restaurant experience", format: "square", href: "/work/bun-busterz", image: "/work/thumbnails/bun-busterz.webp", alt: "Bun Busterz logo on a black background" },
  { number: "08", title: "Illumitati", type: "Web design / interactive experience", format: "landscape", href: "/work/illumitati", image: "/work/thumbnails/illumitati.webp", alt: "Illumitati website designed as a nostalgic computer desktop" },
  { number: "09", title: "Veyra", type: "Brand identity / packaging system", format: "portrait", href: "/work/veyra", image: "/work/veyra/product-range.webp", alt: "Veyra haircare collection in colorful sculptural packaging" },
  { number: "10", title: "Alamar", type: "Email campaigns / digital design", format: "portrait" },
  { number: "11", title: "Selected Identities", type: "Brand systems / identity", format: "landscape" },
];

export default function WorkPage() {
  return (
    <main className="gallery-page"><SiteHeader />
      <section className="portfolio-wall" aria-label="Selected portfolio projects">
        {projects.map((project, index) => (
          <article className={`portfolio-tile tile-${project.format}`} key={project.title}>
            {project.image ? (
              <Link className="tile-project-link" href={project.href ?? "/work"} aria-label={`View ${project.title} case study`}>
                <Image className="tile-project-image" src={project.image} alt={project.alt ?? `${project.title} project cover`} fill priority={index === 0} unoptimized />
                <div className="tile-caption"><span>{project.number}{project.href && projectYears[project.href] && ` · ${projectYears[project.href]}`}</span><h1>{project.title}</h1><p>{project.type}</p></div>
              </Link>
            ) : (
              <><div className="tile-placeholder" role="img" aria-label={`${project.title} image placeholder`}><span>Image placeholder</span><small>{project.format}</small></div><div className="tile-caption"><span>{project.number}</span><h1>{project.title}</h1><p>{project.type}</p></div></>
            )}
          </article>
        ))}
      </section>
      <div className="simple-footer"><span>© 2026 Brandon Graser</span><a href="https://www.linkedin.com/in/brandon-graser1/">LinkedIn</a></div>
    </main>
  );
}
