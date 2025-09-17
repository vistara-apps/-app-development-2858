import React, { useState, useEffect } from 'react'
import { 
  MessageSquare, 
  Sparkles, 
  Copy, 
  Send, 
  RefreshCw,
  ArrowLeft,
  User,
  Building,
  Mail,
  Phone,
  Target
} from 'lucide-react'

export default function OutreachComposer({ lead, onBack }) {
  const [message, setMessage] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [messageType, setMessageType] = useState('connection')
  const [messageVariants, setMessageVariants] = useState([])

  const generateMessage = async () => {
    setIsGenerating(true)
    
    // Mock AI message generation
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const variants = {
      connection: [
        `Hi ${lead.name},\n\nI noticed your impressive work as ${lead.jobTitle} at ${lead.company}. Your background in scaling sales operations really caught my attention.\n\nI'd love to connect and share some insights that might be valuable for ${lead.company}'s growth initiatives.\n\nBest regards,\n[Your Name]`,
        
        `Hello ${lead.name},\n\nYour role as ${lead.jobTitle} at ${lead.company} aligns perfectly with the challenges I help solve. I've worked with similar companies to increase their lead generation efficiency by 40%.\n\nWould you be open to a brief conversation about your current prospecting strategies?\n\nLooking forward to connecting,\n[Your Name]`,
        
        `Hi ${lead.name},\n\nI've been following ${lead.company}'s growth story and I'm impressed by your team's achievements in the market.\n\nAs someone who specializes in helping sales leaders like yourself optimize their processes, I'd love to share some strategies that might be relevant.\n\nHope to connect soon!\n[Your Name]`
      ],
      email: [
        `Subject: Quick question about ${lead.company}'s sales process\n\nHi ${lead.name},\n\nI hope this email finds you well. I came across your profile and was impressed by your experience as ${lead.jobTitle} at ${lead.company}.\n\nI've been helping companies in your industry streamline their lead generation process, often seeing 30-50% improvements in qualified lead volume.\n\nWould you be interested in a 15-minute call to discuss how this might apply to ${lead.company}?\n\nBest regards,\n[Your Name]\n[Your Title]\n[Your Company]`,
        
        `Subject: Helping ${lead.company} scale sales operations\n\nHello ${lead.name},\n\nI noticed ${lead.company} has been growing rapidly, and I imagine scaling your sales operations is a key priority.\n\nI work with sales leaders like yourself to implement AI-driven prospecting systems that reduce manual work while increasing lead quality.\n\nWould you be open to a brief conversation about your current challenges and goals?\n\nLooking forward to hearing from you,\n[Your Name]`
      ],
      inmail: [
        `Hi ${lead.name},\n\nYour background in ${lead.jobTitle} at ${lead.company} caught my attention. I've helped similar companies in your space increase their pipeline efficiency by implementing smarter prospecting workflows.\n\nI'd love to share a quick case study that might be relevant to ${lead.company}'s growth goals.\n\nWould you be open to a brief chat?\n\nBest,\n[Your Name]`
      ]
    }
    
    setMessageVariants(variants[messageType])
    setMessage(variants[messageType][0])
    setIsGenerating(false)
  }

  useEffect(() => {
    generateMessage()
  }, [messageType, lead])

  const copyToClipboard = () => {
    navigator.clipboard.writeText(message)
    // In a real app, you'd show a toast notification
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-2 glass-card rounded-md hover:bg-white/10 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-2xl font-bold">Personalized Outreach</h2>
          <p className="text-text-secondary">AI-generated messages for {lead.name}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lead Profile */}
        <div className="glass-card p-6 rounded-lg">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <User size={20} className="text-accent" />
            Lead Profile
          </h3>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-primary">{lead.name}</h4>
              <p className="text-text-secondary text-sm">{lead.jobTitle}</p>
            </div>
            
            <div className="flex items-center gap-2">
              <Building size={16} className="text-text-secondary" />
              <span className="text-sm">{lead.company}</span>
            </div>
            
            {lead.enrichmentData && (
              <>
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-text-secondary" />
                  <span className="text-sm">{lead.enrichmentData.email}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-text-secondary" />
                  <span className="text-sm">{lead.enrichmentData.phone}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Building size={16} className="text-text-secondary" />
                  <span className="text-sm">{lead.enrichmentData.companySize} employees</span>
                </div>
              </>
            )}
            
            <div className="pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <Target size={16} className="text-accent" />
                <span className="text-sm font-medium">Lead Score</span>
              </div>
              <div className="text-2xl font-bold text-accent">{lead.leadScore}/100</div>
              <p className="text-xs text-text-secondary">High conversion potential</p>
            </div>
          </div>
        </div>

        {/* Message Composer */}
        <div className="lg:col-span-2 space-y-6">
          {/* Message Type Selector */}
          <div className="glass-card p-6 rounded-lg">
            <h3 className="font-semibold text-lg mb-4">Message Type</h3>
            
            <div className="grid grid-cols-3 gap-4">
              {[
                { id: 'connection', label: 'LinkedIn Connection', icon: MessageSquare },
                { id: 'email', label: 'Email Outreach', icon: Mail },
                { id: 'inmail', label: 'LinkedIn InMail', icon: Send }
              ].map((type) => {
                const Icon = type.icon
                return (
                  <button
                    key={type.id}
                    onClick={() => setMessageType(type.id)}
                    className={`p-4 rounded-md border transition-all ${
                      messageType === type.id
                        ? 'bg-primary/20 border-primary/50 text-primary'
                        : 'glass-card border-white/20 hover:bg-white/10'
                    }`}
                  >
                    <Icon size={20} className="mx-auto mb-2" />
                    <p className="text-sm font-medium">{type.label}</p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Message Editor */}
          <div className="glass-card p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Sparkles size={20} className="text-accent" />
                AI-Generated Message
              </h3>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={generateMessage}
                  disabled={isGenerating}
                  className="flex items-center gap-2 px-3 py-2 glass-card rounded-md hover:bg-white/10 transition-colors disabled:opacity-50"
                >
                  <RefreshCw size={16} className={isGenerating ? 'animate-spin' : ''} />
                  <span className="text-sm">Regenerate</span>
                </button>
              </div>
            </div>
            
            {isGenerating ? (
              <div className="flex items-center justify-center py-8">
                <div className="text-center">
                  <Sparkles size={32} className="mx-auto text-accent mb-4 animate-pulse" />
                  <p className="text-text-secondary">AI is crafting a personalized message...</p>
                </div>
              </div>
            ) : (
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={12}
                className="w-full p-4 glass-card rounded-md border border-white/20 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                placeholder="Your personalized message will appear here..."
              />
            )}
            
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-4">
                <span className="text-sm text-text-secondary">
                  {message.length} characters
                </span>
                <span className="text-sm text-text-secondary">
                  Personalization score: 
                  <span className="text-accent font-semibold ml-1">92%</span>
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 px-4 py-2 glass-card rounded-md hover:bg-white/10 transition-colors"
                >
                  <Copy size={16} />
                  <span className="text-sm">Copy</span>
                </button>
                
                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent to-primary text-white rounded-md hover:shadow-lg hover:shadow-primary/25 transition-all">
                  <Send size={16} />
                  <span className="text-sm">Send Message</span>
                </button>
              </div>
            </div>
          </div>

          {/* Message Variants */}
          {messageVariants.length > 1 && (
            <div className="glass-card p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-4">Alternative Versions</h3>
              
              <div className="space-y-4">
                {messageVariants.slice(1).map((variant, index) => (
                  <div key={index} className="p-4 glass-card rounded-md">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm text-text-secondary mb-2">Version {index + 2}</p>
                        <p className="text-sm leading-relaxed">{variant.substring(0, 150)}...</p>
                      </div>
                      <button
                        onClick={() => setMessage(variant)}
                        className="ml-4 px-3 py-1 text-xs bg-primary/20 text-primary rounded hover:bg-primary/30 transition-colors"
                      >
                        Use This
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}