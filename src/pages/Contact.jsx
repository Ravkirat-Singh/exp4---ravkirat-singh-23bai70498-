export default function Contact() {
  return (
    <section className="page">
      <h1 style={{ color: "#fff" }}>Contact Us</h1>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Your Message"></textarea>
        <button className="primary-btn">Send Message</button>
      </form>
    </section>
  );
}