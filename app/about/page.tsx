import SiteHeader from "../components/SiteHeader";

export default function AboutPage() {
  return (
    <main className="about-page"><SiteHeader />
      <section className="about-hero">
        <h1>ABOUT ME</h1>
      </section>
      <div className="about-bio">
        <p>I&apos;m Brandon, a multidisciplinary graphic and web designer focused on identity, campaigns, digital experiences, and the systems behind creative work.</p>
        <p>I’m based in Philadelphia, and most of my work has been in the music and marketing industries. I’ve designed cover art for Yeat and tour merchandise for ThxSoMch. For Yeat’s <em>COCOON</em> EP, I also edited photos and helped edit promotional videos and music videos.</p>
        <p>On the marketing side, I led the development of Futurehood’s brand identity, from the first logo concepts to the launch templates. I also led creative development for Desert Horizons’ first marketing campaign, designing digital ads, pitch decks, and promotional materials.</p>
        <p>My work spans music, marketing, real estate, and mission-driven organizations. I build clear visual systems and production-ready assets that help ideas move.</p>
      </div>
      <div className="simple-footer"><span>© 2026 Brandon Graser</span><a href="https://www.linkedin.com/in/brandon-graser1/">LinkedIn</a></div>
    </main>
  );
}
