/**
 * Home.jsx
 * The main landing page — fetches and displays all restaurants from the backend.
 *
 * Logic Explained:
 * 1. On mount, fetches GET /api/restaurants (public endpoint, no auth needed).
 * 2. Renders each restaurant as a premium card with image, name, rating.
 * 3. Clicking a card navigates to /restaurant/:id to view its menu.
 * 4. If no restaurants exist yet, shows a friendly empty-state message.
 */
import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';

const Home = () => {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchRestaurants = async () => {
            try {
                const res = await API.get('/restaurants');
                setRestaurants(res.data);
            } catch (err) {
                console.error("Failed to load restaurants:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchRestaurants();
    }, []);

    if (loading) {
        return (
            <div className="container" style={{ marginTop: '100px', textAlign: 'center' }}>
                <div className="spinner"></div>
                <p style={{ marginTop: '20px', color: 'var(--text-muted)' }}>Loading restaurants...</p>
            </div>
        );
    }

    return (
        <div className="container" style={{ marginTop: '50px' }}>
            {/* Hero Section */}
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <h1 style={{ fontSize: '3.5rem', color: 'var(--primary)', fontWeight: '800', lineHeight: '1.2' }}>
                    Crave It? Get It.
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '15px auto 0' }}>
                    Savor the finest meals from the best local restaurants, delivered to your door.
                </p>
                {!user && (
                    <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'center', gap: '15px' }}>
                        <button className="btn-primary" onClick={() => navigate('/login')}>Sign In</button>
                        <button className="btn-secondary" onClick={() => navigate('/register')}>Create Account</button>
                    </div>
                )}
            </div>

            {/* Restaurant Grid */}
            <h3 style={{ marginBottom: '30px', fontSize: '1.8rem', borderBottom: '2px solid var(--border)', paddingBottom: '10px' }}>
                Featured Restaurants
            </h3>

            {restaurants.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>
                        No restaurants available yet. {user?.role === 'ROLE_ADMIN' ? 'Go to the Admin Panel to add some!' : 'Check back soon!'}
                    </p>
                </div>
            ) : (
                <div className="grid-container">
                    {restaurants.map(rest => (
                        <div key={rest.id} className="premium-card" onClick={() => navigate(`/restaurant/${rest.id}`)}>
                            <div className="card-image-wrapper">
                                <img
                                    src={rest.imageUrl || '/images/curry.png'}
                                    alt={rest.name}
                                    onError={(e) => { e.target.src = '/images/curry.png'; }}
                                />
                            </div>
                            <div className="card-content">
                                <h4>{rest.name}</h4>
                                <p>{rest.description}</p>
                                <div className="card-footer">
                                    <span className="rating">⭐ {rest.rating || 'N/A'}</span>
                                    <button className="btn-small">Order Now</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;
