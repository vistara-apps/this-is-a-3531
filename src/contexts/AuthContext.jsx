import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

const mockUsers = [
  {
    userId: '1',
    email: 'educator@proctorsuite.com',
    role: 'educator',
    name: 'Dr. Sarah Johnson',
    organizationId: 'org-1'
  },
  {
    userId: '2',
    email: 'student@proctorsuite.com',
    role: 'student',
    name: 'Alex Thompson',
    organizationId: 'org-1'
  },
  {
    userId: '3',
    email: 'admin@proctorsuite.com',
    role: 'admin',
    name: 'Admin User',
    organizationId: 'org-1'
  }
]

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored auth
    const storedUser = localStorage.getItem('proctorsuite_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      // Mock authentication
      const foundUser = mockUsers.find(u => u.email === email)
      if (foundUser) {
        setUser(foundUser)
        localStorage.setItem('proctorsuite_user', JSON.stringify(foundUser))
        return { success: true }
      } else {
        return { success: false, error: 'Invalid credentials' }
      }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('proctorsuite_user')
  }

  const register = async (userData) => {
    try {
      // Mock registration
      const newUser = {
        userId: Date.now().toString(),
        ...userData,
        organizationId: 'org-1'
      }
      setUser(newUser)
      localStorage.setItem('proctorsuite_user', JSON.stringify(newUser))
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const value = {
    user,
    login,
    logout,
    register,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}