import "./PortfolioPopup.css";

export default function PortfolioPopup({ item, onClose }) {
  return (
    <div className={`portfolio-popup${item ? " open" : ""}`}>
      {item && (
        <div className="portfolio-popup-inner">
          <div className="portfolio-popup-content grid">
            <span className="portfolio-popup-close" onClick={onClose}>
              <i className="uil uil-times"></i>
            </span>

            <div className="pp-thumbnail">
              <img
                src={item.image}
                alt={item.detailsTitle}
                className="portfolio-popup-img"
              />
            </div>

            <div className="portfolio-popup-info">
              <div className="portfolio-popup-subtitle">
                Featured - <span>{item.category}</span>
              </div>
              <div className="portfolio-popup-body">
                <h3 className="details-title">{item.detailsTitle}</h3>
                <p className="details-description">{item.description}</p>

                <ul className="details-info">
                  <li>
                    Technologies - <span>{item.technologies}</span>
                  </li>
                  <li>
                    Role - <span>{item.role}</span>
                  </li>
                  <li>
                    View -{" "}
                    <span>
                      <a href={item.viewUrl} target="_blank" rel="noreferrer">
                        {item.viewLabel}
                      </a>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
