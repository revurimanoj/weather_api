import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Weather from './weather'
import './index.css'
import './App.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Weather />
  </StrictMode>,
)