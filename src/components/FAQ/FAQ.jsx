import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import './FAQ.css';

const faqs = [
  {
    question: "Can foreigners buy property in Rwanda?",
    answer: "Yes, foreigners have the right to own property in Rwanda. The process is straightforward, and the government strongly encourages foreign investment. You can buy land on a leasehold basis (usually 99 years) which is standard for both locals and foreigners."
  },
  {
    question: "What are the most popular neighborhoods for expats in Kigali?",
    answer: "Nyarutarama, Kagugu, Vision City (Gacuriro), Kimihurura, and Kiyovu are among the most highly sought-after areas. They offer excellent infrastructure, proximity to international schools, and a high standard of living."
  },
  {
    question: "How does the property buying process work?",
    answer: "Once you find a property, we negotiate the terms, sign a preliminary agreement, and you pay a deposit. We then assist with due diligence at the Rwanda Land Management and Use Authority. Finally, the balance is paid, a final contract is signed, and the title deed is transferred to your name."
  },
  {
    question: "Are there property taxes in Rwanda?",
    answer: "Yes, there is an annual property tax. The rate is generally very reasonable and depends on the location, size, and intended use of the property (residential or commercial). Our advisory team will provide a detailed breakdown of expected taxes."
  },
  {
    question: "Do you offer property management services?",
    answer: "Absolutely. We offer end-to-end property management for investors. This includes finding premium tenants, handling maintenance, collecting rent, and ensuring your property retains its value."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0); // First one open by default

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="faq section-padding">
      <div className="container">
        
        <div className="faq-grid">
          <div className="faq-content">
            <div className="section-header">
              <span className="section-subtitle">Common Queries</span>
              <h2 className="section-title">Frequently Asked Questions</h2>
            </div>
            <p className="faq-intro">
              Everything you need to know about buying property and investing in Rwanda's real estate market. 
              Can't find the answer you're looking for? Reach out to our advisory team.
            </p>
            <a href="#contact" className="btn btn-outline-dark faq-btn">Contact Our Team</a>
          </div>

          <div className="faq-accordion">
            {faqs.map((faq, index) => (
              <div 
                className={`faq-item ${openIndex === index ? 'active' : ''}`} 
                key={index}
              >
                <button 
                  className="faq-question" 
                  onClick={() => toggleFaq(index)}
                  aria-expanded={openIndex === index}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon">
                    {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                  </span>
                </button>
                <div 
                  className="faq-answer"
                  style={{ 
                    maxHeight: openIndex === index ? '200px' : '0',
                    opacity: openIndex === index ? 1 : 0
                  }}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FAQ;
