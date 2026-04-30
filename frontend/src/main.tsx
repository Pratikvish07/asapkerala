import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { AuthProvider } from './contexts/AuthContext.tsx'
import { MentorProvider } from './contexts/MentorContext.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <MentorProvider>
        <App />
      </MentorProvider>
    </AuthProvider>
  </React.StrictMode>,
)
