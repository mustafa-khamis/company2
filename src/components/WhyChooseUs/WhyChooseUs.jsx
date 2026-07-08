import { Award, ShieldCheck, MapPin, Handshake, HeartHandshake, Headphones } from 'lucide-react';
import './WhyChooseUs.css';

const features = [
  {
    icon: <MapPin size={32} />,
    title: 'Local Market Experts',
    description: 'Deep knowledge of Kigali’s neighborhoods, from Vision City to Nyarutarama, ensuring you get the best locations.'
  },
  {
    icon: <ShieldCheck size={32} />,
    title: 'Verified Listings',
    description: 'Every property is rigorously checked for legal compliance, structural integrity, and accurate pricing.'
  },
  {
    icon: <Handshake size={32} />,
    title: 'Transparent Transactions',
    description: 'Clear, honest communication with no hidden fees. We guide you through the legalities of buying property in Rwanda.'
  },
  {
    icon: <Award size={32} />,
    title: 'Professional Negotiation',
    description: 'Skilled negotiators working on your behalf to secure the most favorable terms and prices.'
  },
  {
    icon: <HeartHandshake size={32} />,
    title: 'Investment Advisory',
    description: 'Strategic advice tailored to maximize your ROI in Rwanda’s fast-growing real estate market.'
  },
  {
    icon: <Headphones size={32} />,
    title: 'Dedicated Support',
    description: 'From initial search to moving in, our customer service team is with you every step of the way.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="why-choose-us section-padding" id="services">
      <div className="container">
        
        <div className="section-header text-center">
          <span className="section-subtitle">Our Expertise</span>
          <h2 className="section-title">Why Choose Rwanda Properties</h2>
          <p className="section-description">
            We deliver exceptional service, unmatched local knowledge, and a seamless property buying experience.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default WhyChooseUs;
