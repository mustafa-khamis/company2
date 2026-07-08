import { useEffect } from 'react';
import Hero from '../../components/Hero/Hero';
import CompanyIntro from '../../components/CompanyIntro/CompanyIntro';
import FeaturedProperties from '../../components/FeaturedProperties/FeaturedProperties';
import PropertyCategories from '../../components/PropertyCategories/PropertyCategories';
import WhyInvest from '../../components/WhyInvest/WhyInvest';
import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs';
import BuyingProcess from '../../components/BuyingProcess/BuyingProcess';
import Testimonials from '../../components/Testimonials/Testimonials';
import FAQ from '../../components/FAQ/FAQ';
import Contact from '../../components/Contact/Contact';
import './Home.css';

const Home = () => {
  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    return () => {
      animatedElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <main className="home-page">
      <Hero />
      <div className="animate-on-scroll fade-in-up">
        <CompanyIntro />
      </div>
      <div className="animate-on-scroll fade-in-up">
        <FeaturedProperties />
      </div>
      <div className="animate-on-scroll fade-in-up">
        <PropertyCategories />
      </div>
      <div className="animate-on-scroll fade-in-up">
        <WhyInvest />
      </div>
      <div className="animate-on-scroll fade-in-up">
        <WhyChooseUs />
      </div>
      <div className="animate-on-scroll fade-in-up">
        <BuyingProcess />
      </div>
      <div className="animate-on-scroll fade-in-up">
        <Testimonials />
      </div>
      <div className="animate-on-scroll fade-in-up">
        <FAQ />
      </div>
      <div className="animate-on-scroll fade-in-up">
        <Contact />
      </div>
    </main>
  );
};

export default Home;
