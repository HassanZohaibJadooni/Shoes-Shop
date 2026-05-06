import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';
import axios from 'axios';
import '../index.css';

const Cart = () => {
    const navigate = useNavigate();
    const { cartItems, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart();
    const user = JSON.parse(localStorage.getItem('user'));

    const handleCheckout = () => {
        if (!user) {
            toast.error("Login required");
            navigate('/login');
            return;
        }

        if (cartItems.length === 0) {
            toast.error("Cart is empty");
            return;
        }

        navigate('/checkout');
    };

    if (cartItems.length === 0) {
        return (
            <div className="dashboard-container">
                <nav className="navbar">
                    <h1 className="logo" onClick={() => navigate('/dashboard')}>SNEAK<span>VERSE</span></h1>
                    <div className="nav-actions">
                        <button className="btn btn-outline" onClick={() => navigate('/dashboard')}>
                            Back to Shop
                        </button>
                    </div>
                </nav>
                <div className="empty-cart">
                    <h2>Your cart is empty</h2>
                    <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            <nav className="navbar">
                <h1 className="logo" onClick={() => navigate('/dashboard')}>SNEAK<span>VERSE</span></h1>
                <div className="nav-actions">
                    <button className="btn btn-outline" onClick={() => navigate('/dashboard')}>
                        Continue Shopping
                    </button>
                </div>
            </nav>

            <div className="content-section">
                <div className="section-header">
                    <h2>Your Cart</h2>
                    <p>{cartItems.length} items in cart</p>
                </div>

                <div className="cart-container">
                    <div className="cart-items">
                        {cartItems.map(item => (
                            <div key={item.id} className="cart-item">
                                <img src={item.image} alt={item.name} />
                                <div className="cart-item-info">
                                    <h3>{item.name}</h3>
                                    <p className="cart-category">{item.category}</p>
                                    <p className="cart-price">Rs. {item.price}</p>
                                </div>
                                <div className="cart-item-actions">
                                    <div className="quantity-selector">
                                        <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>-</button>
                                        <span className="qty-value">{item.quantity}</span>
                                        <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                    </div>
                                    <p className="item-total">Rs. {item.price * item.quantity}</p>
                                    <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(item.id)}>
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3>Order Summary</h3>
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>Rs. {getTotalPrice()}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div className="summary-row total">
                            <span>Total</span>
                            <span>Rs. {getTotalPrice()}</span>
                        </div>
                        <button className="btn btn-primary btn-full" onClick={handleCheckout}>
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;