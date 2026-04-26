/**
 * api.js
 * Contains the Axios instance configuration for HTTP requests to the backend.
 * 
 * Logic Explained:
 * 1. Axios Instance: Creates a pre-configured instance with a defined Base URL so we don't have to repeat it.
 * 2. Interceptor: Before every request is sent, it checks localStorage for an authentication token.
 *    If the token exists, it attaches it to the 'Authorization' header.
 *    This ensures that endpoints requiring role-based access are called securely.
 */
import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8080/api' });

// Request Interceptor to append JWT Token
API.interceptors.request.use((req) => {
    const token = localStorage.getItem('token');
    if (token) {
        req.headers.Authorization = "Bearer " + token;
    }
    return req;
});

export default API;
