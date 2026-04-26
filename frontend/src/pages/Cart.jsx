/**
 * Cart.jsx
 * Displays the current objects in the user's cart and provides checkout.
 *
 * Logic Explained:
 * 1. Fetches the user's cart from GET /api/cart.
 * 2. Calculates total dynamically from all CartItem prices.
 * 3. "Proceed to Checkout" sends POST /api/orders/place with a default address.
 * 4. On success, clears the cart view and navigates to Dashboard.
 */
import React, { useEffect, useState, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const fetchCart = async () => {
        try {
            const res = await API.get('/cart');
            setCart(res.data);
        } catch (err) {
            console.error("Cart fetch error:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchCart();
    }, [user]);

    const handleCheckout = async () => {
        try {
            await API.post('/orders/place', { addressId: 1 });
            alert("✅ Order placed successfully!");
            setCart(null);
            navigate('/dashboard');
        } catch (err) {
            console.error("Order placement failed:", err);
            alert("Order placement failed. Make sure you have an address.");
        }
    };

    if (loading) {
        return (
            <div className="container" style={{ marginTop: '100px', textAlign: 'center' }}>
                <div className="spinner"></div>
                <p style={{ marginTop: '20px', color: 'var(--text-muted)' }}>Loading cart...</p>
            </div>
        );
    }

    if (!cart || !cart.items || cart.items.length === 0) {
        return (
            <div className="container" style={{ marginTop: '80px', textAlign: 'center' }}>
                <h2 style={{ color: 'var(--text-main)', marginBottom: '15px' }}>Your Cart is Empty</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Browse some restaurants and add items to get started!</p>
                <button className="btn-primary" onClick={() => navigate('/')}>Explore Restaurants</button>
            </div>
        );
    }

    const total = cart.items.reduce((acc, item) => acc + item.price, 0);

    return (
        <div className="container" style={{ marginTop: '50px', maxWidth: '800px' }}>
            <h2 style={{ color: 'var(--text-main)', marginBottom: '25px', fontSize: '2rem' }}>Your Cart</h2>
            <div className="card">
                {cart.items.map(item => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', padding: '15px 0' }}>
                        <div>
                            <span style={{ fontWeight: '600', fontSize: '1.05rem' }}>{item.menu?.name || 'Item'}</span>
                            <span style={{ color: 'var(--text-muted)', marginLeft: '10px' }}>× {item.quantity}</span>
                        </div>
                        <span style={{ fontWeight: '700', color: 'var(--primary)', fontSize: '1.1rem' }}>₹{item.price.toFixed(2)}</span>
                    </div>
                ))}

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '25px', fontSize: '1.4rem', fontWeight: 'bold', paddingTop: '15px', borderTop: '2px solid var(--text-main)' }}>
                    <span>Total:</span>
                    <span style={{ color: 'var(--primary)' }}>₹{total.toFixed(2)}</span>
                </div>

                <button className="btn-primary" onClick={handleCheckout} style={{ width: '100%', marginTop: '25px', padding: '16px' }}>
                    Proceed to Checkout
                </button>
            </div>
        </div>
    );
};

export default Cart;
