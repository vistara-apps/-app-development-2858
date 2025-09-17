import React, { useState, useEffect } from 'react'
import { 
  TrendingUp, 
  Users, 
  Target, 
  MessageSquare,
  Plus,
  Search,
  Filter,
  Download
} from 'lucide-react'
import LeadCard from './LeadCard'
import CRMConnector from './CRMConnector'
import OutreachComposer from './OutreachComposer'
import { useApp } from '../context/AppContext'

// Mock data
const mockLeads = [
  {
    leadId: '1',
    name: 'Sarah Johnson',
    jobTitle: 'VP of Sales',
    company: 'TechCorp Inc.',
    leadScore: 92,
    status: 'new',
    linkedInProfileUrl: 'https://linkedin.com/in/sarah-johnson',
    enrichmentData: {
      email: 'sarah.johnson@techcorp.com',
      phone: '+1 (555) 123-4567',
      companySize: '500-1000'
    }
  },
  {
    leadId: '2',
    name: 'Michael Chen',
    jobTitle: 'Director of Marketing',
    company: 'Growth Dynamics',
    leadScore: 87,
    status: 'contacted',
    linkedInProfileUrl: 'https://linkedin.com/in/michael-chen',
    enrichmentData: {
      email: 'michael.chen@growthdynamics.com',
      phone: '+1 (555) 987-6543',
      companySize: '100-500'
    }
  },
  {
    leadId: '3',
    name: 'Emily Rodriguez',
    jobTitle: 'Head of Business Development',
    company: 'InnovateLabs',
    leadScore: 95,
    status: 'qualified',
    linkedInProfileUrl: 'https://linkedin.com/in/emily-rodriguez',
    enrichmentData: {
      email: 'emily.rodriguez@innovatelabs.com',
      phone: '+1 (555) 456-7890',
      companySize: '1000+'
    }
  }
]

export default function Dashboard() {
  const { state, dispatch } = useApp()
  const [activeView, setActiveView] = useState('overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLead, setSelectedLead] = useState(null)

  useEffect(() => {
    // Initialize with mock data
    dispatch({ type: 'SET_LEADS', payload: mockLeads })
  }, [dispatch])

  const stats = [
    {
      label: 'Total Leads',
      value: state.leads.length,
      change: '+12%',
      icon: Users,
      color: 'text-accent'
    },
    {
      label: 'Qualified Leads',
      value: state.leads.filter(l => l.leadScore >= 85).length,
      change: '+8%',
      icon: Target,
      color: 'text-primary'
    },
    {
      label: 'Conversion Rate',
      value: '23.4%',
      change: '+5%',
      icon: TrendingUp,
      color: 'text-green-400'
    },
    {
      label: 'Messages Sent',
      value: '147',
      change: '+18%',
      icon: MessageSquare,
      color: 'text-purple-400'
    }
  ]

  const filteredLeads = state.leads.filter(lead =>
    lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.jobTitle.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (activeView === 'crm') {
    return (
      <div className="p-6">
        <CRMConnector />
      </div>
    )
  }

  if (activeView === 'outreach' && selectedLead) {
    return (
      <div className="p-6">
        <OutreachComposer 
          lead={selectedLead} 
          onBack={() => {
            setActiveView('overview')
            setSelectedLead(null)
          }}
        />
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="glass-card p-6 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-secondary text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <p className="text-green-400 text-sm mt-1">{stat.change}</p>
                </div>
                <Icon size={24} className={stat.color} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-none sm:w-80">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
            <input
              type="text"
              placeholder="Search leads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 glass-card rounded-md border border-white/20 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
          <button className="p-3 glass-card rounded-md hover:bg-white/10 transition-colors">
            <Filter size={20} className="text-text-secondary" />
          </button>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 glass-card rounded-md hover:bg-white/10 transition-colors">
            <Download size={16} />
            <span className="text-sm">Export</span>
          </button>
          <button 
            onClick={() => setActiveView('crm')}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent to-primary text-white rounded-md hover:shadow-lg hover:shadow-primary/25 transition-all"
          >
            <Plus size={16} />
            <span className="text-sm">Generate Leads</span>
          </button>
        </div>
      </div>

      {/* Leads Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredLeads.map((lead) => (
          <LeadCard 
            key={lead.leadId} 
            lead={lead}
            onViewDetails={() => {
              setSelectedLead(lead)
              setActiveView('outreach')
            }}
          />
        ))}
      </div>

      {filteredLeads.length === 0 && (
        <div className="text-center py-12">
          <Users size={48} className="mx-auto text-text-secondary mb-4" />
          <h3 className="text-lg font-semibold mb-2">No leads found</h3>
          <p className="text-text-secondary mb-6">
            {searchTerm ? 'Try adjusting your search terms' : 'Start by generating your first leads'}
          </p>
          <button 
            onClick={() => setActiveView('crm')}
            className="bg-gradient-to-r from-accent to-primary text-white px-6 py-3 rounded-md hover:shadow-lg hover:shadow-primary/25 transition-all"
          >
            Generate Leads
          </button>
        </div>
      )}
    </div>
  )
}