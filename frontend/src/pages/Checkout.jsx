import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const [formData, setFormData] = useState({
    name: '', email: '', address: '', city: '', zip: '', cardName: '', cardNumber: '', exp: '', cvv: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [upiId, setUpiId] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Mock API call to backend checkout endpoint
    fetch('http://localhost:5000/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: cartItems,
        totalAmount: cartTotal,
        customerDetails: formData,
        paymentMethod,
        upiId: paymentMethod === 'upi' ? upiId : null
      })
    })
    .then(res => res.json())
    .then(data => {
      setLoading(false);
      if(data.success) {
        setOrderComplete(true);
        clearCart();
      }
    })
    .catch(err => {
      console.error(err);
      setLoading(false);
      alert("Payment failed. Please try again.");
    });
  };

  if (orderComplete) {
    return (
      <div className="checkout-page container flex-center animate-fade-in">
        <div className="success-card glass">
          <CheckCircle size={64} className="success-icon" />
          <h2>Order Confirmed!</h2>
          <p>Thank you for shopping with HarvestHub. Your fresh vegetables are on the way.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>Return Home</button>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page container flex-center">
        <div className="empty-checkout">
          <h2>Your cart is empty</h2>
          <button className="btn btn-primary mt-4" onClick={() => navigate('/shop')}>Go to Shop</button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page container animate-fade-in">
      <h1>Checkout</h1>
      
      <div className="checkout-container">
        <div className="checkout-form-section glass">
          <form onSubmit={handleSubmit}>
            <h3>Shipping Details</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="name" required onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" required onChange={handleChange} />
              </div>
            </div>
            
            <div className="form-group">
              <label>Address</label>
              <input type="text" name="address" required onChange={handleChange} />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>City</label>
                <input type="text" name="city" required onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>ZIP Code</label>
                <input type="text" name="zip" required onChange={handleChange} />
              </div>
            </div>

            <h3 className="mt-4">Payment Details</h3>
            <div className="payment-method-toggle" style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 500 }}>
                <input type="radio" name="payment" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} /> Credit/Debit Card
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 500 }}>
                <input type="radio" name="payment" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} /> UPI
              </label>
            </div>

            {paymentMethod === 'card' ? (
              <>
                <div className="form-group">
                  <label>Name on Card</label>
                  <input type="text" name="cardName" required={paymentMethod === 'card'} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Card Number</label>
                  <input type="text" name="cardNumber" required={paymentMethod === 'card'} onChange={handleChange} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input type="text" name="exp" placeholder="MM/YY" required={paymentMethod === 'card'} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input type="text" name="cvv" required={paymentMethod === 'card'} onChange={handleChange} />
                  </div>
                </div>
              </>
            ) : (
              <div className="form-group">
                <label>UPI ID (VPA)</label>
                <input type="text" name="upiId" placeholder="example@upi" required={paymentMethod === 'upi'} value={upiId} onChange={(e) => setUpiId(e.target.value)} />
              </div>
            )}

            <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
              {loading ? 'Processing...' : `Pay ₹${cartTotal.toFixed(2)}`}
            </button>
          </form>
        </div>

        <div className="checkout-summary glass">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {cartItems.map(item => (
              <div key={item.id} className="summary-item">
                <div className="summary-item-info">
                  <span className="qty">{item.quantity}x</span>
                  <span>{item.name}</span>
                </div>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-totals">
            <div className="total-row">
              <span>Subtotal</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>
            <div className="total-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="total-row final-total">
              <span>Total</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
