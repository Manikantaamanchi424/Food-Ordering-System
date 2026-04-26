/**
 * Register.jsx
 * This page acts as the registration portal.
 * 
 * Logic Explained:
 * Gathers username, email, password, and sends it to the AuthContext to hook into the backend.
 */
import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const { registerUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await registerUser(username, email, password);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data || "Registration failed.");
        }
    };

    return (
        <div className="container" style={{ marginTop: '100px', maxWidth: '400px' }}>
            <div className="card glass-effect">
                <h2 style={{ color: 'var(--primary)', marginBottom: '5px' }}>Create Account</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Join the premium food experience.</p>
                {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}
                
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <div>
                        <label>Username</label>
                        <input 
                            type="text" 
                            required
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)}
                            className="input-premium"
                        />
                    </div>
                    <div>
                        <label>Email Address</label>
                        <input 
                            type="email" 
                            required
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)}
                            className="input-premium"
                        />
                    </div>
                    <div>
                        <label>Password</label>
                        <input 
                            type="password" 
                            required
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)}
                            className="input-premium"
                        />
                    </div>
                    <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>Sign Up</button>
                    <div style={{ textAlign: 'center', marginTop: '10px' }}>
                        <span style={{color: 'var(--text-muted)'}}>Already have an account? </span>
                        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/login'); }} style={{ color: 'var(--primary)', fontWeight: '600' }}>Login here</a>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
