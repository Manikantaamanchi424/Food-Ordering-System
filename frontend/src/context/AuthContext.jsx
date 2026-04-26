/**
 * AuthContext.jsx
 * This Context provider handles global state and logic for User Authentication.
 * 
 * Logic Explained:
 * 1. user State: Keeps track of whether a user object is present. If null, no user is logged in.
 * 2. useEffect: Runs once when the app mounts, checking localStorage for an existing session (token). If present, automatically logs the user in.
 * 3. login(): Takes email and password, sends POST to backend, extracts and stores JWT and User data in localStorage and React State.
 * 4. logout(): Clears all cached user data and updates state to null.
 * 5. Provider Component: Exposes these pieces of logic to its child components via the 'value' prop.
 */
import React, { createContext, useState, useEffect } from 'react';
import API from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    // Stores the authenticated user
    const [user, setUser] = useState(null);

    // Check for active session upon reload
    useEffect(() => {
        const token = localStorage.getItem('token');
        const username = localStorage.getItem('username');
        const role = localStorage.getItem('role');
        if (token && username) {
            setUser({ username, token, role });
        }
    }, []);

    // Login logic
    const login = async (email, password) => {
        try {
            const res = await API.post('/auth/login', { email, password });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('username', res.data.username);
            localStorage.setItem('role', res.data.role); // Added role
            setUser({ username: res.data.username, token: res.data.token, role: res.data.role });
        } catch (error) {
            console.error("Login failed:", error);
            throw error;
        }
    };

    // Register logic
    const registerUser = async (username, email, password) => {
        try {
            await API.post('/auth/register', { username, email, password, role: 'ROLE_USER' });
        } catch (error) {
            console.error("Register failed:", error);
            throw error;
        }
    };

    // Logout logic
    const logout = () => {
        localStorage.clear();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, registerUser }}>
            {children}
        </AuthContext.Provider>
    );
};
