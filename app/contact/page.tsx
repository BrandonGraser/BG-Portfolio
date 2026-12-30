import ContactForm from "./ContactForm";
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
        <ContactForm />
      </section>
      <div className="simple-footer"><span>© 2026 Brandon Graser</span><a href="https://www.linkedin.com/in/brandon-graser1/">LinkedIn</a></div>
    </main>
  );
}
