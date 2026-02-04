import "../styles/contact.css";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <p className="section-tag">CONTACT</p>
      <h2>
        Get in <span>touch</span>
      </h2>
      <p className="section-desc">
        Feel free to reach out for job opportunities or collaborations.
      </p>

      <div className="contact-wrapper">
        {/* LEFT INFO */}
        <div className="contact-info">
          <div className="info-item">
            <FaEnvelope className="icon" />
            <div>
              <h4>Email</h4>
              <p>sadha.info.8328@gmail.com</p>
            </div>
          </div>

          <div className="info-item">
            <FaPhoneAlt className="icon" />
            <div>
              <h4>Phone</h4>
              <p>832828****</p>
            </div>
          </div>

          <div className="info-item">
            <FaMapMarkerAlt className="icon" />
            <div>
              <h4>Location</h4>
              <p>Hyderabad, Telangana</p>
            </div>
          </div>
        </div>

        {/* FORM */}
        <form
          className="contact-form"
          action="https://formsubmit.co/sadha.info.8328@gmail.com"
          method="POST"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            required
          ></textarea>

          {/* Hidden FormSubmit options */}
          <input type="hidden" name="_subject" value="New Contact Message" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_template" value="table" />

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}
