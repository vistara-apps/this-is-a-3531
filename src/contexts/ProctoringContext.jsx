import React, { createContext, useContext, useState, useEffect } from 'react'

const ProctoringContext = createContext()

export const useProctoring = () => {
  const context = useContext(ProctoringContext)
  if (!context) {
    throw new Error('useProctoring must be used within a ProctoringProvider')
  }
  return context
}

export const ProctoringProvider = ({ children }) => {
  const [isActive, setIsActive] = useState(false)
  const [webcamStream, setWebcamStream] = useState(null)
  const [screenStream, setScreenStream] = useState(null)
  const [incidents, setIncidents] = useState([])
  const [aiStatus, setAiStatus] = useState('clear') // clear, analyzing, suspicious

  const startProctoring = async () => {
    try {
      // Request webcam access
      const webcam = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      setWebcamStream(webcam)

      // Request screen recording (simulated)
      setIsActive(true)
      
      // Simulate AI monitoring
      simulateAIMonitoring()
      
      return { success: true }
    } catch (error) {
      console.error('Failed to start proctoring:', error)
      return { success: false, error: error.message }
    }
  }

  const stopProctoring = () => {
    if (webcamStream) {
      webcamStream.getTracks().forEach(track => track.stop())
      setWebcamStream(null)
    }
    if (screenStream) {
      screenStream.getTracks().forEach(track => track.stop())
      setScreenStream(null)
    }
    setIsActive(false)
    setAiStatus('clear')
  }

  const simulateAIMonitoring = () => {
    const interval = setInterval(() => {
      if (!isActive) {
        clearInterval(interval)
        return
      }

      // Simulate random AI detections
      const random = Math.random()
      
      if (random < 0.05) { // 5% chance of incident
        const incidentTypes = ['tab_switch', 'unauthorized_app', 'eye_offscreen', 'multiple_faces']
        const type = incidentTypes[Math.floor(Math.random() * incidentTypes.length)]
        
        const incident = {
          incidentId: Date.now().toString(),
          timestamp: new Date().toISOString(),
          type,
          severity: random < 0.02 ? 'high' : 'medium',
          details: getIncidentDetails(type)
        }
        
        setIncidents(prev => [...prev, incident])
        setAiStatus('suspicious')
        
        setTimeout(() => {
          setAiStatus('analyzing')
          setTimeout(() => setAiStatus('clear'), 2000)
        }, 3000)
      } else if (random < 0.1) { // 10% chance of analyzing state
        setAiStatus('analyzing')
        setTimeout(() => setAiStatus('clear'), 1500)
      }
    }, 5000)
  }

  const getIncidentDetails = (type) => {
    const details = {
      tab_switch: 'Student switched to another browser tab',
      unauthorized_app: 'Unauthorized application detected in the background',
      eye_offscreen: 'Student looking away from screen for extended period',
      multiple_faces: 'Multiple faces detected in webcam feed'
    }
    return details[type] || 'Unknown incident type'
  }

  const clearIncidents = () => {
    setIncidents([])
  }

  useEffect(() => {
    return () => {
      stopProctoring()
    }
  }, [])

  const value = {
    isActive,
    webcamStream,
    screenStream,
    incidents,
    aiStatus,
    startProctoring,
    stopProctoring,
    clearIncidents
  }

  return (
    <ProctoringContext.Provider value={value}>
      {children}
    </ProctoringContext.Provider>
  )
}