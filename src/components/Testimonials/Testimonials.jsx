import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'International Investor',
    content: 'Rwanda Properties made my investment in Kigali seamless. Their local knowledge and transparent processes gave me complete confidence from thousands of miles away.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 2,
    name: 'David & Marie',
    role: 'Homebuyers',
    content: 'Finding our dream home in Vision City was a wonderful experience. The team was patient, professional, and negotiated a fantastic price for us.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1584999734482-0361aecad844?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 3,
    name: 'James Mukasa',
    role: 'Business Owner',
    content: 'I needed a premium commercial space in the city center. Rwanda Properties delivered exactly what I was looking for within weeks. Highly recommended.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, 500); // Matches CSS transition duration
    return () => clearTimeout(timer);
  }, [currentIndex]);

  // Auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 6000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <section className="testimonials section-padding" id="testimonials">
      <div className="container">
        
        <div className="section-header text-center">
          <span className="section-subtitle">Client Success</span>
          <h2 className="section-title">What Our Clients Say</h2>
        </div>

        <div className="testimonial-carousel">
          <button className="carousel-control prev" onClick={prevTestimonial} aria-label="Previous testimonial">
            <ChevronLeft size={24} />
          </button>

          <div className="carousel-track-container">
            <div 
              className="carousel-track" 
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div className="testimonial-slide" key={testimonial.id}>
                  <div className="testimonial-card">
                    <Quote size={40} className="quote-icon" />
                    
                    <div className="stars">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={18} className="star-icon" fill="currentColor" />
                      ))}
                    </div>
                    
                    <p className="testimonial-content">"{testimonial.content}"</p>
                    
                    <div className="testimonial-author">
                      <img src={testimonial.image} alt={testimonial.name} className="author-image" loading="lazy" />
                      <div className="author-info">
                        <h4 className="author-name">{testimonial.name}</h4>
                        <span className="author-role">{testimonial.role}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="carousel-control next" onClick={nextTestimonial} aria-label="Next testimonial">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="carousel-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => {
                if (!isAnimating) {
                  setIsAnimating(true);
                  setCurrentIndex(index);
                }
              }}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>
        
        <p className="disclaimer-text">*These are sample testimonials for design purposes.</p>
        
      </div>
    </section>
  );
};

export default Testimonials;
