import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../index.css';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [shoes, setShoes] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [newShoe, setNewShoe] = useState({ name: '', category: '', price: '', image: null });
    const [quantities, setQuantities] = useState({});
    const navigate = useNavigate();
    const { addToCart } = useCart();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) setUser(JSON.parse(storedUser));
        fetchShoes();
    }, []);

    const fetchShoes = async () => {
        try {
            const res = await axios.get('http://127.0.0.1:8000/api/shoes');
            setShoes(res.data);
            const defaultQty = {};
            res.data.forEach(shoe => defaultQty[shoe.id] = 1);
            setQuantities(defaultQty);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('name', newShoe.name);
        data.append('price', newShoe.price);
        data.append('category', newShoe.category);
        if (newShoe.image) data.append('image', newShoe.image);

        try {
            const config = { headers: { 'Content-Type': 'multipart/form-data' } };
            if (editingId) {
                data.append('_method', 'PUT');
                await axios.post(`http://127.0.0.1:8000/api/shoes/${editingId}`, data, config);
                toast.success("Shoe Updated!");
            } else {
                await axios.post('http://127.0.0.1:8000/api/shoes', data, config);
                toast.success("Shoe Added!");
            }
            resetForm();
            fetchShoes();
        } catch (err) {
            console.error(err.response?.data);
            toast.error(err.response?.data?.message || "Operation failed!");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure?")) {
            try {
                await axios.delete(`http://127.0.0.1:8000/api/shoes/${id}`);
                toast.success("Deleted!");
                fetchShoes();
            } catch (err) {
                toast.error("Delete failed!");
            }
        }
    };

    const handleAddToCart = (shoe) => {
        if (!user) {
            toast.warning("Please Login first!");
            setTimeout(() => navigate('/login'), 1000);
            return;
        }
        const qty = quantities[shoe.id] || 1;
        addToCart({ ...shoe, quantity: qty });
    };

    const changeQuantity = (shoeId, change) => {
        setQuantities(prev => {
            const newQty = (prev[shoeId] || 1) + change;
            return { ...prev, [shoeId]: newQty < 1 ? 1 : newQty };
        });
    };

    const resetForm = () => {
        setShowForm(false);
        setEditingId(null);
        setNewShoe({ name: '', category: '', price: '', image: null });
    };

    return (
        <div className="dashboard-container">
            <nav className="navbar">
                <h1 className="logo">SHOES<span>AGENCY</span></h1>
                <div className="nav-actions">
                    {user ? (
                        <>
                            <span className="user-greeting">Hi, {user.name}</span>
                            <button className="btn btn-danger" onClick={() => { localStorage.removeItem('user'); window.location.reload(); }}>Logout</button>
                            {user.role != 1 ? (
                                <>
                                    <button className="btn btn-outline" onClick={() => navigate('/cart')}>
                                        Cart
                                    </button>
                                    <button className="btn btn-outline" onClick={() => navigate('/my-orders')}>
                                        My Orders
                                    </button>
                                </>
                            ) : (
                                <button className="btn btn-outline" onClick={() => navigate('/admin/orders')}>
                                    All Orders
                                </button>
                            )}
                        </>
                    ) : (
                        <>
                            <button className="btn btn-outline" onClick={() => navigate('/login')}>Login</button>
                            <button className="btn btn-primary" onClick={() => navigate('/signup')}>Register</button>
                        </>
                    )}
                </div>
            </nav>

            <div className="content-section">
                {user?.role == 1 && !showForm && (
                    <div className="admin-bar">
                        <h2>Admin Panel</h2>
                        <button className="btn btn-success" onClick={() => setShowForm(true)}>
                            + Add New Product
                        </button>
                    </div>
                )}

                {showForm ? (
                    <div className="product-form-card">
                        <div className="form-header">
                            <h3>{editingId ? "Edit Product" : "Add Product"}</h3>
                            <button className="close-btn" onClick={resetForm}>×</button>
                        </div>
                        <form onSubmit={handleSubmit} className="product-form">
                            <div className="form-group">
                                <label>Product Name</label>
                                <input type="text" placeholder="Nike Air Max" value={newShoe.name}
                                    onChange={(e) => setNewShoe({ ...newShoe, name: e.target.value })} required />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Price</label>
                                    <input type="number" placeholder="9999" value={newShoe.price}
                                        onChange={(e) => setNewShoe({ ...newShoe, price: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label>Category</label>
                                    <input type="text" placeholder="Running" value={newShoe.category}
                                        onChange={(e) => setNewShoe({ ...newShoe, category: e.target.value })} required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Product Image</label>
                                <input type="file" className="file-input"
                                    onChange={(e) => setNewShoe({ ...newShoe, image: e.target.files[0] })}
                                    required={!editingId} />
                            </div>
                            <button type="submit" className="btn btn-primary btn-full">
                                {editingId ? "Update Product" : "Save Product"}
                            </button>
                        </form>
                    </div>
                ) : (
                    <>
                        <div className="section-header">
                            <h2>Explore Our Collection</h2>
                            <p>Find your perfect pair from our premium collection</p>
                        </div>

                        <div className="products-grid">
                            {shoes.map(shoe => (
                                <div key={shoe.id} className="product-card">
                                    <div className="product-image">
                                        <img src={shoe.image} alt={shoe.name} />
                                        <span className="product-category">{shoe.category}</span>
                                    </div>
                                    <div className="product-info">
                                        <h3>{shoe.name}</h3>
                                        <p className="product-price">Rs. {shoe.price}</p>

                                        {user?.role == 1 ? (
                                            <div className="admin-actions">
                                                <button className="btn btn-outline btn-sm" onClick={() => {
                                                    setEditingId(shoe.id);
                                                    setNewShoe({
                                                        name: shoe.name,
                                                        category: shoe.category,
                                                        price: shoe.price,
                                                        image: null
                                                    });
                                                    setShowForm(true);
                                                }}>
                                                    Edit
                                                </button>
                                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(shoe.id)}>
                                                    Delete
                                                </button>
                                            </div>
                                        ) : (
                                            <>
                                                <div className="quantity-selector">
                                                    <button className="qty-btn" onClick={() => changeQuantity(shoe.id, -1)} disabled={quantities[shoe.id] <= 1}>-</button>
                                                    <span className="qty-value">{quantities[shoe.id] || 1}</span>
                                                    <button className="qty-btn" onClick={() => changeQuantity(shoe.id, 1)}>+</button>
                                                </div>
                                                <p className="subtotal">Total: Rs. {shoe.price * (quantities[shoe.id] || 1)}</p>
                                                <button className="btn btn-primary btn-full" onClick={() => handleAddToCart(shoe)}>
                                                    Add To Cart
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Dashboard;