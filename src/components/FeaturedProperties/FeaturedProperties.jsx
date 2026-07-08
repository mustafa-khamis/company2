import { MapPin, Bed, Bath, Square, Heart } from 'lucide-react';
import './FeaturedProperties.css';

const properties = [
  {
    id: 1,
    title: 'Modern Luxury Villa',
    location: 'Nyarutarama, Kigali',
    price: '$850,000',
    beds: 5,
    baths: 6,
    area: '450',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
  },
  {
    id: 2,
    title: 'Vision City Penthouse',
    location: 'Gacuriro, Kigali',
    price: '$450,000',
    beds: 3,
    baths: 3,
    area: '220',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
  },
  {
    id: 3,
    title: 'Executive Family Home',
    location: 'Kagugu, Kigali',
    price: '$620,000',
    beds: 4,
    baths: 4,
    area: '380',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
  }
];

const FeaturedProperties = () => {
  return (
    <section className="featured-properties section-padding" id="properties">
      <div className="container">
        
        <div className="section-header text-center">
          <span className="section-subtitle">Exclusive Listings</span>
          <h2 className="section-title">Featured Properties</h2>
          <p className="section-description">
            Explore our curated selection of premium real estate across Kigali's most sought-after neighborhoods.
          </p>
        </div>

        <div className="properties-grid">
          {properties.map((property) => (
            <div className="property-card" key={property.id}>
              
              <div className="property-image-wrapper">
                <img src={property.image} alt={property.title} className="property-image" loading="lazy" />
                <div className="property-badges">
                  {property.isFeatured && <span className="badge featured-badge">Featured</span>}
                  <span className="badge type-badge">For Sale</span>
                </div>
                <button className="favorite-btn" aria-label="Add to favorites">
                  <Heart size={20} />
                </button>
              </div>
              
              <div className="property-content">
                <div className="property-price">{property.price}</div>
                <h3 className="property-title">{property.title}</h3>
                
                <div className="property-location">
                  <MapPin size={16} className="location-icon" />
                  <span>{property.location}</span>
                </div>
                
                <div className="property-amenities">
                  <div className="amenity">
                    <Bed size={18} className="amenity-icon" />
                    <span>{property.beds} Beds</span>
                  </div>
                  <div className="amenity">
                    <Bath size={18} className="amenity-icon" />
                    <span>{property.baths} Baths</span>
                  </div>
                  <div className="amenity">
                    <Square size={18} className="amenity-icon" />
                    <span>{property.area} sqm</span>
                  </div>
                </div>
                
                <div className="property-footer">
                  <button className="btn btn-outline-dark view-details-btn">View Details</button>
                </div>
              </div>
              
            </div>
          ))}
        </div>

        <div className="text-center view-all-container">
          <a href="#all-properties" className="btn btn-primary">View All Properties</a>
        </div>
        
      </div>
    </section>
  );
};

export default FeaturedProperties;
