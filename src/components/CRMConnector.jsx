import React, { useState } from 'react'
import { 
  Database, 
  CheckCircle, 
  AlertCircle, 
  Loader, 
  Plus,
  Search,
  Target,
  Settings,
  Zap
} from 'lucide-react'

const crmOptions = [
  {
    id: 'hubspot',
    name: 'HubSpot',
    description: 'Connect with HubSpot CRM',
    logo: '🟠',
    status: 'available'
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    description: 'Sync with Salesforce',
    logo: '⚡',
    status: 'available'
  },
  {
    id: 'pipedrive',
    name: 'Pipedrive',
    description: 'Integrate with Pipedrive',
    logo: '🔵',
    status: 'coming-soon'
  }
]

export default function CRMConnector() {
  const [activeStep, setActiveStep] = useState('criteria')
  const [isConnecting, setIsConnecting] = useState(false)
  const [searchCriteria, setSearchCriteria] = useState({
    industry: '',
    jobTitle: '',
    companySize: '',
    keywords: ''
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedLeads, setGeneratedLeads] = useState([])

  const handleConnect = async (crmId) => {
    setIsConnecting(true)
    // Mock connection process
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsConnecting(false)
    // In real app, this would handle OAuth flow
  }

  const handleGenerateLeads = async () => {
    setIsGenerating(true)
    
    // Mock lead generation
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const mockGeneratedLeads = [
      {
        name: 'Alex Thompson',
        jobTitle: 'Sales Director',
        company: 'MarketPro Solutions',
        linkedIn: 'https://linkedin.com/in/alex-thompson',
        score: 88
      },
      {
        name: 'Jennifer Liu',
        jobTitle: 'VP Marketing',
        company: 'Digital Forge',
        linkedIn: 'https://linkedin.com/in/jennifer-liu',
        score: 93
      },
      {
        name: 'Robert Kim',
        jobTitle: 'Business Development Manager',
        company: 'Growth Partners',
        linkedIn: 'https://linkedin.com/in/robert-kim',
        score: 81
      }
    ]
    
    setGeneratedLeads(mockGeneratedLeads)
    setIsGenerating(false)
  }

  const handleCriteriaChange = (field, value) => {
    setSearchCriteria(prev => ({
      ...prev,
      [field]: value
    }))
  }

  if (activeStep === 'criteria') {
    return (
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <Target size={48} className="mx-auto text-accent mb-4" />
          <h2 className="text-3xl font-bold mb-2">AI-Driven Lead Generation</h2>
          <p className="text-text-secondary text-lg">
            Define your ideal customer profile and let AI find the perfect prospects on LinkedIn
          </p>
        </div>

        <div className="glass-card p-8 rounded-lg">
          <h3 className="text-xl font-semibold mb-6">Search Criteria</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Industry</label>
              <input
                type="text"
                value={searchCriteria.industry}
                onChange={(e) => handleCriteriaChange('industry', e.target.value)}
                placeholder="e.g., Technology, Healthcare, Finance"
                className="w-full px-4 py-3 glass-card rounded-md border border-white/20 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Job Title</label>
              <input
                type="text"
                value={searchCriteria.jobTitle}
                onChange={(e) => handleCriteriaChange('jobTitle', e.target.value)}
                placeholder="e.g., VP Sales, Marketing Director"
                className="w-full px-4 py-3 glass-card rounded-md border border-white/20 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Company Size</label>
              <select
                value={searchCriteria.companySize}
                onChange={(e) => handleCriteriaChange('companySize', e.target.value)}
                className="w-full px-4 py-3 glass-card rounded-md border border-white/20 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              >
                <option value="">Select company size</option>
                <option value="1-10">1-10 employees</option>
                <option value="11-50">11-50 employees</option>
                <option value="51-200">51-200 employees</option>
                <option value="201-500">201-500 employees</option>
                <option value="501-1000">501-1000 employees</option>
                <option value="1000+">1000+ employees</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Keywords</label>
              <input
                type="text"
                value={searchCriteria.keywords}
                onChange={(e) => handleCriteriaChange('keywords', e.target.value)}
                placeholder="e.g., SaaS, B2B, Enterprise"
                className="w-full px-4 py-3 glass-card rounded-md border border-white/20 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <div className="text-sm text-text-secondary">
              <p>AI will analyze LinkedIn profiles based on your criteria</p>
              <p>Expected results: 50-200 qualified leads</p>
            </div>
            
            <button
              onClick={handleGenerateLeads}
              disabled={!searchCriteria.industry || !searchCriteria.jobTitle}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent to-primary text-white rounded-md hover:shadow-lg hover:shadow-primary/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Search size={20} />
              <span>Generate Leads</span>
            </button>
          </div>
        </div>

        {isGenerating && (
          <div className="glass-card p-8 rounded-lg text-center">
            <Loader size={48} className="mx-auto text-accent mb-4 animate-spin" />
            <h3 className="text-xl font-semibold mb-2">AI is finding your perfect prospects...</h3>
            <p className="text-text-secondary">
              Scanning LinkedIn profiles and analyzing fit scores
            </p>
          </div>
        )}

        {generatedLeads.length > 0 && (
          <div className="glass-card p-8 rounded-lg">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Generated Leads ({generatedLeads.length})</h3>
              <button
                onClick={() => setActiveStep('crm')}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent to-primary text-white rounded-md hover:shadow-lg hover:shadow-primary/25 transition-all"
              >
                <Database size={16} />
                <span>Sync to CRM</span>
              </button>
            </div>
            
            <div className="space-y-4">
              {generatedLeads.map((lead, index) => (
                <div key={index} className="flex items-center justify-between p-4 glass-card rounded-md">
                  <div className="flex-1">
                    <h4 className="font-semibold">{lead.name}</h4>
                    <p className="text-text-secondary text-sm">{lead.jobTitle} at {lead.company}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-accent font-semibold">Score: {lead.score}</div>
                      <div className="text-xs text-text-secondary">High fit</div>
                    </div>
                    <a 
                      href={lead.linkedIn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 glass-card rounded-md hover:bg-white/10 transition-colors"
                    >
                      <Search size={16} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <Database size={48} className="mx-auto text-primary mb-4" />
        <h2 className="text-3xl font-bold mb-2">CRM Integration</h2>
        <p className="text-text-secondary text-lg">
          Connect your CRM to sync leads and enrich your customer data automatically
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {crmOptions.map((crm) => (
          <div key={crm.id} className="glass-card p-6 rounded-lg">
            <div className="text-center">
              <div className="text-4xl mb-4">{crm.logo}</div>
              <h3 className="font-semibold text-lg mb-2">{crm.name}</h3>
              <p className="text-text-secondary text-sm mb-4">{crm.description}</p>
              
              {crm.status === 'available' ? (
                <button
                  onClick={() => handleConnect(crm.id)}
                  disabled={isConnecting}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-accent to-primary text-white rounded-md hover:shadow-lg hover:shadow-primary/25 transition-all disabled:opacity-50"
                >
                  {isConnecting ? (
                    <Loader size={16} className="animate-spin" />
                  ) : (
                    <Plus size={16} />
                  )}
                  <span>Connect</span>
                </button>
              ) : (
                <button
                  disabled
                  className="w-full px-4 py-3 glass-card text-text-secondary rounded-md cursor-not-allowed"
                >
                  Coming Soon
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-8 rounded-lg">
        <h3 className="text-xl font-semibold mb-6">Integration Benefits</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-4">
            <Zap className="text-accent mt-1" size={20} />
            <div>
              <h4 className="font-semibold mb-2">Automatic Data Sync</h4>
              <p className="text-text-secondary text-sm">
                Leads are automatically added to your CRM with complete contact information and scoring data.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <CheckCircle className="text-green-400 mt-1" size={20} />
            <div>
              <h4 className="font-semibold mb-2">Data Enrichment</h4>
              <p className="text-text-secondary text-sm">
                Existing contacts are enriched with LinkedIn data, social profiles, and company information.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <Target className="text-primary mt-1" size={20} />
            <div>
              <h4 className="font-semibold mb-2">Lead Scoring</h4>
              <p className="text-text-secondary text-sm">
                AI-powered lead scores help prioritize your outreach efforts for maximum conversion.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <Settings className="text-purple-400 mt-1" size={20} />
            <div>
              <h4 className="font-semibold mb-2">Custom Workflows</h4>
              <p className="text-text-secondary text-sm">
                Set up automated workflows and triggers based on lead behavior and scoring.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={() => setActiveStep('criteria')}
          className="inline-flex items-center gap-2 px-6 py-3 glass-card hover:bg-white/10 transition-colors rounded-md"
        >
          <Search size={20} />
          <span>Back to Lead Generation</span>
        </button>
      </div>
    </div>
  )
}