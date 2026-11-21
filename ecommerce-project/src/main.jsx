import { render } from 'react'
import './index.css'
import { createRoot } from 'react-dom/client'
import { App } from './app.jsx'
import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
       <App />
    </BrowserRouter>
   
  </StrictMode>
)
