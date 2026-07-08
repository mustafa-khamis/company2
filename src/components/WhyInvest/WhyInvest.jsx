import { CheckCircle2 } from 'lucide-react';
import './WhyInvest.css';

const reasons = [
  "Political & Economic Stability",
  "Cleanest & Safest City in Africa",
  "Consistent Strong Economic Growth",
  "Highly Business-Friendly Environment",
  "Rapidly Expanding Infrastructure",
  "High Demand for Premium Housing",
  "Attractive Long-Term ROI",
  "Ease of Doing Business & Registration"
];

const WhyInvest = () => {
  return (
    <section className="why-invest section-padding" id="why-rwanda">
      <div className="container">
        <div className="invest-grid">
          
          <div className="invest-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1620025732688-667794fc77fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Kigali Skyline and Convention Centre" 
              className="invest-image"
              loading="lazy"
            />
            <div className="invest-stats-card">
              <div className="stat-item">
                <span className="stat-number">#1</span>
                <span className="stat-label">Safest Country in Africa</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">7%+</span>
                <span className="stat-label">Annual GDP Growth</span>
              </div>
            </div>
          </div>
          
          <div className="invest-content">
            <div className="section-header">
              <span className="section-subtitle">Investment Hub</span>
              <h2 className="section-title">Why Invest in Rwanda?</h2>
            </div>
            
            <p className="invest-text">
              Rwanda, often called the "Singapore of Africa," has transformed into one of the continent's most dynamic and fastest-growing economies. With Kigali at its center, the country offers a pristine, secure, and modern environment that attracts global investors.
            </p>
            <p className="invest-text">
              The real estate sector is booming, driven by a growing expatriate community, a rising middle class, and a government deeply committed to infrastructural development and urban planning.
            </p>
            
            <div className="reasons-list">
              {reasons.map((reason, index) => (
                <div className="reason-item" key={index}>
                  <CheckCircle2 size={20} className="reason-icon" />
                  <span>{reason}</span>
                </div>
              ))}
            </div>
            
            <a href="#contact" className="btn btn-primary invest-btn">Speak to an Advisor</a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyInvest;
