import { Search, CheckCircle } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-bg-text">RWANDA</div>
      
      <div className="hero-content container">
        <div className="hero-text fade-in visible">
          <h1 className="hero-title">
            Discover Exceptional<br />Properties in Rwanda
          </h1>
          <p className="hero-subtitle">
            Find luxury homes, investment opportunities, apartments, commercial spaces, and premium real estate across Kigali with trusted local experts.
          </p>
          <div className="hero-actions">
            <a href="#properties" className="btn btn-primary">Browse Properties</a>
            <a href="#contact" className="btn btn-outline">Schedule Consultation</a>
          </div>
        </div>

        <div className="hero-search-panel fade-in visible">
          <div className="search-fields">
            <div className="search-field">
              <label>Property Type</label>
              <select>
                <option>Any Type</option>
                <option>Luxury Villa</option>
                <option>Apartment</option>
                <option>Commercial</option>
                <option>Land</option>
              </select>
            </div>
            <div className="search-divider"></div>
            <div className="search-field">
              <label>Location</label>
              <select>
                <option>Kigali All</option>
                <option>Nyarutarama</option>
                <option>Kagugu</option>
                <option>Vision City</option>
                <option>Kimihurura</option>
              </select>
            </div>
            <div className="search-divider"></div>
            <div className="search-field">
              <label>Budget</label>
              <select>
                <option>Any Budget</option>
                <option>$100k - $250k</option>
                <option>$250k - $500k</option>
                <option>$500k - $1M</option>
                <option>$1M+</option>
              </select>
            </div>
            <button className="search-btn" aria-label="Search properties">
              <Search size={20} />
              <span>Search</span>
            </button>
          </div>
        </div>

        <div className="hero-trust-indicators fade-in visible">
          <div className="trust-item">
            <CheckCircle size={16} className="trust-icon" />
            <span>Trusted Advisors</span>
          </div>
          <div className="trust-item">
            <CheckCircle size={16} className="trust-icon" />
            <span>Prime Locations</span>
          </div>
          <div className="trust-item">
            <CheckCircle size={16} className="trust-icon" />
            <span>Investment Opportunities</span>
          </div>
          <div className="trust-item">
            <CheckCircle size={16} className="trust-icon" />
            <span>Professional Guidance</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
