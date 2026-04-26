import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ShoppingCart, LogOut, User as UserIcon, Settings, Home } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav style={{ background: 'var(--surface)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--glass-border)', position: 'sticky', top: 0, zIndex: 1000, padding: '15px 0', boxShadow: 'var(--shadow)' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '1.8rem' }}>🥘</span> Foodie
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <Link to="/" style={{ fontWeight: '500', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <Home size={18} /> Home
                    </Link>

                    {user ? (
                        <>
                            <Link to="/cart" style={{ fontWeight: '500', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                <ShoppingCart size={18} /> Cart
                            </Link>
                            <Link to="/dashboard" style={{ fontWeight: '500', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                <UserIcon size={18} /> Profile
                            </Link>
                            
                            {user.role === 'ROLE_ADMIN' && (
                                <Link to="/admin" style={{ fontWeight: '500', display: 'flex', alignItems: 'center', gap: '5px', color: '#e67e22' }}>
                                    <Settings size={18} /> Admin
                                </Link>
                            )}

                            <button onClick={handleLogout} style={{ background: 'transparent', color: 'var(--text-muted)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                <LogOut size={18} /> Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" style={{ fontWeight: 'bold', color: 'var(--text-main)' }}>Sign In</Link>
                            <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }} onClick={() => navigate('/register')}>Sign Up</button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
