import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import '../index.css';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (!user || user.role != 1) {
            toast.error("Admin access only");
            navigate('/dashboard');
            return;
        }
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await axios.get('http://127.0.0.1:8000/api/orders');
            setOrders(res.data);
        } catch (err) {
            toast.error("Failed to load orders");
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            await axios.put(`http://127.0.0.1:8000/api/orders/${orderId}/status`, {
                status: newStatus
            });
            toast.success("Status updated");
            fetchOrders();
        } catch (err) {
            toast.error("Update failed");
        }
    };

    if (loading) return <div className="dashboard-container"><p>Loading...</p></div>;

    return (
        <div className="dashboard-container">
            <nav className="navbar">
                <h1 className="logo" onClick={() => navigate('/dashboard')}>SNEAK<span>VERSE</span></h1>
                <div className="nav-actions">
                    <button className="btn btn-outline" onClick={() => navigate('/dashboard')}>
                        Back to Dashboard
                    </button>
                </div>
            </nav>

            <div className="content-section">
                <div className="section-header">
                    <h2>All Orders</h2>
                    <p>Total: {orders.length} orders</p>
                </div>

                <div className="orders-list">
                    {orders.map(order => (
                        <div key={order.id} className="order-card">
                            <div className="order-header">
                                <div>
                                    <h3>Order #{order.id}</h3>
                                    <p className="order-user">
                                        Customer: {order.user?.name} ({order.user?.email})
                                    </p>
                                    <p className="order-date">
                                        {new Date(order.created_at).toLocaleString()}
                                    </p>
                                </div>
                                <div className="order-actions">
                                    <select
                                        value={order.status}
                                        onChange={(e) => updateStatus(order.id, e.target.value)}
                                        className="status-select"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="completed">Completed</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                </div>
                            </div>

                            <div className="order-items">
                                {order.items.map((item, idx) => (
                                    <div key={idx} className="order-item">
                                        <img src={item.image} alt={item.name} />
                                        <div>
                                            <p className="item-name">{item.name}</p>
                                            <p className="item-qty">Qty: {item.quantity} × Rs. {item.price}</p>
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
            </div>
        </div>
    );
};

export default AdminOrders;