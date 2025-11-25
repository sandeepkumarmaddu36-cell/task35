import React from 'react';
import './Home.css';

const Home = ({ user, onLogout, onNavigate, cartItemCount, onAddToCart, onToggleSidebar }) => {
  const featuredProducts = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 79.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop",
      category: "Electronics"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 199.99,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop",
      category: "Electronics"
    },
    {
      id: 3,
      name: "Running Shoes",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=200&fit=crop",
      category: "Footwear"
    }
  ];

  const features = [
    {
      icon: '🚚',
      title: 'Free Shipping',
      description: 'Free delivery on orders over $50'
    },
    {
      icon: '↩️',
      title: 'Easy Returns',
      description: '30-day return policy'
    },
    {
      icon: '🔒',
      title: 'Secure Payment',
      description: 'Your data is always protected'
    },
    {
      icon: '⭐',
      title: 'Best Quality',
      description: 'Curated selection of premium products'
    }
  ];

  return (
    <div className="home-container">
      <div className="home-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">Welcome to ShopApp!</h1>
            <p className="hero-subtitle">Discover amazing products at unbeatable prices. Shop with confidence and style.</p>
            <button onClick={() => onNavigate('products')} className="cta-button">
              Shop Now →
            </button>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1607082350899-7e105aa886ae?w=600&h=400&fit=crop" alt="Shopping" />
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="featured-products">
          <h2 className="section-title">Featured Products</h2>
          <div className="products-grid-home">
            {featuredProducts.map(product => (
              <div key={product.id} className="product-card-home">
                <img src={product.image} alt={product.name} />
                <div className="product-info-home">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-category">{product.category}</p>
                  <div className="product-price">${product.price}</div>
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="add-to-cart-btn"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => onNavigate('products')} className="view-all-btn">
            View All Products
          </button>
        </section>
      </div>
    </div>
  );
};

export default Home;