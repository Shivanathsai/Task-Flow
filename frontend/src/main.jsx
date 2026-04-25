import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#13131a',
            color: '#e8e8f0',
            border: '1px solid #2a2a3d',
            borderRadius: '10px',
            fontFamily: 'DM Sans, sans-serif',
          }
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
)
