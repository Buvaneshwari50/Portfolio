import { useState } from "react";
import "./Skills.css";

const TABS = [
  {
    id: "frontend",
    icon: "uil-brackets-curly",
    title: "Frontend Developer",
    subtitle: "1+ year Experience",
    skills: [
      { name: "HTML", number: "95%", width: "90%" },
      { name: "CSS", number: "90%", width: "80%" },
      { name: "Javascript", number: "80%", width: "60%" },
      { name: "React.js", number: "85%", width: "85%" },
    ],
  },
  {
    id: "design",
    icon: "uil-swatchbook",
    title: "UI / UX Design",
    subtitle: "1+ year Experience",
    skills: [
      { name: "Canva", number: "85%", width: "90%" },
      { name: "Website Builders", number: "80%", width: "80%" },
    ],
  },
  {
    id: "backend",
    icon: "uil-server-network",
    title: "Backend Developer",
    subtitle: "1+ year Experience",
    skills: [
      { name: "Core Java", number: "85%", width: "80%" },
      { name: "Spring Boot", number: "70%", width: "80%" },
      { name: "SQL", number: "80%", width: "80%" },
      { name: "Hibernate", number: "75%", width: "75%" },
    ],
  },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState("frontend");

  return (
    <section className="skills section" id="skills">
      <h2 className="section-title" data-heading="My Abilities">
        My Experience
      </h2>

      <div className="skills-container container grid">
        <div className="skills-tabs">
          {TABS.map((tab) => (
            <div
              key={tab.id}
              className={`skills-header${
                activeTab === tab.id ? " skills-active" : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              <i className={`uil ${tab.icon} skills-icon`}></i>
              <div>
                <h1 className="skills-title">{tab.title}</h1>
                <span className="skills-subtitle">{tab.subtitle}</span>
              </div>
              <i className="uil uil-angle-down skills-arrow"></i>
            </div>
          ))}
        </div>

        <div className="skills-content">
          {TABS.map((tab) => (
            <div
              key={tab.id}
              className={`skills-group${
                activeTab === tab.id ? " skills-active" : ""
              }`}
            >
              <div className="skills-list grid">
                {tab.skills.map((skill) => (
                  <div className="skills-data" key={skill.name}>
                    <div className="skills-titles">
                      <h3 className="skills-name">{skill.name}</h3>
                      <span className="skills-number">{skill.number}</span>
                    </div>
                    <div className="skills-bar">
                      <span
                        className="skills-percentage"
                        style={{ width: skill.width }}
                      ></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
