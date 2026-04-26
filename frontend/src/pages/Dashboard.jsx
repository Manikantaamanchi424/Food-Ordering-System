/**
 * Dashboard.jsx
 * Represents the User Profile & Order History section.
 *
 * Logic Explained:
 * 1. Fetches all past orders for the logged-in user via GET /api/orders.
 * 2. Displays each order with its status badge, total, and timestamp.
 * 3. Users can click "Continue Shopping" to go back to restaurants.
 */
import React, { useEffect, useState, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchOrders = async () => {
            try {
                const res = await API.get('/orders');
                setOrders(res.data);
            } catch (err) {
                console.error("Order fetch error:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, [user]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'PENDING': return '#f39c12';
            case 'PREPARING': return '#3498db';
            case 'OUT_FOR_DELIVERY': return '#9b59b6';
            case 'DELIVERED': return '#2ecc71';
            case 'CANCELLED': return '#e74c3c';
            default: return '#95a5a6';
        }
    };

    if (loading) {
        return (
            <div className="container" style={{ marginTop: '100px', textAlign: 'center' }}>
                <div className="spinner"></div>
                <p style={{ marginTop: '20px', color: 'var(--text-muted)' }}>Loading your orders...</p>
            </div>
        );
    }

    return (
        <div className="container" style={{ marginTop: '50px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <h2 style={{ color: 'var(--primary)', fontSize: '2rem' }}>My Orders</h2>
                <button className="btn-primary" onClick={() => navigate('/')}>Continue Shopping</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {orders.length === 0 ? (
                    <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '20px' }}>You haven't placed any orders yet.</p>
                        <button className="btn-secondary" onClick={() => navigate('/')}>Browse Restaurants</button>
                    </div>
                ) : (
                    orders.map(order => (
                        <div key={order.id} className="card">
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', alignItems: 'center' }}>
                                <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Order #{order.id}</span>
                                <span style={{
                                    padding: '5px 14px',
                                    borderRadius: '20px',
                                    fontSize: '0.85rem',
                                    fontWeight: '600',
                                    color: 'white',
                                    background: getStatusColor(order.status)
                                }}>
                                    {order.status}
                                </span>
                            </div>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '5px' }}>
                                Total: <strong style={{ color: 'var(--primary)' }}>₹{order.totalAmount?.toFixed(2)}</strong>
                            </p>
                            {order.createdAt && (
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                    Placed on: {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                                </p>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Dashboard;
