import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { 
  Shield, 
  Camera, 
  Monitor, 
  Bell,
  Lock,
  User,
  Globe,
  Volume2
} from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'

const SettingsPage = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('proctoring')
  
  const [proctoringSettings, setProctoringSettings] = useState({
    webcamRequired: true,
    screenRecording: true,
    tabSwitchDetection: true,
    lockdownBrowser: true,
    aiSensitivity: 'medium',
    incidentThreshold: 3
  })

  const [accessibilitySettings, setAccessibilitySettings] = useState({
    textToSpeech: false,
    fontSize: 'medium',
    highContrast: false,
    screenReader: false,
    extendedTime: false,
    keyboardNavigation: true
  })

  const [notificationSettings, setNotificationSettings] = useState({
    emailAlerts: true,
    incidentNotifications: true,
    examReminders: true,
    systemUpdates: false
  })

  const tabs = [
    { id: 'proctoring', label: 'Proctoring', icon: Shield },
    { id: 'accessibility', label: 'Accessibility', icon: Globe },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'profile', label: 'Profile', icon: User }
  ]

  const ProctoringTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-text-primary mb-4">
          Default Proctoring Settings
        </h3>
        <p className="text-text-secondary mb-6">
          These settings will be applied by default to new exams. You can override them for individual exams.
        </p>
      </div>

      <Card className="p-6">
        <h4 className="font-medium text-text-primary mb-4 flex items-center">
          <Camera className="h-5 w-5 mr-2" />
          Camera & Recording
        </h4>
        <div className="space-y-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={proctoringSettings.webcamRequired}
              onChange={(e) => setProctoringSettings(prev => ({ ...prev, webcamRequired: e.target.checked }))}
              className="text-primary"
            />
            <span className="ml-3">Require webcam access</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={proctoringSettings.screenRecording}
              onChange={(e) => setProctoringSettings(prev => ({ ...prev, screenRecording: e.target.checked }))}
              className="text-primary"
            />
            <span className="ml-3">Enable screen recording</span>
          </label>
        </div>
      </Card>

      <Card className="p-6">
        <h4 className="font-medium text-text-primary mb-4 flex items-center">
          <Monitor className="h-5 w-5 mr-2" />
          Behavior Monitoring
        </h4>
        <div className="space-y-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={proctoringSettings.tabSwitchDetection}
              onChange={(e) => setProctoringSettings(prev => ({ ...prev, tabSwitchDetection: e.target.checked }))}
              className="text-primary"
            />
            <span className="ml-3">Detect tab switching</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={proctoringSettings.lockdownBrowser}
              onChange={(e) => setProctoringSettings(prev => ({ ...prev, lockdownBrowser: e.target.checked }))}
              className="text-primary"
            />
            <span className="ml-3">Require lockdown browser</span>
          </label>
        </div>
      </Card>

      <Card className="p-6">
        <h4 className="font-medium text-text-primary mb-4">AI Detection Settings</h4>
        <div className="grid md:grid-cols-2 gap-6">
          <Select
            label="AI Sensitivity Level"
            value={proctoringSettings.aiSensitivity}
            onChange={(e) => setProctoringSettings(prev => ({ ...prev, aiSensitivity: e.target.value }))}
            options={[
              { value: 'low', label: 'Low - Fewer false positives' },
              { value: 'medium', label: 'Medium - Balanced detection' },
              { value: 'high', label: 'High - Maximum security' }
            ]}
          />
          <Input
            label="Incident Threshold"
            type="number"
            value={proctoringSettings.incidentThreshold}
            onChange={(e) => setProctoringSettings(prev => ({ ...prev, incidentThreshold: parseInt(e.target.value) }))}
            helperText="Number of incidents before flagging as high risk"
            min="1"
            max="10"
          />
        </div>
      </Card>
    </div>
  )

  const AccessibilityTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-text-primary mb-4">
          Accessibility Features
        </h3>
        <p className="text-text-secondary mb-6">
          Configure accessibility options to ensure equitable access for all students.
        </p>
      </div>

      <Card className="p-6">
        <h4 className="font-medium text-text-primary mb-4 flex items-center">
          <Volume2 className="h-5 w-5 mr-2" />
          Audio Assistance
        </h4>
        <div className="space-y-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={accessibilitySettings.textToSpeech}
              onChange={(e) => setAccessibilitySettings(prev => ({ ...prev, textToSpeech: e.target.checked }))}
              className="text-primary"
            />
            <span className="ml-3">Enable text-to-speech for questions</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={accessibilitySettings.screenReader}
              onChange={(e) => setAccessibilitySettings(prev => ({ ...prev, screenReader: e.target.checked }))}
              className="text-primary"
            />
            <span className="ml-3">Screen reader compatibility</span>
          </label>
        </div>
      </Card>

      <Card className="p-6">
        <h4 className="font-medium text-text-primary mb-4">Visual Assistance</h4>
        <div className="space-y-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={accessibilitySettings.highContrast}
              onChange={(e) => setAccessibilitySettings(prev => ({ ...prev, highContrast: e.target.checked }))}
              className="text-primary"
            />
            <span className="ml-3">High contrast mode</span>
          </label>
          <Select
            label="Font Size"
            value={accessibilitySettings.fontSize}
            onChange={(e) => setAccessibilitySettings(prev => ({ ...prev, fontSize: e.target.value }))}
            options={[
              { value: 'small', label: 'Small' },
              { value: 'medium', label: 'Medium' },
              { value: 'large', label: 'Large' },
              { value: 'extra-large', label: 'Extra Large' }
            ]}
          />
        </div>
      </Card>

      <Card className="p-6">
        <h4 className="font-medium text-text-primary mb-4">Navigation & Timing</h4>
        <div className="space-y-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={accessibilitySettings.keyboardNavigation}
              onChange={(e) => setAccessibilitySettings(prev => ({ ...prev, keyboardNavigation: e.target.checked }))}
              className="text-primary"
            />
            <span className="ml-3">Full keyboard navigation</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={accessibilitySettings.extendedTime}
              onChange={(e) => setAccessibilitySettings(prev => ({ ...prev, extendedTime: e.target.checked }))}
              className="text-primary"
            />
            <span className="ml-3">Allow extended time accommodations</span>
          </label>
        </div>
      </Card>
    </div>
  )

  const NotificationsTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-text-primary mb-4">
          Notification Preferences
        </h3>
        <p className="text-text-secondary mb-6">
          Choose what notifications you'd like to receive.
        </p>
      </div>

      <Card className="p-6">
        <h4 className="font-medium text-text-primary mb-4">Email Notifications</h4>
        <div className="space-y-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={notificationSettings.emailAlerts}
              onChange={(e) => setNotificationSettings(prev => ({ ...prev, emailAlerts: e.target.checked }))}
              className="text-primary"
            />
            <span className="ml-3">General email alerts</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={notificationSettings.incidentNotifications}
              onChange={(e) => setNotificationSettings(prev => ({ ...prev, incidentNotifications: e.target.checked }))}
              className="text-primary"
            />
            <span className="ml-3">Proctoring incident notifications</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={notificationSettings.examReminders}
              onChange={(e) => setNotificationSettings(prev => ({ ...prev, examReminders: e.target.checked }))}
              className="text-primary"
            />
            <span className="ml-3">Exam schedule reminders</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={notificationSettings.systemUpdates}
              onChange={(e) => setNotificationSettings(prev => ({ ...prev, systemUpdates: e.target.checked }))}
              className="text-primary"
            />
            <span className="ml-3">System updates and maintenance</span>
          </label>
        </div>
      </Card>
    </div>
  )

  const ProfileTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-text-primary mb-4">
          Profile Information
        </h3>
        <p className="text-text-secondary mb-6">
          Update your personal information and account preferences.
        </p>
      </div>

      <Card className="p-6">
        <div className="grid md:grid-cols-2 gap-6">
          <Input
            label="Full Name"
            value={user?.name || ''}
            placeholder="Enter your full name"
          />
          <Input
            label="Email Address"
            type="email"
            value={user?.email || ''}
            placeholder="Enter your email"
          />
          <Select
            label="Role"
            value={user?.role || 'educator'}
            options={[
              { value: 'educator', label: 'Educator' },
              { value: 'student', label: 'Student' },
              { value: 'admin', label: 'Administrator' }
            ]}
          />
          <Input
            label="Organization"
            value="University of Technology"
            placeholder="Enter your organization"
          />
        </div>
      </Card>

      <Card className="p-6">
        <h4 className="font-medium text-text-primary mb-4">Security</h4>
        <div className="space-y-4">
          <Button variant="outline">
            <Lock className="h-4 w-4 mr-2" />
            Change Password
          </Button>
          <Button variant="outline">
            Enable Two-Factor Authentication
          </Button>
        </div>
      </Card>
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'proctoring':
        return <ProctoringTab />
      case 'accessibility':
        return <AccessibilityTab />
      case 'notifications':
        return <NotificationsTab />
      case 'profile':
        return <ProfileTab />
      default:
        return <ProctoringTab />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-1">
          Configure your ProctorSuite experience and exam defaults
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <Card className="p-4">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:bg-surface hover:text-text-primary'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {renderTabContent()}
          
          {/* Save Button */}
          <div className="flex justify-end pt-6">
            <Button>
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsPage