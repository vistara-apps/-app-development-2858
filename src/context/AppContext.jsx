import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  leads: [],
  crmIntegrations: [],
  isLoading: false,
  subscriptionTier: 'free'
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_LEADS':
      return { ...state, leads: action.payload }
    case 'ADD_LEAD':
      return { ...state, leads: [...state.leads, action.payload] }
    case 'UPDATE_LEAD':
      return {
        ...state,
        leads: state.leads.map(lead => 
          lead.leadId === action.payload.leadId ? action.payload : lead
        )
      }
    case 'SET_CRM_INTEGRATIONS':
      return { ...state, crmIntegrations: action.payload }
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_SUBSCRIPTION_TIER':
      return { ...state, subscriptionTier: action.payload }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  const value = { state, dispatch }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}