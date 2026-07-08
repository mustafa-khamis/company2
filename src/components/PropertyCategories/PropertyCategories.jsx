import { Home, Building2, Trees, Store, Briefcase, Tent, Hotel } from 'lucide-react';
import './PropertyCategories.css';

const categories = [
  {
    id: 1,
    title: 'Luxury Villas',
    icon: <Home size={32} />,
    image: 'https://images.unsplash.com/photo-1613490908571-9252a1d2e1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    count: '24 Properties'
  },
  {
    id: 2,
    title: 'Modern Apartments',
    icon: <Building2 size={32} />,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    count: '45 Properties'
  },
  {
    id: 3,
    title: 'Family Homes',
    icon: <Home size={32} />,
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    count: '32 Properties'
  },
  {
    id: 4,
    title: 'Commercial',
    icon: <Store size={32} />,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    count: '18 Properties'
  },
  {
    id: 5,
    title: 'Office Spaces',
    icon: <Briefcase size={32} />,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    count: '27 Properties'
  },
  {
    id: 6,
    title: 'Investment Land',
    icon: <Trees size={32} />,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    count: '15 Properties'
  }
];

const PropertyCategories = () => {
  return (
    <section className="categories section-padding">
      <div className="container">
        
        <div className="section-header text-center">
          <span className="section-subtitle">Property Types</span>
          <h2 className="section-title">Find Your Space</h2>
          <p className="section-description">
            Whether you are looking for a dream home or a lucrative commercial investment, explore our diverse categories tailored to your needs.
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <a href={`#category-${category.id}`} className="category-card" key={category.id}>
              <div className="category-image-container">
                <img src={category.image} alt={category.title} className="category-image" loading="lazy" />
                <div className="category-overlay"></div>
              </div>
              <div className="category-content">
                <div className="category-icon-wrapper">
                  {category.icon}
                </div>
                <h3 className="category-title">{category.title}</h3>
                <span className="category-count">{category.count}</span>
              </div>
            </a>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default PropertyCategories;
