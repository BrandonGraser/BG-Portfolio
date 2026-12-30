import SiteHeader from "../components/SiteHeader";

export default function AboutPage() {
  return (
    <main className="about-page"><SiteHeader />
      <section className="about-hero">
        <h1>ABOUT ME</h1>
      </section>
      <section className="about-story">
        <div className="story-section"><h2>Professionally speaking</h2><div><p>I&apos;m Brandon, a multidisciplinary graphic and web designer focused on identity, campaigns, digital experiences, and the systems behind creative work.</p><p>My work spans music, marketing, real estate, and mission-driven organizations. I build clear visual systems and production-ready assets that help ideas move.</p></div></div>
        <div className="story-section">
          <h2>Emotionally speaking</h2>
          <div>
            <p>I have a soft spot for the tour shirt that gets worn until the print cracks. I love that something you picked up at a show can end up in your weekly rotation for years.</p>
            <p>When I’m working on merch, the question I keep coming back to is pretty simple. Would I reach for this shirt on a random Tuesday?</p>
          </div>
        </div>
      </section>
      <div className="simple-footer"><span>© 2026 Brandon Graser</span><a href="https://www.linkedin.com/in/brandon-graser1/">LinkedIn</a></div>
    </main>
  );
}
