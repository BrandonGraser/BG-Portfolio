import SiteHeader from "../components/SiteHeader";

export default function ContactPage() {
  return (
    <main className="contact-page reference-contact"><SiteHeader />
      <section className="contact-layout">
        <div className="contact-intro">
          <h1>Get in touch</h1>
          <p>For project inquiries, collaborations, or employment opportunities, contact me at</p>
          <a className="contact-email" href="mailto:brandongraser@gmail.com">brandongraser@gmail.com</a>
        </div>
        <form aria-label="Contact Brandon" className="contact-form" action="mailto:brandongraser@gmail.com" method="post" encType="text/plain">
          <div className="field-row"><label>First name *<input required name="first-name" autoComplete="given-name" /></label><label>Last name *<input required name="last-name" autoComplete="family-name" /></label></div>
          <label>Email *<input required type="email" name="email" autoComplete="email" /></label>
          <label>Company<input name="company" autoComplete="organization" /></label>
          <label>Message *<textarea required name="message" rows={5} /></label><button type="submit">Open in email app</button>
        </form>
      </section>
      <div className="simple-footer"><span>© 2026 Brandon Graser</span><a href="https://www.linkedin.com/in/brandon-graser1/">LinkedIn</a></div>
    </main>
  );
}
