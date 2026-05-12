import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck, Truck } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => setFeaturedProducts(data.slice(0, 3)))
      .catch(err => console.error("Failed to fetch products:", err));
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content animate-fade-in">
            <span className="badge hero-badge">100% Organic</span>
            <h1>Fresh Farm Vegetables<br/>Delivered To You</h1>
            <p>Experience the taste of nature with our hand-picked, farm-fresh vegetables. Grown locally, delivered globally.</p>
            <div className="hero-actions">
              <Link to="/shop" className="btn btn-primary">Shop Now <ArrowRight size={18} style={{ marginLeft: '8px', verticalAlign: 'middle' }} /></Link>
              <a href="#features" className="btn btn-outline">Learn More</a>
            </div>
          </div>
          <div className="hero-image-wrapper animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="glass hero-image-card">
              <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" alt="Fresh Vegetables Basket" className="hero-img" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrapper"><Leaf /></div>
              <h3>Fresh from Farm</h3>
              <p>Harvested daily to ensure you get the freshest produce possible.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrapper"><ShieldCheck /></div>
              <h3>100% Organic</h3>
              <p>Grown without synthetic pesticides or harmful fertilizers.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrapper"><Truck /></div>
              <h3>Fast Delivery</h3>
              <p>From the soil to your doorstep in less than 24 hours.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="about-section">
        <div className="container about-container">
          <div className="about-image-wrapper">
            <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80" alt="Farmer in field" className="about-img" />
          </div>
          <div className="about-content">
            <h2>Our Roots, Our Motive</h2>
            <p className="about-lead">At HarvestHub, we believe that access to fresh, chemical-free food is a fundamental right, not a luxury.</p>
            <p>Our journey began with a simple observation: the disconnect between local farmers who grow incredible organic produce and urban consumers who struggle to find fresh, trustworthy vegetables. The traditional supply chain was too long, leading to food waste, unfair prices for farmers, and stale produce for families.</p>
            <p><strong>HarvestHub was created to bridge this gap.</strong></p>
            <p>We partner directly with local, sustainable farms to bring their daily harvest straight to your kitchen. By cutting out the middlemen, we ensure that farmers get the fair compensation they deserve, while you receive vegetables that were still in the soil just hours ago.</p>
            <p>Our motive is twofold: to nurture the health of our communities with 100% organic, nutrient-dense food, and to champion environmentally conscious farming practices that heal the earth rather than deplete it. When you shop with HarvestHub, you aren't just buying groceries—you are supporting a sustainable ecosystem and a healthier future for everyone.</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Harvest</h2>
            <Link to="/shop" className="view-all-link">View All <ArrowRight size={16} /></Link>
          </div>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
