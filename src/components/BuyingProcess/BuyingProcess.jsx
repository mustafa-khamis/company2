import { Search, Map, CheckSquare, MessageCircle, FileText, Key } from 'lucide-react';
import './BuyingProcess.css';

const steps = [
  {
    icon: <Search size={28} />,
    title: 'Discover',
    desc: 'Explore our premium listings and define your investment goals.'
  },
  {
    icon: <Map size={28} />,
    title: 'Visit',
    desc: 'Schedule private viewings of selected properties in Kigali.'
  },
  {
    icon: <CheckSquare size={28} />,
    title: 'Evaluate',
    desc: 'Review property details, legal status, and ROI potential.'
  },
  {
    icon: <MessageCircle size={28} />,
    title: 'Negotiate',
    desc: 'We secure the best possible terms and price on your behalf.'
  },
  {
    icon: <FileText size={28} />,
    title: 'Purchase',
    desc: 'Seamless transaction and transfer of ownership.'
  },
  {
    icon: <Key size={28} />,
    title: 'Move In',
    desc: 'Receive your keys and enjoy your new luxury property.'
  }
];

const BuyingProcess = () => {
  return (
    <section className="buying-process section-padding">
      <div className="container">
        
        <div className="section-header text-center">
          <span className="section-subtitle">How It Works</span>
          <h2 className="section-title">The Buying Process</h2>
          <p className="section-description">
            A seamless, transparent, and guided journey from your first inquiry to holding the keys to your new property.
          </p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          <div className="timeline-steps">
            {steps.map((step, index) => (
              <div className="timeline-step" key={index}>
                <div className="step-number">{index + 1}</div>
                <div className="step-icon">
                  {step.icon}
                </div>
                <h4 className="step-title">{step.title}</h4>
                <p className="step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default BuyingProcess;
