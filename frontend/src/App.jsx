/**
 * App.jsx
 * The main application component that sets up global navigation, routing, and auth context.
 *
 * Logic Explained:
 * 1. Router: Wraps everything to enable URL-to-component routing.
 * 2. AuthProvider: Wraps the app so any component can access authentication state.
 * 3. Navbar: Persistent navigation bar rendered on every page.
 * 4. Routes: Maps URL paths to specific page components.
 */
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <AuthProvider>
          <Navbar />
          <div className="app" style={{ paddingBottom: '60px' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/restaurant/:id" element={<Menu />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
