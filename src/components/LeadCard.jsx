import React from 'react'
import { 
  Star, 
  Building, 
  Mail, 
  Phone, 
  MessageSquare,
  ExternalLink,
  TrendingUp
} from 'lucide-react'

export default function LeadCard({ lead, onViewDetails }) {
  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-400'
    if (score >= 75) return 'text-accent'
    if (score >= 60) return 'text-yellow-400'
    return 'text-red-400'
  }

  const getStatusBadge = (status) => {
    const styles = {
      new: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      contacted: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      qualified: 'bg-green-500/20 text-green-400 border-green-500/30',
      closed: 'bg-purple-500/20 text-purple-400 border-purple-500/30'
    }
    
    return styles[status] || styles.new
  }

  return (
    <div className="glass-card p-6 rounded-lg hover:bg-white/10 transition-all duration-250 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-lg mb-1">{lead.name}</h3>
          <p className="text-text-secondary text-sm">{lead.jobTitle}</p>
          <div className="flex items-center gap-2 mt-1">
            <Building size={14} className="text-text-secondary" />
            <span className="text-sm text-text-secondary">{lead.company}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-1 ${getScoreColor(lead.leadScore)}`}>
            <TrendingUp size={16} />
            <span className="font-bold">{lead.leadScore}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <span className={`px-2 py-1 rounded-full text-xs border ${getStatusBadge(lead.status)}`}>
          {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
        </span>
        {lead.leadScore >= 85 && (
          <div className="flex items-center gap-1 text-accent">
            <Star size={14} fill="currentColor" />
            <span className="text-xs">High Priority</span>
          </div>
        )}
      </div>

      {lead.enrichmentData && (
        <div className="space-y-2 mb-4">
          {lead.enrichmentData.email && (
            <div className="flex items-center gap-2 text-sm">
              <Mail size={14} className="text-text-secondary" />
              <span className="text-text-secondary truncate">{lead.enrichmentData.email}</span>
            </div>
          )}
          {lead.enrichmentData.phone && (
            <div className="flex items-center gap-2 text-sm">
              <Phone size={14} className="text-text-secondary" />
              <span className="text-text-secondary">{lead.enrichmentData.phone}</span>
            </div>
          )}
          {lead.enrichmentData.companySize && (
            <div className="flex items-center gap-2 text-sm">
              <Building size={14} className="text-text-secondary" />
              <span className="text-text-secondary">{lead.enrichmentData.companySize} employees</span>
            </div>
          )}
        </div>
      )}

      <div className="flex items-center gap-2 pt-4 border-t border-white/10">
        <button 
          onClick={onViewDetails}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-accent to-primary text-white rounded-md hover:shadow-lg hover:shadow-primary/25 transition-all text-sm"
        >
          <MessageSquare size={16} />
          <span>Generate Outreach</span>
        </button>
        
        <a
          href={lead.linkedInProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 glass-card rounded-md hover:bg-white/10 transition-colors"
        >
          <ExternalLink size={16} className="text-text-secondary" />
        </a>
      </div>
    </div>
  )
}