import React, { useState } from 'react'
import { 
  Search, 
  Users, 
  Database, 
  MessageSquare, 
  Settings, 
  Crown,
  Bell,
  LogOut
} from 'lucide-react'

export default function AppShell({ children }) {
  const [activeTab, setActiveTab] = useState('dashboard')

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Search },
    { id: 'leads', label: 'Leads', icon: Users },
    { id: 'crm', label: 'CRM', icon: Database },
    { id: 'outreach', label: 'Outreach', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 glass-card border-r border-white/10 flex flex-col">
        <div className="p-6 border-b border-white/10">
          <h1 className="text-xl font-bold gradient-text">LeadGenie AI</h1>
          <p className="text-sm text-text-secondary mt-1">AI-Powered Prospecting</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-250 ${
                  activeTab === item.id
                    ? 'bg-primary/20 text-primary border border-primary/30'
                    : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 p-3 glass-card rounded-md">
            <Crown size={16} className="text-accent" />
            <div className="flex-1">
              <p className="text-sm font-medium">Free Plan</p>
              <p className="text-xs text-text-secondary">5/50 leads used</p>
            </div>
          </div>
          
          <button className="w-full mt-3 flex items-center gap-2 px-4 py-2 text-text-secondary hover:text-text-primary transition-colors">
            <LogOut size={16} />
            <span className="text-sm">Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="glass-card border-b border-white/10 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold capitalize">{activeTab}</h2>
              <p className="text-sm text-text-secondary">
                {activeTab === 'dashboard' && 'Monitor your lead generation performance'}
                {activeTab === 'leads' && 'Manage and qualify your prospects'}
                {activeTab === 'crm' && 'Sync data with your CRM systems'}
                {activeTab === 'outreach' && 'Generate personalized messages'}
                {activeTab === 'settings' && 'Configure your preferences'}
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="p-2 glass-card rounded-md hover:bg-white/10 transition-colors">
                <Bell size={20} className="text-text-secondary" />
              </button>
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-full"></div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}