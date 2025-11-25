import { useState } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import ForgotPassword from './components/ForgotPassword';
import Home from './pages/Home';
import Products from './components/Products';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import OrderConfirmation from './components/OrderConfirmation';
import OrderConfirm from './components/OrderConfirm';
import OrderTracking from './components/OrderTracking';
import ExpectedDelivery from './components/ExpectedDelivery';
import Invoice from './components/Invoice';
import Profile from './components/Profile';
import Settings from './components/Settings';
import Toast from './components/Toast';
import Sidebar from './components/Sidebar';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [order, setOrder] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: '' });
    }, 3000);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setCurrentView('home');
    showToast('Login successful!', 'success');
  };

  const handleSignup = (userData) => {
    setCurrentView('login');
    showToast('Account created successfully! Please login.', 'success');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setCurrentView('login');
    setCart([]);
    setOrder(null);
    setCurrentOrder(null);
    setSidebarOpen(false);
    showToast('Logged out successfully!', 'info');
  };

  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity }];
      }
    });
    showToast(`${product.name} added to cart!`, 'success');
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
    showToast('Item removed from cart!', 'info');
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity === 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const clearCart = () => {
    setCart([]);
  };

  const handleCheckout = (orderData) => {
    const newOrder = {
      id: Math.random().toString(36).substr(2, 9),
      orderNumber: `OR-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      date: new Date().toISOString(),
      orderDate: new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      }),
      items: cart,
      total: orderData.total,
      totalAmount: orderData.total,
      shippingAddress: orderData.shippingAddress,
      paymentMethod: orderData.paymentMethod,
      paymentId: orderData.paymentId || null,
      status: 'confirmed',
      customerName: user?.name || 'Customer',
      customerEmail: user?.email || 'customer@example.com'
    };
    
    setOrder(newOrder);
    setCurrentOrder(newOrder);
    setCart([]);
    setCurrentView('order-confirm');
    
    // Show appropriate success message based on payment method
    if (orderData.paymentMethod === 'cod') {
      showToast('Order placed successfully! Pay ₹' + orderData.total + ' when your order is delivered.', 'success');
    } else {
      showToast('Payment successful! Order confirmed.', 'success');
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleNavigation = (view) => {
    setCurrentView(view);
    setSidebarOpen(false);
  };

  // Order tracking navigation handlers
  const handleViewOrderConfirm = (order) => {
    setCurrentOrder(order);
    setCurrentView('order-confirm');
  };

  const handleViewTracking = () => {
    setCurrentView('tracking');
  };

  const handleViewInvoice = () => {
    setCurrentView('invoice');
  };

  const handleViewExpectedDelivery = () => {
    setCurrentView('expected-delivery');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
  };

  const handlePrintInvoice = () => {
    window.print();
    showToast('Invoice sent to printer!', 'success');
  };

  const handleUpdateUser = (updatedUser) => {
    setUser(updatedUser);
    showToast('Profile updated successfully!', 'success');
  };

  if (!isLoggedIn) {
    return (
      <div className="App">
        {toast.show && (
          <Toast 
            message={toast.message} 
            type={toast.type} 
            onClose={() => setToast({ show: false, message: '', type: '' })}
          />
        )}
        
        {currentView === 'login' && (
          <Login 
            onLogin={handleLogin}
            onSwitchToSignup={() => setCurrentView('signup')}
            onSwitchToForgotPassword={() => setCurrentView('forgotPassword')}
          />
        )}
        
        {currentView === 'signup' && (
          <Signup 
            onSignup={handleSignup}
            onSwitchToLogin={() => setCurrentView('login')}
            showToast={showToast}
          />
        )}
        
        {currentView === 'forgotPassword' && (
          <ForgotPassword 
            onSwitchToLogin={() => setCurrentView('login')}
            showToast={showToast}
          />
        )}
      </div>
    );
  }

  return (
    <div className="App">
      {toast.show && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast({ show: false, message: '', type: '' })}
        />
      )}
      
      <Sidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        user={user}
        onNavigate={handleNavigation}
        currentView={currentView}
        cartItemCount={getCartItemCount()}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <div className="main-content">
        {currentView === 'home' && (
          <Home 
            user={user}
            onLogout={handleLogout}
            onNavigate={handleNavigation}
            cartItemCount={getCartItemCount()}
            onAddToCart={addToCart}
            onToggleSidebar={toggleSidebar}
          />
        )}
        
        {currentView === 'products' && (
          <Products 
            user={user}
            onLogout={handleLogout}
            onNavigate={handleNavigation}
            onProductSelect={setSelectedProduct}
            cartItemCount={getCartItemCount()}
            onAddToCart={addToCart}
            onToggleSidebar={toggleSidebar}
          />
        )}
        
        {currentView === 'product-detail' && selectedProduct && (
          <ProductDetail 
            product={selectedProduct}
            user={user}
            onLogout={handleLogout}
            onNavigate={handleNavigation}
            onAddToCart={addToCart}
            cartItemCount={getCartItemCount()}
            onToggleSidebar={toggleSidebar}
          />
        )}
        
        {currentView === 'cart' && (
          <Cart 
            cart={cart}
            user={user}
            onLogout={handleLogout}
            onNavigate={handleNavigation}
            onUpdateQuantity={updateCartQuantity}
            onRemoveItem={removeFromCart}
            onClearCart={clearCart}
            cartItemCount={getCartItemCount()}
            onToggleSidebar={toggleSidebar}
            onCheckout={() => setCurrentView('checkout')}
          />
        )}
        
        {currentView === 'checkout' && (
          <Checkout 
            cart={cart}
            user={user}
            onLogout={handleLogout}
            onNavigate={handleNavigation}
            onCheckout={handleCheckout}
            cartItemCount={getCartItemCount()}
            onToggleSidebar={toggleSidebar}
            showToast={showToast}
          />
        )}
        
        {currentView === 'order-confirmation' && order && (
          <OrderConfirmation 
            order={order}
            user={user}
            onLogout={handleLogout}
            onNavigate={handleNavigation}
            cartItemCount={getCartItemCount()}
            onToggleSidebar={toggleSidebar}
          />
        )}

        {/* Order Tracking Components */}
        {currentView === 'order-confirm' && currentOrder && (
          <OrderConfirm 
            order={currentOrder}
            onViewTracking={handleViewTracking}
            onViewInvoice={handleViewInvoice}
            onBack={handleBackToHome}
          />
        )}
        
        {currentView === 'tracking' && currentOrder && (
          <OrderTracking 
            order={currentOrder}
            onBack={() => setCurrentView('order-confirm')}
            onViewExpectedDelivery={handleViewExpectedDelivery}
          />
        )}
        
        {currentView === 'expected-delivery' && currentOrder && (
          <ExpectedDelivery 
            order={currentOrder}
            onBack={() => setCurrentView('tracking')}
            onViewTracking={() => setCurrentView('tracking')}
          />
        )}
        
        {currentView === 'invoice' && currentOrder && (
          <Invoice 
            order={currentOrder}
            onClose={() => setCurrentView('order-confirm')}
            onPrint={handlePrintInvoice}
          />
        )}

        {/* Profile and Settings Components */}
        {currentView === 'profile' && (
          <Profile 
            user={user}
            onNavigate={handleNavigation}
            onUpdateUser={handleUpdateUser}
          />
        )}

        {currentView === 'settings' && (
          <Settings 
            user={user}
            onNavigate={handleNavigation}
          />
        )}
      </div>
    </div>
  );
}

export default App;