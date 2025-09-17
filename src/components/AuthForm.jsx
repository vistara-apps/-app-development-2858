import React, { useState } from 'react'
import { Mail, Lock, ArrowRight, Sparkles } from 'lucide-react'

export default function AuthForm({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Mock authentication
    onLogin()
  }

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-soft delay-1000"></div>
      </div>

      <div className="relative max-w-md w-full">
        <div className="glass-card rounded-lg p-8 shadow-floating">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-4">
              <Sparkles className="text-accent" size={24} />
              <h1 className="text-2xl font-bold gradient-text">LeadGenie AI</h1>
            </div>
            <p className="text-text-secondary">
              {isLogin ? 'Welcome back to your prospecting dashboard' : 'Start automating your LinkedIn prospecting'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <Mail size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 glass-card rounded-md border border-white/20 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 glass-card rounded-md border border-white/20 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-accent to-primary text-white font-semibold py-3 px-4 rounded-md hover:shadow-lg hover:shadow-primary/25 transition-all duration-250 flex items-center justify-center gap-2"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
              <ArrowRight size={20} />
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:text-accent transition-colors"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="text-center">
              <p className="text-sm text-text-secondary mb-4">Start with our free plan</p>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="glass-card p-2 rounded">
                  <div className="font-semibold text-accent">Free</div>
                  <div className="text-text-secondary">50 leads/mo</div>
                </div>
                <div className="glass-card p-2 rounded">
                  <div className="font-semibold text-primary">Pro</div>
                  <div className="text-text-secondary">200 leads/mo</div>
                </div>
                <div className="glass-card p-2 rounded">
                  <div className="font-semibold text-purple-400">Premium</div>
                  <div className="text-text-secondary">Unlimited</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}