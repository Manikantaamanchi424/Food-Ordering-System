/**
 * main.jsx
 * This is the entry point for the React application.
 * It renders the root <App /> component into the DOM.
 * React.StrictMode is used to highlight potential problems in an application.
 */
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
