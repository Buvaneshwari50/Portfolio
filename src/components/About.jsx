import "./About.css";

export default function About() {
  return (
    <section className="about section" id="about">
      <h2 className="section-title" data-heading="My Intro">
        About me
      </h2>

      <div className="about-container container grid">
        <img src="/assets/img/avatar.png" alt="Buvaneshwari U" className="about-img" />

        <div className="about-data">
          <h3 className="about-heading">
            Hi, I'm Buvaneshwari U
          </h3>
          <p className="about-description">
            I'm a Web Developer skilled in HTML, CSS, JavaScript, React.js,
            Java, Spring Boot, Hibernate, SQL and MySQL with experience in creating
            responsive and user-friendly websites.
          </p>

          <div className="about-info">
            <div className="about-box">
              <i className="uil uil-award about-icon"></i>
              <h3 className="about-title">Experience</h3>
              <span className="about-subtitle">1 + Year</span>
            </div>

            <div className="about-box">
              <i className="uil uil-suitcase-alt about-icon"></i>
              <h3 className="about-title">Completed</h3>
              <span className="about-subtitle">15+ Websites</span>
            </div>

            <div className="about-box">
              <i className="uil uil-headphones-alt about-icon"></i>
              <h3 className="about-title">Specialization</h3>
              <span className="about-subtitle">Frontend & Full Stack</span>
            </div>
          </div>

          <a href="#contact" className="button">
            <i className="uil uil-navigator button-icon"></i>Contact me
          </a>
        </div>
      </div>
    </section>
  );
}
