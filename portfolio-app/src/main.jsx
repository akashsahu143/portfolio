import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Enable dark mode
if (document.documentElement.classList.contains('dark') === false) {
  document.documentElement.classList.add('dark');
}
