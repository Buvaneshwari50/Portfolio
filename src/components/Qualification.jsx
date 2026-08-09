import "./Qualification.css";

const EDUCATION = [
  {
    title: "Adhiyamaan College of Engineering, Hosur",
    text: "B.E (ECE) - 8.9 CGPA",
    date: "2019 - 2023",
  },
  {
    title: "C.S.I Christ Matric Hr. Sec. School, Hosur",
    text: "12th Standard - 68%",
    date: "2018 - 2019",
  },
  {
    title: "C.S.I Christ Matric Hr. Sec. School, Hosur",
    text: "10th Standard - 89%",
    date: "2016 - 2017",
  },
];

const EXPERIENCE = [
  {
    title: "Vyugam Solutions",
    text: "Web Developer",
    date: "2025 - Present",
  },
  {
    title: "TVS Upasana Ltd",
    text: "Calibration Technician",
    date: "2023 - 2024",
  },
];

function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <div className="timeline-item" key={item.title + item.date}>
          <div className="circle-dot"></div>
          <h3 className="timeline-title">{item.title}</h3>
          <p className="timeline-text">{item.text}</p>
          <span className="timeline-date">
            <i className="uil uil-calendar-alt"></i>
            {item.date}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Qualification() {
  return (
    <section className="qualification section">
      <h2 className="section-title" data-heading="My Journey">
        Qualifications
      </h2>

      <div className="qualification-container container grid">
        <div className="education">
          <h3 className="qualification-title">
            <i className="uil uil-graduation-cap"></i>Education
          </h3>
          <Timeline items={EDUCATION} />
        </div>

        <div className="experience">
          <h3 className="qualification-title">
            <i className="uil uil-suitcase"></i>Experience
          </h3>
          <Timeline items={EXPERIENCE} />
        </div>
      </div>
    </section>
  );
}
