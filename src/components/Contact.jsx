import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

function Contact() {
  const contacts = [
    { icon: <FaLinkedin className="icon" />, name: "LinkedIn", link: "https://www.linkedin.com/in/komaravolu-naga-lalitha-sri-7226a0299/" },
    { icon: <FaGithub className="icon" />, name: "GitHub", link: "https://github.com/KomaravoluLalitha" },
    { icon: <FaEnvelope className="icon" />, name: "Email", link: "nagalalithakomaravolu96@gmail.com" },
    ];

  return (
    <section id="contact" className="section contact-section">
      <h2>Contact Me</h2>
      <p className="contact-intro">Let's connect! Feel free to reach out via any platform below.</p>
      <div className="contact-grid">
        {contacts.map((contact, index) => (
          <a key={index} href={contact.link} target="_blank" rel="noreferrer" className="contact-card">
            {contact.icon}
            {contact.name}
          </a>
        ))}
      </div>
    </section>
  );
}

export default Contact;
