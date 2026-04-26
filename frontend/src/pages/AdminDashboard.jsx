/**
 * AdminDashboard.jsx
 * Represents the Admin Portal for managing restaurant menus.
 * 
 * Logic Explained:
 * Fetches all restaurants to populate a dropdown. Admins can add new Menu items (providing name, price, description)
 * or delete them off the system dynamically. Secured via ROLE_ADMIN.
 */
import React, { useEffect, useState, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [restaurants, setRestaurants] = useState([]);
    
    // Add form states
    const [selectedRest, setSelectedRest] = useState('');
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [imageUrl, setImageUrl] = useState('');

    useEffect(() => {
        if (!user || user.role !== 'ROLE_ADMIN') {
            alert("Unauthorized Access. Admin Only.");
            navigate('/');
            return;
        }
        
        const fetchRestaurants = async () => {
            try {
                const res = await API.get('/restaurants');
                setRestaurants(res.data);
                if(res.data.length > 0) setSelectedRest(res.data[0].id);
            } catch (err) {
                console.error("Failed to load restaurants.");
            }
        };
        fetchRestaurants();
    }, [user]);

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await API.post('/admin/menus', {
                restaurantId: selectedRest,
                name,
                price: parseFloat(price),
                description,
                imageUrl: imageUrl || '/images/curry.png' // Default placeholder if empty
            });
            alert("Food item added successfully!");
            setName(''); setPrice(''); setDescription(''); setImageUrl('');
        } catch(err) {
            alert("Failed to add component. Check backend.");
        }
    };

    const handleDelete = async () => {
        const id = prompt("Enter the ID of the Menu Item you wish to remove due to unavailability:");
        if (!id) return;
        try {
            await API.delete(`/admin/menus/${id}`);
            alert("Food item removed successfully!");
        } catch(err) {
            alert("Failed to remove component.");
        }
    };

    if (!user || user.role !== 'ROLE_ADMIN') return null;

    return (
        <div className="container" style={{ marginTop: '50px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <h2 style={{ color: 'var(--primary)' }}>Admin Control Panel</h2>
                <button className="btn-primary" onClick={logout} style={{ background: 'var(--text-main)' }}>Logout</button>
            </div>

            <div className="grid-container" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="premium-card" style={{ padding: '20px' }}>
                    <h3 style={{ marginBottom: '20px' }}>Add New Food Item</h3>
                    <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div>
                            <label>Restaurant:</label>
                            <select className="input-premium" value={selectedRest} onChange={e => setSelectedRest(e.target.value)}>
                                {restaurants.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                            </select>
                        </div>
                        <input className="input-premium" type="text" placeholder="Item Name" value={name} onChange={e=>setName(e.target.value)} required />
                        <input className="input-premium" type="number" placeholder="Price (₹)" value={price} onChange={e=>setPrice(e.target.value)} required />
                        <textarea className="input-premium" placeholder="Item Description" value={description} onChange={e=>setDescription(e.target.value)} required />
                        <input className="input-premium" type="text" placeholder="Image URL (optional)" value={imageUrl} onChange={e=>setImageUrl(e.target.value)} />
                        
                        <button type="submit" className="btn-primary">Add Item to Menu</button>
                    </form>
                </div>

                <div className="premium-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <h3 style={{ marginBottom: '20px' }}>Remove Unavailable Items</h3>
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '20px' }}>
                        If a food item runs out of stock or is no longer available, remove it completely from the database to reflect availability accurately.
                    </p>
                    <button onClick={handleDelete} className="btn-primary" style={{ background: '#e74c3c' }}>Delete Food Item</button>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
