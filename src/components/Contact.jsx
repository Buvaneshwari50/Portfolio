import "./Contact.css";

const CONTACTS = [
  {
    icon: "uil-envelope-edit",
    title: "Email",
    data: "ubuvaneshwari@gmail.com",
    buttonLabel: "Write me",
    href: "mailto:ubuvaneshwari@gmail.com",
  },
  {
    icon: "uil-whatsapp",
    title: "WhatsApp",
    data: "+91 6379495103",
    buttonLabel: "Write me",
    href: "https://wa.me/916379495103",
  },
  {
    icon: "uil-linkedin",
    title: "LinkedIn",
    data: "linkedin.com/in/buvaneshwariu",
    buttonLabel: "Connect",
    href: "https://www.linkedin.com/in/buvaneshwariu",
  },
];

export default function Contact() {
  return (
    <section className="contact section" id="contact">
      <h2 className="section-title" data-heading="Get in Touch">
        Contact Me
      </h2>

      <div className="contact-container container grid">
        <div className="contact-content">
          <div className="contact-info">
            {CONTACTS.map((card) => (
              <div className="contact-card" key={card.title}>
                <i className={`uil ${card.icon} contact-card-icon`}></i>
                <h3 className="contact-card-title">{card.title}</h3>
                <span className="contact-card-data">{card.data}</span>
                <a href={card.href} target="_blank" rel="noreferrer" className="contact-button">
                  {card.buttonLabel}
                  <i className="uil uil-arrow-right contact-button-icon"></i>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
