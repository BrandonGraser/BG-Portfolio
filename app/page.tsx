import SiteHeader from "./components/SiteHeader";

export default function Home() {
  return (
    <main className="home-page">
      <SiteHeader />
      <section className="hero" aria-labelledby="hero-title">
        <div className="eyebrow-row">
          <span>Brandon Graser — Graphic &amp; Web Designer</span>
          <span>Brand systems, campaigns &amp; digital products</span>
        </div>
        <h1 id="hero-title" aria-label="Brandon">
          <svg viewBox="0 0 1000 200" aria-hidden="true">
            <text y="197" fontSize="244" textLength="1000" lengthAdjust="spacingAndGlyphs">BRANDON</text>
          </svg>
        </h1>
        <div className="hero-collage" aria-hidden="true">
          <div className="collage-card collage-one collage-image"><img src="/home/home-varzenal.webp" alt="" /></div>
          <div className="collage-card collage-two collage-image"><img src="/home/home-more-is-more.webp" alt="" /></div>
          <div className="collage-card collage-three collage-image"><img src="/home/home-football.webp" alt="" /></div>
          <div className="collage-card collage-four collage-image"><img src="/home/home-fall-fiesta.webp" alt="" /></div>
          <div className="collage-card collage-five collage-image"><img src="/home/home-kawaii.webp" alt="" /></div>
          <div className="collage-card collage-six collage-image"><img src="/work/the-bayou/bourbon-berries.jpg" alt="" /></div>
          <div className="collage-card collage-seven collage-image"><img src="/work/futurehood/cover.webp" alt="" /></div>
          <div className="collage-card collage-eight collage-image"><img src="/work/veyra/product-range.webp" alt="" /></div>
          <div className="collage-card collage-nine collage-image"><img src="/work/cocoon/cover.png" alt="" /></div>
        </div>
      </section>
    </main>
  );
}
