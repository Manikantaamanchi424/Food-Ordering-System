/**
 * Login.jsx
 * This page acts as the authentication portal for the application.
 */
import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError("Invalid credentials. Please try again.");
        }
    };

    return (
        <div className="container" style={{ marginTop: '100px', maxWidth: '400px' }}>
            <div className="card glass-effect">
                <h2 style={{ color: 'var(--primary)', marginBottom: '5px' }}>Sign In</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Welcome back to premium dining.</p>
                {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}
                
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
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
                    <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>Login</button>
                    <div style={{ textAlign: 'center', marginTop: '10px' }}>
                        <span style={{color: 'var(--text-muted)'}}>Don't have an account? </span>
                        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/register'); }} style={{ color: 'var(--primary)', fontWeight: '600' }}>Register here</a>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
