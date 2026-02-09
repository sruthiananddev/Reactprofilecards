import React from "react";

function Contact() {
  return (
    <div className="contact">
      {/* Email */}
      <div className="contact-item">
        <span className="icon email-icon">&#9993;</span>
        <a href="mailto:sruthimundayil@gmail.com">sruthimundayil@gmail.com</a>
      </div>

      {/* Phone */}
      <div className="contact-item">
        <span className="icon phone-icon">&#128222;</span>
        <a href="tel:+919876543210">+91 98765 43210</a>
      </div>
    </div>
  );
}

export default Contact;
