import { useState } from "react";
import WORKS from "./worksData";
import PortfolioPopup from "./PortfolioPopup";
import "./Work.css";

export default function Work() {
  const [activeItem, setActiveItem] = useState(null);

  return (
    <section className="work section" id="work">
      <h2 className="section-title" data-heading="My Portfolio">
        Recent Works
      </h2>

      <div className="work-filters">
        <span className="work-item active-work">Web</span>
      </div>

      <div className="work-container container grid">
        {WORKS.map((item) => (
          <div className={`work-card mix ${item.category}`} key={item.id}>
            <img src={item.image} alt={item.detailsTitle} className="work-img" />
            <h3 className="work-title">{item.cardTitle}</h3>
            <span className="work-button" onClick={() => setActiveItem(item)}>
              Demo
              <i className="uil uil-arrow-right work-button-icon"></i>
            </span>
          </div>
        ))}
      </div>

      <PortfolioPopup item={activeItem} onClose={() => setActiveItem(null)} />
    </section>
  );
}
