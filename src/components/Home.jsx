import "./Home.css";

export default function Home() {
  return (
    <section className="home" id="home">
      <div className="home-container container grid">
        <div className="home-social">
          <span className="home-social-follow">Follow Me</span>
          <div className="home-social-links">
            <a
              href="https://www.linkedin.com/in/buvaneshwariu"
              target="_blank"
              rel="noreferrer"
              className="home-social-link"
            >
              <i className="uil uil-linkedin-alt"></i>
            </a>

            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              className="home-social-link"
            >
              <i className="uil uil-instagram"></i>
            </a>

            <a
              href="https://github.com/Buvaneshwari50"
              target="_blank"
              rel="noreferrer"
              className="home-social-link"
            >
              <i className="uil uil-github"></i>
            </a>
          </div>
        </div>

        <img src="/assets/img/home.jpg" alt="Buvaneshwari U" className="home-img" />

        <div className="home-data">
          <h1 className="home-title">Hi, I'm Buvaneshwari</h1>
          <h3 className="home-subtitle">FRONTEND / JAVA FULL STACK DEVELOPER </h3>
          <p className="home-description">
            Web Developer with hands-on experience in building and deploying
            15+ live websites across NGO, healthcare, construction, and
            business domains. Passionate about creating responsive,
            user-friendly, and modern web applications.
          </p>
          <a href="#about" className="button">
            <i className="uil uil-user button-icon"></i>
            More About me!
          </a>
        </div>

        <div className="my-info">
          <div className="info-item">
            <i className="uil uil-whatsapp info-icon"></i>
            <div>
              <h3 className="info-title">Whatsapp</h3>
              <span className="info-subtitle">+91 6379495103</span>
            </div>
          </div>

          <div className="info-item">
            <i className="uil uil-envelope-edit info-icon"></i>
            <div>
              <h3 className="info-title">Email</h3>
              <span className="info-subtitle">ubuvaneshwari@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
