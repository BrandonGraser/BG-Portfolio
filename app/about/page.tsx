import SiteHeader from "../components/SiteHeader";

export default function AboutPage() {
  return (
    <main className="about-page"><SiteHeader />
      <section className="about-hero">
        <h1>ABOUT ME</h1>
      </section>
      <div className="about-bio">
        <p>I’m Brandon, a graphic and web designer based in Philadelphia. Most of my work has been in music and marketing.</p>
        <p>I work with artists and teams on everything from record covers and tour merch to brand identities and websites. I also edit photos and video, often as part of the same project.</p>
        <p>I work with typography, color, and layout to give each project a distinct look. I take designs from early sketches through final artwork, preparing files for both print and digital use.</p>
      </div>
      <div className="simple-footer"><span>© 2026 Brandon Graser</span><a href="https://www.linkedin.com/in/brandon-graser1/">LinkedIn</a></div>
    </main>
  );
}
