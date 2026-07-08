import { MapPin, Phone, Mail, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact section-padding" id="contact">
      <div className="container">
        
        <div className="section-header text-center">
          <span className="section-subtitle">Get In Touch</span>
          <h2 className="section-title">Schedule a Consultation</h2>
          <p className="section-description">
            Connect with our expert advisory team to discuss your real estate needs and investment goals in Rwanda.
          </p>
        </div>

        <div className="contact-grid">
          
          {/* Contact Info & Map */}
          <div className="contact-info-wrapper">
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4>Office Location</h4>
                  <p>Kigali Heights, 4th Floor<br />KG 7 Ave, Kigali, Rwanda</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <Phone size={24} />
                </div>
                <div>
                  <h4>Phone & WhatsApp</h4>
                  <p>+250 788 000 000<br />+250 788 111 111</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <Mail size={24} />
                </div>
                <div>
                  <h4>Email Us</h4>
                  <p>info@rwandaproperties.com<br />sales@rwandaproperties.com</p>
                </div>
              </div>
            </div>

            <div className="map-placeholder">
              <div className="map-overlay">
                <MapPin size={40} className="map-marker" />
                <span>Rwanda Properties Headquarters</span>
              </div>
              {/* Note: In a real app, integrate Google Maps iframe here */}
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Map of Kigali" 
                className="map-image"
                loading="lazy"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-wrapper">
            <h3 className="form-title">Send Us a Message</h3>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>
                  <input type="text" id="firstName" placeholder="John" required />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>
                  <input type="text" id="lastName" placeholder="Doe" required />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" placeholder="john@example.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" placeholder="+250 788 000 000" />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="interest">I am interested in</label>
                <select id="interest">
                  <option>Buying Property</option>
                  <option>Selling Property</option>
                  <option>Property Management</option>
                  <option>Investment Advisory</option>
                  <option>Other</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" placeholder="Tell us about your requirements..." required></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary submit-btn">
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
