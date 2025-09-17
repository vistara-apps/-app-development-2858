import React, { useState } from 'react'
import AppShell from './components/AppShell'
import AuthForm from './components/AuthForm'
import Dashboard from './components/Dashboard'
import { AppProvider } from './context/AppContext'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg text-text-primary">
        {!isAuthenticated ? (
          <AuthForm onLogin={() => setIsAuthenticated(true)} />
        ) : (
          <AppShell>
            <Dashboard />
          </AppShell>
        )}
      </div>
    </AppProvider>
  )
}

export default App