import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const Shop = () => {
  const [products] = useState([
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 99.99,
      image: 'https://via.placeholder.com/300x200/4A90E2/FFFFFF?text=Headphones',
      description: 'High-quality wireless headphones with noise cancellation'
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: 199.99,
      image: 'https://via.placeholder.com/300x200/50E3C2/FFFFFF?text=Smart+Watch',
      description: 'Feature-rich smartwatch with health monitoring'
    },
    {
      id: 3,
      name: 'Laptop Backpack',
      price: 49.99,
      image: 'https://via.placeholder.com/300x200/9013FE/FFFFFF?text=Backpack',
      description: 'Durable laptop backpack with multiple compartments'
    },
    {
      id: 4,
      name: 'Bluetooth Speaker',
      price: 79.99,
      image: 'https://via.placeholder.com/300x200/F5A623/FFFFFF?text=Speaker',
      description: 'Portable Bluetooth speaker with excellent sound quality'
    },
    {
      id: 5,
      name: 'Gaming Mouse',
      price: 59.99,
      image: 'https://via.placeholder.com/300x200/D0021B/FFFFFF?text=Gaming+Mouse',
      description: 'Precision gaming mouse with RGB lighting'
    },
    {
      id: 6,
      name: 'Mechanical Keyboard',
      price: 89.99,
      image: 'https://via.placeholder.com/300x200/417505/FFFFFF?text=Keyboard',
      description: 'Mechanical keyboard with customizable keys'
    }
  ]);

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="shop-container">
      <div className="shop-header">
        <h1>Our Products</h1>
        <p>Discover amazing products at great prices</p>
        <div className="cart-info">
          Cart Items: {cart.length}
        </div>
      </div>
      
      <div className="products-grid">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default Shop;