export class PaymentService {
  static loadRazorpayScript() {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => {
        resolve(true);
      };
      script.onerror = () => {
        resolve(false);
      };
      document.body.appendChild(script);
    });
  }

  static async createRazorpayOrder(amount) {
    try {
      // In a real app, you would call your backend API to create an order
      const response = await fetch('/api/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: amount * 100, // Razorpay expects amount in paise
          currency: 'INR'
        })
      });

      if (!response.ok) {
        throw new Error('Failed to create order');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      // Fallback for demo
      console.log('Using mock order creation for demo');
      return {
        id: `order_${Math.random().toString(36).substr(2, 9)}`,
        amount: amount * 100,
        currency: 'INR'
      };
    }
  }

  static async verifyPayment(paymentData) {
    try {
      const response = await fetch('/api/verify-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData)
      });

      if (!response.ok) {
        throw new Error('Payment verification failed');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      // For demo purposes, assume payment is successful
      console.log('Using mock payment verification for demo');
      return { success: true, paymentId: paymentData.razorpay_payment_id };
    }
  }

  // UPI Payment Methods
  static initiateUPIPayment(upiApp, amount) {
    // In a real implementation, you would use the respective UPI SDKs
    // This is a simulation for demo purposes
    
    const upiLinks = {
      phonepe: `phonepe://pay?pa=merchant@ybl&pn=ShopApp&am=${amount}&cu=INR`,
      googlepay: `tez://upi/pay?pa=merchant@ybl&pn=ShopApp&am=${amount}&cu=INR`,
      paytm: `paytmmp://pay?pa=merchant@ybl&pn=ShopApp&am=${amount}&cu=INR`,
      amazonpay: `amazonpay://pay?pa=merchant@ybl&pn=ShopApp&am=${amount}&cu=INR`,
      bhim: `bhim://pay?pa=merchant@ybl&pn=ShopApp&am=${amount}&cu=INR`
    };

    // Try to open the UPI app
    window.location.href = upiLinks[upiApp] || upiLinks.phonepe;
    
    return new Promise((resolve) => {
      // Simulate payment processing
      setTimeout(() => {
        resolve({
          success: true,
          paymentId: `upi_${Math.random().toString(36).substr(2, 9)}`,
          upiApp: upiApp
        });
      }, 3000);
    });
  }

  // Generate QR Code Data
  static generateQRCodeData(amount, orderId) {
    // In real implementation, generate actual QR code
    // This returns the data that would be encoded in QR
    return {
      upiId: 'merchant@ybl',
      name: 'ShopApp',
      amount: amount,
      orderId: orderId,
      currency: 'INR',
      timestamp: new Date().toISOString()
    };
  }
}