import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../index.css';

const Checkout = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        customer_name: '',
        phone: '',
        address: '',
        city: '',
        payment_method: 'cod'
    });
    const [loading, setLoading] = useState(false);

    const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
    const user = JSON.parse(localStorage.getItem('user'));
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await axios.post('http://127.0.0.1:8000/api/orders', {
                user_id: user.id,
                customer_name: formData.customer_name,
                phone: formData.phone,
                address: formData.address,
                city: formData.city,
                payment_method: formData.payment_method,
                items: cartItems,
                total: total
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });

            alert('Order placed successfully! Check your email.');
            localStorage.removeItem('cart');
            navigate('/my-orders');
        } catch (error) {
            console.error(error);
            alert('Order failed. Try again.');
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return <div className="empty-cart-msg">Your cart is empty</div>
    }

    return (
        <div className="checkout-container">
            <h1 className="checkout-title">Checkout</h1>

            <div className="checkout-grid">
                <div className="checkout-form-section">
                    <h2 className="form-heading">Shipping & Billing Details</h2>
                    <p className="checkout-subtitle">
                        Enter your delivery address. This will be used for billing as well.
                    </p>

                    <form onSubmit={handleSubmit} className="checkout-form">
                        <input
                            type="text"
                            name="customer_name"
                            placeholder="Full Name"
                            value={formData.customer_name}
                            onChange={handleChange}
                            required
                            className="form-input"
                        />

                        <input
                            type="text"
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="form-input"
                        />

                        <textarea
                            name="address"
                            placeholder="Full Address"
                            value={formData.address}
                            onChange={handleChange}
                            required
                            rows="3"
                            className="form-textarea"
                        />

                        <input
                            type="text"
                            name="city"
                            placeholder="City"
                            value={formData.city}
                            onChange={handleChange}
                            required
                            className="form-input"
                        />

                        <div className="payment-section">
                            <h3>Payment Method</h3>
                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="payment_method"
                                    value="cod"
                                    checked={formData.payment_method === 'cod'}
                                    onChange={handleChange}
                                />
                                <span>Cash on Delivery</span>
                            </label>
                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="payment_method"
                                    value="card"
                                    checked={formData.payment_method === 'card'}
                                    onChange={handleChange}
                                />
                                <span>Debit/Credit Card</span>
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="checkout-btn"
                        >
                            {loading ? 'Placing Order...' : `Place Order - Rs. ${total}`}
                        </button>
                    </form>
                </div>

                <div className="order-summary-section">
                    <h2>Order Summary</h2>
                    <div className="summary-items">
                        {cartItems.map((item, index) => (
                            <div key={index} className="summary-item">
                                <span className="summary-item-name">{item.name} x {item.quantity}</span>
                                <span>Rs. {item.price * item.quantity}</span>
                            </div>
                        ))}
                    </div>
                    <div className="summary-total">
                        <span>Total</span>
                        <span>Rs. {total}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;