import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import '../index.css';

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await axios.get(`http://127.0.0.1:8000/api/orders/user/${user.id}`);
            setOrders(res.data);
        } catch (err) {
            toast.error("Failed to load orders");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="dashboard-container"><p>Loading...</p></div>;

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

            <div className="content-section">
                <div className="section-header">
                    <h2>My Orders</h2>
                    <p>Track your order history</p>
                </div>

                {orders.length === 0 ? (
                    <div className="empty-cart">
                        <h2>No orders yet</h2>
                        <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
                            Start Shopping
                        </button>
                    </div>
                ) : (
                    <div className="orders-list">
                        {orders.map(order => (
                            <div key={order.id} className="order-card">
                                <div className="order-header">
                                    <div>
                                        <h3>Order #{order.id}</h3>
                                        <p className="order-date">
                                            {new Date(order.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <span className={`status-badge status-${order.status}`}>
                                        {order.status}
                                    </span>
                                </div>

                                <div className="order-items">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="order-item">
                                            <img src={item.image} alt={item.name} />
                                            <div>
                                                <p className="item-name">{item.name}</p>
                                                <p className="item-qty">Qty: {item.quantity}</p>
                                            </div>
                                            <p className="item-price">Rs. {item.price * item.quantity}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="order-footer">
                                    <strong>Total: Rs. {order.total}</strong>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyOrders;