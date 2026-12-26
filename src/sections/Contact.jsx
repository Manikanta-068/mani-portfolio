import { ArrowUpRight } from "lucide-react";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="section-label">
        <span>05 / GET IN TOUCH</span>
      </div>

      <h2>
        Have an idea?
        <br />
        <span>Let's connect.</span>
      </h2>

      <p>
        I'm always open to learning, collaborating
        and exploring new opportunities.
      </p>

      <a
        href="mailto:manikanta70329@gmail.com"
        className="contact-link"
      >
        GET IN TOUCH
        <ArrowUpRight size={18} />
      </a>

      <div className="contact-footer">
        <span>MANI.</span>
        <span>BUILT WITH CURIOSITY & CODE.</span>
      </div>
    </section>
  );
}

export default Contact;