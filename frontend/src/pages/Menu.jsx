/**
 * Menu.jsx
 * Displays the menu items for a specific restaurant fetched from the backend.
 *
 * Logic Explained:
 * 1. Retrieves the restaurant ID from the URL params via useParams().
 * 2. Fetches the restaurant's menus from GET /api/restaurants/:id/menus.
 * 3. Each item displays its image, name, description, and price in ₹.
 * 4. "Add to Cart" sends POST /api/cart/add with the menuId and quantity.
 * 5. If the user is not logged in, redirects to /login first.
 */
import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Menu = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [menus, setMenus] = useState([]);
    const [loading, setLoading] = useState(true);
    const [restaurantName, setRestaurantName] = useState('');
    const [statusMessage, setStatusMessage] = useState({ text: '', type: '' });

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch restaurant details
                const restRes = await API.get(`/restaurants/${id}`);
                setRestaurantName(restRes.data.name);

                // Fetch menus
                const menuRes = await API.get(`/restaurants/${id}/menus`);
                setMenus(menuRes.data);
            } catch (err) {
                console.error("Failed to load menus:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const addToCart = async (menuId) => {
        setStatusMessage({ text: 'Adding...', type: 'info' });
        if (!user) {
            alert("Please login first!");
            navigate('/login');
            return;
        }
        try {
            await API.post('/cart/add', { menuId, quantity: 1 });
            setStatusMessage({ text: '✅ Added to cart!', type: 'success' });
            setTimeout(() => setStatusMessage({ text: '', type: '' }), 3000);
        } catch (err) {
            console.error("Cart addition failed:", err);
            setStatusMessage({ text: '❌ Failed to add to cart.', type: 'error' });
            setTimeout(() => setStatusMessage({ text: '', type: '' }), 3000);
        }
    };

    if (loading) {
        return (
            <div className="container" style={{ marginTop: '100px', textAlign: 'center' }}>
                <div className="spinner"></div>
                <p style={{ marginTop: '20px', color: 'var(--text-muted)' }}>Loading menu...</p>
            </div>
        );
    }

    return (
        <div className="container" style={{ marginTop: '50px' }}>
            <button onClick={() => navigate('/')} style={{ background: 'none', color: 'var(--text-muted)', marginBottom: '20px', fontSize: '1rem' }}>
                ← Back to Restaurants
            </button>
            <h2 style={{ color: 'var(--primary)', marginBottom: '30px', fontSize: '2rem' }}>
                {restaurantName || 'Restaurant'} — Menu
            </h2>

            {statusMessage.text && (
                <div style={{
                    padding: '10px 20px',
                    borderRadius: '8px',
                    marginBottom: '20px',
                    textAlign: 'center',
                    backgroundColor: statusMessage.type === 'success' ? '#d4edda' : statusMessage.type === 'error' ? '#f8d7da' : '#e2e3e5',
                    color: statusMessage.type === 'success' ? '#155724' : statusMessage.type === 'error' ? '#721c24' : '#383d41',
                    border: `1px solid ${statusMessage.type === 'success' ? '#c3e6cb' : statusMessage.type === 'error' ? '#f5c6cb' : '#d6d8db'}`
                }}>
                    {statusMessage.text}
                </div>
            )}

            {menus.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>No menu items available for this restaurant yet.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {menus.map(menu => (
                        <div key={menu.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '0', overflow: 'hidden' }}>
                            {/* Food Image */}
                            <div style={{ width: '180px', height: '150px', flexShrink: 0, overflow: 'hidden' }}>
                                <img
                                    src={menu.imageUrl || '/images/curry.png'}
                                    alt={menu.name}
                                    onError={(e) => { e.target.src = '/images/curry.png'; }}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                            {/* Food Details */}
                            <div style={{ flex: 1, padding: '20px' }}>
                                <h4 style={{ fontSize: '1.3rem', marginBottom: '5px' }}>{menu.name}</h4>
                                <p style={{ color: 'var(--text-muted)', marginBottom: '10px' }}>{menu.description}</p>
                                <span style={{ fontWeight: '700', color: 'var(--primary)', fontSize: '1.3rem' }}>₹{menu.price}</span>
                            </div>
                            {/* Action */}
                            <div style={{ paddingRight: '20px' }}>
                                <button className="btn-primary" onClick={() => addToCart(menu.id)}>Add to Cart</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Menu;
