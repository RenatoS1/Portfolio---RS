import React from "react";
import ContactForm from "./ContactForm";

const ContactMeLeft = () => {
  return (
    <div>
      <div>
        <h2 className="text-orange text-3xl mb-4">Get In Touch</h2>
        <p className="text-white">
          Feel free to reach out for collaborations or questions —
          <br />
          you’re just a few clicks away from connecting!
        </p>
      </div>
      <ContactForm />
    </div>
  );
};

export default ContactMeLeft;
