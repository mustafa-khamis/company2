import { ArrowRight, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import './CompanyIntro.css';

const CompanyIntro = () => {
  return (
    <section className="intro section-padding" id="about">
      <div className="container">
        <div className="intro-grid">
          
          {/* Text Content */}
          <div className="intro-content">
            <div className="section-header">
              <span className="section-subtitle">About Rwanda Properties</span>
              <h2 className="section-title">The Premier Real Estate Agency in Kigali</h2>
            </div>
            
            <p className="intro-text">
              Based in the heart of Africa's fastest-growing city, Rwanda Properties is the trusted partner for luxury real estate and premium investments. We combine deep local market expertise with international standards of service to guide investors, homebuyers, and businesses.
            </p>
            <p className="intro-text">
              Our commitment is built on transparency, a customer-first approach, and an exclusive portfolio of properties across Kigali's most prestigious neighborhoods, including Nyarutarama, Vision City, and Kagugu.
            </p>
            
            <div className="intro-features">
              <div className="feature">
                <div className="feature-icon-wrapper">
                  <ShieldCheck size={24} className="feature-icon" />
                </div>
                <div className="feature-text">
                  <h4>Transparent Transactions</h4>
                  <p>Clear, secure, and legally compliant processes.</p>
                </div>
              </div>
              
              <div className="feature">
                <div className="feature-icon-wrapper">
                  <TrendingUp size={24} className="feature-icon" />
                </div>
                <div className="feature-text">
                  <h4>Investment Advisory</h4>
                  <p>Strategic insights for high-yield returns.</p>
                </div>
              </div>
            </div>

            <a href="#services" className="btn btn-primary btn-with-icon">
              <span>Our Services</span>
              <ArrowRight size={18} />
            </a>
          </div>

          {/* Image Content */}
          <div className="intro-image-wrapper">
            <div className="intro-image-container">
              <img 
                src="https://images.unsplash.com/photo-1613490908571-9252a1d2e1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Modern luxury property in Kigali" 
                className="intro-image"
                loading="lazy"
              />
              <div className="experience-badge">
                <span className="experience-number">15+</span>
                <span className="experience-text">Years of<br/>Excellence</span>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default CompanyIntro;
