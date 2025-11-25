import React, { useState } from 'react';
import './ProductDetail.css';

const ProductDetail = ({ product, user, onLogout, onNavigate, onAddToCart, cartItemCount }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const productImages = [
    product.image,
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=300&fit=crop"
  ];

  const relatedProducts = [
    {
      id: 9,
      name: "Wireless Earbuds",
      price: 59.99,
      image: "https://images.unsplash.com/photo-1590658165737-15a047b8b5e0?w=300&h=200&fit=crop"
    },
    {
      id: 10,
      name: "Phone Case",
      price: 19.99,
      image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300&h=200&fit=crop"
    },
    {
      id: 11,
      name: "Charging Cable",
      price: 14.99,
      image: "https://images.unsplash.com/photo-1609592810795-13b00c18bc2f?w=300&h=200&fit=crop"
    }
  ];

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
    setQuantity(1);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="product-detail-container">
      <nav className="navbar">
        <div className="nav-brand">ShopApp</div>
        <div className="nav-items">
          <button onClick={() => onNavigate('home')} className="nav-btn">Home</button>
          <button onClick={() => onNavigate('products')} className="nav-btn">Products</button>
          <div className="cart-icon" onClick={() => onNavigate('cart')}>
            🛒
            {cartItemCount > 0 && <span className="cart-count">{cartItemCount}</span>}
          </div>
          <span className="welcome-text">Welcome, {user?.name}</span>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="product-detail-content">
        <button onClick={() => onNavigate('products')} className="back-btn">← Back to Products</button>
        
        <div className="product-detail-main">
          <div className="product-images">
            <div className="main-image">
              <img src={productImages[selectedImage]} alt={product.name} />
            </div>
            <div className="image-thumbnails">
              {productImages.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${product.name} view ${index + 1}`}
                  className={selectedImage === index ? 'active' : ''}
                  onClick={() => setSelectedImage(index)}
                />
              ))}
            </div>
          </div>

          <div className="product-info-detail">
            <h1>{product.name}</h1>
            <div className="product-rating-large">
              {'★'.repeat(Math.floor(product.rating))}
              {'☆'.repeat(5 - Math.floor(product.rating))}
              <span>({product.rating}) • 128 Reviews</span>
            </div>
            <div className="product-price-large">${product.price}</div>
            <p className="product-description-detail">
              {product.description} This premium product offers exceptional quality and durability. 
              Perfect for everyday use with advanced features that make life easier.
            </p>

            <div className="product-features">
              <h3>Features:</h3>
              <ul>
                <li>Premium quality materials</li>
                <li>1-year warranty included</li>
                <li>Free shipping worldwide</li>
                <li>30-day money back guarantee</li>
              </ul>
            </div>

            <div className="purchase-section">
              <div className="quantity-selector">
                <label>Quantity:</label>
                <div className="quantity-controls">
                  <button onClick={() => handleQuantityChange(-1)}>-</button>
                  <span>{quantity}</span>
                  <button onClick={() => handleQuantityChange(1)}>+</button>
                </div>
              </div>

              <div className="action-buttons">
                <button className="add-to-cart-btn" onClick={handleAddToCart}>
                  Add to Cart 🛒
                </button>
                <button className="buy-now-btn">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="related-products">
          <h2>You Might Also Like</h2>
          <div className="related-products-grid">
            {relatedProducts.map(relatedProduct => (
              <div key={relatedProduct.id} className="related-product-card">
                <img src={relatedProduct.image} alt={relatedProduct.name} />
                <h4>{relatedProduct.name}</h4>
                <div className="related-product-price">${relatedProduct.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;