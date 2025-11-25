import React, { useState } from 'react';
import './Products.css';

const Products = ({ user, onLogout, onNavigate, onProductSelect, cartItemCount, onAddToCart }) => {
  const [quantities, setQuantities] = useState({});
  const [addingToCart, setAddingToCart] = useState({});
  const [selectedCategory, setSelectedCategory] = useState('all');

  const products = [
    // Electronics
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      price: 23000,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=400&fit=crop",
      category: "Electronics",
      rating: 4.5,
      description: "High-quality wireless headphones with noise cancellation"
    },
    {
      id: 2,
      name: "Smart Fitness Watch",
      price: 12000,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=400&fit=crop",
      category: "Electronics",
      rating: 4.3,
      description: "Track your fitness goals with this advanced smartwatch"
    },
    {
      id: 3,
      name: "Professional Camera",
      price: 30000,
      image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&h=400&fit=crop",
      category: "Electronics",
      rating: 4.8,
      description: "Capture stunning photos with this professional DSLR"
    },
    {
      id: 4,
      name: "Gaming Laptop",
      price: 25000,
      image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=400&fit=crop",
      category: "Electronics",
      rating: 4.6,
      description: "High-performance gaming laptop with RTX graphics"
    },
    {
      id: 5,
      name: "Wireless Earbuds",
      price: 35000,
      image: "data:image/jpeg;base64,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",
      category: "Electronics",
      rating: 4.4,
      description: "True wireless earbuds with crystal clear sound"
    },
    {
      id: 6,
      name: "Tablet Pro",
      price: 45000,
      image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=400&fit=crop",
      category: "Electronics",
      rating: 4.7,
      description: "Powerful tablet for work and entertainment"
    },

    // Clothing
    {
      id: 7,
      name: "Organic Cotton T-Shirt",
      price: 29000,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=400&fit=crop",
      category: "Clothing",
      rating: 4.7,
      description: "Comfortable and sustainable organic cotton t-shirt"
    },
    {
      id: 8,
      name: "Denim Jacket",
      price: 83000,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=400&fit=crop",
      category: "Clothing",
      rating: 4.5,
      description: "Classic denim jacket for everyday wear"
    },
    {
      id: 9,
      name: "Winter Parka",
      price: 19999,
      image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500&h=400&fit=crop",
      category: "Clothing",
      rating: 4.8,
      description: "Warm winter parka with waterproof coating"
    },
    {
      id: 10,
      name: "Yoga Pants",
      price: 4999,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFUm4v-sxsAVhztm4kocP7o1cg6SLC1YXmgQ&s",
      category: "Clothing",
      rating: 4.6,
      description: "Comfortable yoga pants for active lifestyle"
    },

    // Footwear
    {
      id: 11,
      name: "Running Shoes",
      price: 8999,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=400&fit=crop",
      category: "Footwear",
      rating: 4.4,
      description: "Lightweight running shoes for maximum performance"
    },
    {
      id: 12,
      name: "Leather Boots",
      price: 15999,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSaP4wpPxIdrBh7HvEWTIj9DLkDlP2MKb8lw&s",
      category: "Footwear",
      rating: 4.7,
      description: "Premium leather boots for all seasons"
    },
    {
      id: 13,
      name: "Basketball Sneakers",
      price: 12999,
      image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=400&fit=crop",
      category: "Footwear",
      rating: 4.5,
      description: "High-performance basketball sneakers"
    },

    // Home & Kitchen
    {
      id: 14,
      name: "Stainless Steel Water Bottle",
      price: 24999,
      image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&h=400&fit=crop",
      category: "Home",
      rating: 4.6,
      description: "Keep your drinks hot or cold for hours"
    },
    {
      id: 15,
      name: "Ceramic Coffee Mug",
      price: 14998,
      image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&h=400&fit=crop",
      category: "Home",
      rating: 4.2,
      description: "Beautiful handmade ceramic mug for your morning coffee"
    },
    {
      id: 16,
      name: "Air Fryer",
      price: 89990,
      image: "data:image/jpeg;base64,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",
      category: "Home",
      rating: 4.8,
      description: "Healthy cooking with advanced air frying technology"
    },
    {
      id: 17,
      name: "Blender Pro",
      price: 79990,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXjBGnP-DM1OLWegrKsIQWRZV6SFBDnRGNcA&s",
      category: "Home",
      rating: 4.5,
      description: "Professional blender for smoothies and more"
    },

    // Accessories
    {
      id: 18,
      name: "Laptop Backpack",
      price: 49990,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=400&fit=crop",
      category: "Accessories",
      rating: 4.5,
      description: "Durable and stylish backpack for your laptop and gadgets"
    },
    {
      id: 19,
      name: "Smartphone Case",
      price: 19990,
      image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&h=400&fit=crop",
      category: "Accessories",
      rating: 4.3,
      description: "Protective case for your smartphone"
    },
    {
      id: 20,
      name: "Sunglasses",
      price: 39990,
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=400&fit=crop",
      category: "Accessories",
      rating: 4.6,
      description: "Stylish sunglasses with UV protection"
    },
    {
      id: 21,
      name: "Leather Wallet",
      price: 45990,
      image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&h=400&fit=crop",
      category: "Accessories",
      rating: 4.4,
      description: "Genuine leather wallet with multiple compartments"
    },
    {
      id: 22,
      name: "Fitness Tracker",
      price: 79990,
      image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&h=400&fit=crop",
      category: "Accessories",
      rating: 4.2,
      description: "Track your steps, heart rate, and sleep patterns"
    },
    {
      id: 23,
      name: "Portable Speaker",
      price: 69990,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=400&fit=crop",
      category: "Accessories",
      rating: 4.7,
      description: "Waterproof portable speaker with amazing sound"
    },
    {
      id: 24,
      name: "Wireless Charger",
      price: 29990,
      image: "data:image/jpeg;base64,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",
      category: "Accessories",
      rating: 4.1,
      description: "Fast wireless charging for your devices"
    },
    
    // Additional Products for More Variety
    
    // Electronics - More
    {
      id: 25,
      name: "Smartphone Pro",
      price: 899990,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=400&fit=crop",
      category: "Electronics",
      rating: 4.6,
      description: "Latest smartphone with advanced camera and performance"
    },
    {
      id: 26,
      name: "Gaming Console",
      price: 399990,
      image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&h=400&fit=crop",
      category: "Electronics",
      rating: 4.7,
      description: "Next-gen gaming console with 4K gaming"
    },
    {
      id: 27,
      name: "Noise Cancelling Headphones",
      price: 299990,
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=400&fit=crop",
      category: "Electronics",
      rating: 4.8,
      description: "Premium noise cancelling headphones"
    },
    
    // Clothing - More
    {
      id: 28,
      name: "Casual Dress Shirt",
      price: 39990,
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=400&fit=crop",
      category: "Clothing",
      rating: 4.3,
      description: "Comfortable casual dress shirt for everyday wear"
    },
    {
      id: 29,
      name: "Summer Shorts",
      price: 34990,
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=400&fit=crop",
      category: "Clothing",
      rating: 4.4,
      description: "Lightweight summer shorts for warm weather"
    },
    {
      id: 30,
      name: "Wool Sweater",
      price: 79990,
      image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=400&fit=crop",
      category: "Clothing",
      rating: 4.6,
      description: "Warm wool sweater for cold seasons"
    },
    
    // Footwear - More
    {
      id: 31,
      name: "Casual Loafers",
      price: 89990,
      image: "https://images.unsplash.com/photo-1542280756-74b2f55e73ab?w=500&h=400&fit=crop",
      category: "Footwear",
      rating: 4.5,
      description: "Comfortable casual loafers for everyday wear"
    },
    {
      id: 32,
      name: "Hiking Boots",
      price: 129990,
      image: "data:image/jpeg;base64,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",
      category: "Footwear",
      rating: 4.7,
      description: "Durable hiking boots for outdoor adventures"
    },
    
    // Home - More
    {
      id: 33,
      name: "Smart LED TV",
      price: 699990,
      image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=400&fit=crop",
      category: "Home",
      rating: 4.6,
      description: "55-inch Smart LED TV with 4K resolution"
    },
    {
      id: 34,
      name: "Coffee Maker",
      price: 149990,
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&h=400&fit=crop",
      category: "Home",
      rating: 4.4,
      description: "Automatic coffee maker with built-in grinder"
    },
    {
      id: 35,
      name: "Robot Vacuum",
      price: 249990,
      image: "data:image/jpeg;base64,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",
      category: "Home",
      rating: 4.3,
      description: "Smart robot vacuum with mapping technology"
    },
    
    // Accessories - More
    {
      id: 36,
      name: "Smartwatch Band",
      price: 24990,
      image: "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=500&h=400&fit=crop",
      category: "Accessories",
      rating: 4.2,
      description: "Premium leather band for your smartwatch"
    },
    {
      id: 37,
      name: "Laptop Stand",
      price: 39990,
      image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=400&fit=crop",
      category: "Accessories",
      rating: 4.5,
      description: "Adjustable laptop stand for better ergonomics"
    },
    {
      id: 38,
      name: "Power Bank",
      price: 49990,
      image: "data:image/jpeg;base64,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",
      category: "Accessories",
      rating: 4.4,
      description: "High-capacity power bank for all your devices"
    },
    {
      id: 39,
      name: "Desk Organizer",
      price: 29990,
      image: "data:image/jpeg;base64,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",
      category: "Accessories",
      rating: 4.3,
      description: "Multi-compartment desk organizer"
    },
    {
      id: 40,
      name: "Travel Pillow",
      price: 19990,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJOACCtx_lsWHaPErgrEvGuQGZtRb77-n59Q&s",
      category: "Accessories",
      rating: 4.1,
      description: "Comfortable travel pillow for long journeys"
    }
  ];

  const categories = ['all', 'Electronics', 'Clothing', 'Footwear', 'Home', 'Accessories'];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const handleProductClick = (product) => {
    onProductSelect(product);
    onNavigate('product-detail');
  };

  const handleAddToCart = async (product, e) => {
    if (e) e.stopPropagation();
    
    const quantity = quantities[product.id] || 1;
    setAddingToCart(prev => ({ ...prev, [product.id]: true }));
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    onAddToCart(product, quantity);
    setAddingToCart(prev => ({ ...prev, [product.id]: false }));
    setQuantities(prev => ({ ...prev, [product.id]: 1 }));
  };

  const handleBuyNow = async (product, e) => {
    if (e) e.stopPropagation();
    
    const quantity = quantities[product.id] || 1;
    setAddingToCart(prev => ({ ...prev, [product.id]: true }));
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    onAddToCart(product, quantity);
    setAddingToCart(prev => ({ ...prev, [product.id]: false }));
    setQuantities(prev => ({ ...prev, [product.id]: 1 }));
    onNavigate('cart');
  };

  const handleQuantityChange = (productId, change, e) => {
    if (e) e.stopPropagation();
    const currentQuantity = quantities[productId] || 1;
    const newQuantity = Math.max(1, Math.min(10, currentQuantity + change));
    setQuantities(prev => ({ ...prev, [productId]: newQuantity }));
  };

  const getQuantity = (productId) => {
    return quantities[productId] || 1;
  };

  return (
    <div className="products-container">
      <nav className="navbar">
        <div className="nav-brand">ShopApp</div>
        <div className="nav-items">
          <button onClick={() => onNavigate('home')} className="nav-btn">Home</button>
          <button onClick={() => onNavigate('products')} className="nav-btn active">Products</button>
          <div className="cart-icon" onClick={() => onNavigate('cart')}>
            🛒
            {cartItemCount > 0 && <span className="cart-count">{cartItemCount}</span>}
          </div>
          <span className="welcome-text">Welcome, {user?.name}</span>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="products-content">
        <div className="products-header">
          <h1>Our Products</h1>
          <p>Discover amazing products at great prices</p>
        </div>

        {/* Category Filter */}
        <div className="category-filter">
          <h3>Categories</h3>
          <div className="category-buttons">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
                data-category={category}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
                <span className="product-count">
                  ({category === 'all' ? products.length : products.filter(p => p.category === category).length})
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card" onClick={() => handleProductClick(product)}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <div className="product-category">{product.category}</div>
                <div className="product-actions-overlay">
                  <button 
                    className={`quick-add-btn ${addingToCart[product.id] ? 'loading' : ''}`}
                    onClick={(e) => handleAddToCart(product, e)}
                    disabled={addingToCart[product.id]}
                  >
                    {addingToCart[product.id] ? 'Adding...' : 'Add to Cart'}
                  </button>
                </div>
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-rating">
                  {'★'.repeat(Math.floor(product.rating))}
                  {'☆'.repeat(5 - Math.floor(product.rating))}
                  <span>({product.rating})</span>
                </div>
                <div className="product-price">${product.price}</div>
                
                <div className="product-actions">
                  <div className="quantity-selector-small">
                    <button 
                      className="quantity-btn"
                      onClick={(e) => handleQuantityChange(product.id, -1, e)}
                    >
                      -
                    </button>
                    <span className="quantity-display">{getQuantity(product.id)}</span>
                    <button 
                      className="quantity-btn"
                      onClick={(e) => handleQuantityChange(product.id, 1, e)}
                    >
                      +
                    </button>
                  </div>
                  
                  <div className="action-buttons">
                    <button 
                      className={`add-to-cart-btn ${addingToCart[product.id] ? 'loading' : ''}`}
                      onClick={(e) => handleAddToCart(product, e)}
                      disabled={addingToCart[product.id]}
                    >
                      {addingToCart[product.id] ? (
                        <>
                          <span className="spinner"></span>
                          Adding...
                        </>
                      ) : (
                        'Add to Cart'
                      )}
                    </button>
                    
                    <button 
                      className="buy-now-btn"
                      onClick={(e) => handleBuyNow(product, e)}
                      disabled={addingToCart[product.id]}
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;