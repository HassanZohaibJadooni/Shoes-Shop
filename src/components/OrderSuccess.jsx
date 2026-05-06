import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../index.css';

const OrderSuccess = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const orderId = location.state?.orderId;

    return (
        <div className="dashboard-container">
            <nav className="navbar">
                <h1 className="logo" onClick={() => navigate('/dashboard')}>SNEAK<span>VERSE</span></h1>
            </nav>
            <div className="content-section">
                <div className="order-success">
                    <div className="success-icon">✓</div>
                    <h2>Order Placed Successfully!</h2>
                    <p>Your order ID is: <strong>#{orderId}</strong></p>
                    <p>We'll send you an email confirmation shortly.</p>
                    <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
                        Continue Shopping
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess;