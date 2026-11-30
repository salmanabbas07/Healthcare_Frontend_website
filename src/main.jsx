import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
// import { BrowserRouter } from 'react-router'
import { BrowserRouter } from 'react-router-dom';

// Optimization note: Full bootstrap.min.css (232 KB raw, ~88% unused) replaced by targeted subset of Reboot + used Bootstrap classes to eliminate unused render-blocking CSS while preserving identical UI.
// import 'bootstrap/dist/css/bootstrap.min.css'
import './styles/bootstrap-subset.css'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
)
