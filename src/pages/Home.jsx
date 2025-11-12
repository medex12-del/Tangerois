import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../styles/Home.css';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      title: "Explore the World of Innovation",
      subtitle: "with Our Gadgets & Electronics"
    },
    {
      title: "Premium Quality Products",
      subtitle: "at Affordable Prices"
    },
    {
      title: "Fast Delivery & Support",
      subtitle: "Shop with Confidence"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const categories = [
    { name: "Electronics", count: 12 },
    { name: "Accessories", count: 8 },
    { name: "Gadgets", count: 15 },
    { name: "Audio", count: 6 }
  ];

  return (
    <div className="home">
      <div className="hero-slider">
        <button className="slider-btn prev" onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}>
          ←
        </button>
        <div className="hero-content">
          <h1>{slides[currentSlide].title}</h1>
          <p>{slides[currentSlide].subtitle}</p>
          <Link to="/products" className="explore-btn">Explore</Link>
        </div>
        <button className="slider-btn next" onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}>
          →
        </button>
        <div className="slider-dots">
          {slides.map((_, idx) => (
            <span
              key={idx}
              className={`dot ${idx === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(idx)}
            />
          ))}
        </div>
      </div>

      <div className="search-section">
        <input type="text" placeholder="Search products..." className="search-input" />
        <button className="search-btn">🔍</button>
      </div>

      <div className="categories-section">
        <div className="filter-bar">
          <button className="filter-btn active">All</button>
          <button className="filter-btn">Price ascending</button>
          <button className="filter-btn">Price descending</button>
          <button className="filter-btn">Rating</button>
        </div>
        <div className="categories-grid">
          {categories.map((cat, idx) => (
            <Link to={`/products?category=${cat.name}`} key={idx} className="category-card">
              <div className="category-image"></div>
              <h3>{cat.name}</h3>
              <p>${cat.count * 10}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
