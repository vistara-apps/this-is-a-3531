import React, { useState } from 'react'
import { useExams } from '../contexts/ExamContext'
import { 
  Shield, 
  AlertTriangle, 
  Eye, 
  Calendar,
  Clock,
  User,
  FileText,
  Filter,
  Download
} from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Select from '../components/ui/Select'
import Modal from '../components/ui/Modal'

const ProctoringReviewPage = () => {
  const { exams, submissions } = useExams()
  const [selectedSubmission, setSelectedSubmission] = useState(null)
  const [filterExam, setFilterExam] = useState('all')
  const [filterSeverity, setFilterSeverity] = useState('all')

  // Mock incident data
  const mockIncidents = [
    {
      incidentId: '1',
      submissionId: '1',
      timestamp: new Date().toISOString(),
      type: 'tab_switch',
      severity: 'medium',
      details: 'Student switched to another browser tab for 3 seconds'
    },
    {
      incidentId: '2',
      submissionId: '1',
      timestamp: new Date(Date.now() - 300000).toISOString(),
      type: 'eye_offscreen',
      severity: 'low',
      details: 'Student looking away from screen for 5 seconds'
    }
  ]

  const getIncidentIcon = (type) => {
    const icons = {
      tab_switch: '🔄',
      unauthorized_app: '💻',
      eye_offscreen: '👁️',
      multiple_faces: '👥'
    }
    return icons[type] || '⚠️'
  }

  const getIncidentColor = (severity) => {
    const colors = {
      low: 'text-yellow-600 bg-yellow-100',
      medium: 'text-orange-600 bg-orange-100',
      high: 'text-red-600 bg-red-100'
    }
    return colors[severity] || 'text-gray-600 bg-gray-100'
  }

  const filteredSubmissions = submissions.filter(submission => {
    if (filterExam !== 'all' && submission.examId !== filterExam) return false
    return true
  })

  const SubmissionDetailModal = () => {
    if (!selectedSubmission) return null

    const exam = exams.find(e => e.examId === selectedSubmission.examId)
    const submissionIncidents = mockIncidents.filter(i => i.submissionId === selectedSubmission.submissionId)

    return (
      <Modal
        isOpen={!!selectedSubmission}
        onClose={() => setSelectedSubmission(null)}
        title="Proctoring Report"
        size="xl"
      >
        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-medium text-text-primary mb-3">Exam Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Exam:</span>
                  <span className="font-medium">{exam?.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Student:</span>
                  <span className="font-medium">Student User</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Start Time:</span>
                  <span>{new Date(selectedSubmission.startTime).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Score:</span>
                  <span className="font-medium">{selectedSubmission.score || 'N/A'}%</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-medium text-text-primary mb-3">Proctoring Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Total Incidents:</span>
                  <span className="font-medium">{submissionIncidents.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">High Severity:</span>
                  <span className="font-medium text-red-600">
                    {submissionIncidents.filter(i => i.severity === 'high').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Medium Severity:</span>
                  <span className="font-medium text-orange-600">
                    {submissionIncidents.filter(i => i.severity === 'medium').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Low Severity:</span>
                  <span className="font-medium text-yellow-600">
                    {submissionIncidents.filter(i => i.severity === 'low').length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <h3 className="font-medium text-text-primary mb-4">Incident Timeline</h3>
            
            {submissionIncidents.length === 0 ? (
              <div className="text-center py-8">
                <Shield className="h-12 w-12 text-green-600 mx-auto mb-3" />
                <p className="text-text-secondary">No incidents detected</p>
                <p className="text-sm text-text-secondary">This exam was completed without any proctoring violations.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {submissionIncidents.map((incident) => (
                  <div key={incident.incidentId} className="flex items-start space-x-4 p-4 border border-border rounded-lg">
                    <div className="text-2xl">{getIncidentIcon(incident.type)}</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-medium text-text-primary capitalize">
                          {incident.type.replace('_', ' ')}
                        </span>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getIncidentColor(incident.severity)}`}>
                          {incident.severity}
                        </span>
                      </div>
                      <p className="text-sm text-text-secondary mb-2">
                        {incident.details}
                      </p>
                      <div className="flex items-center text-xs text-text-secondary">
                        <Clock className="h-3 w-3 mr-1" />
                        {new Date(incident.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-3 pt-6 border-t border-border mt-6">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button onClick={() => setSelectedSubmission(null)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Proctoring Review</h1>
          <p className="text-text-secondary mt-1">
            Review AI-powered proctoring reports and incident analysis
          </p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export All Reports
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <Shield className="h-8 w-8 text-accent" />
            <div>
              <p className="text-sm font-medium text-text-secondary">Total Submissions</p>
              <p className="text-2xl font-bold text-text-primary">{submissions.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="h-8 w-8 text-red-600" />
            <div>
              <p className="text-sm font-medium text-text-secondary">High Risk</p>
              <p className="text-2xl font-bold text-text-primary">0</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <Eye className="h-8 w-8 text-orange-600" />
            <div>
              <p className="text-sm font-medium text-text-secondary">Medium Risk</p>
              <p className="text-2xl font-bold text-text-primary">1</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <FileText className="h-8 w-8 text-yellow-600" />
            <div>
              <p className="text-sm font-medium text-text-secondary">Low Risk</p>
              <p className="text-2xl font-bold text-text-primary">1</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex items-center space-x-4">
          <Filter className="h-5 w-5 text-text-secondary" />
          <Select
            value={filterExam}
            onChange={(e) => setFilterExam(e.target.value)}
            options={[
              { value: 'all', label: 'All Exams' },
              ...exams.map(exam => ({ value: exam.examId, label: exam.title }))
            ]}
            className="w-64"
          />
          <Select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            options={[
              { value: 'all', label: 'All Severities' },
              { value: 'high', label: 'High Risk' },
              { value: 'medium', label: 'Medium Risk' },
              { value: 'low', label: 'Low Risk' }
            ]}
            className="w-48"
          />
        </div>
      </Card>

      {/* Submissions List */}
      <Card>
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-text-primary">Exam Submissions</h2>
        </div>
        
        {filteredSubmissions.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="h-12 w-12 text-text-secondary/30 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">
              No submissions found
            </h3>
            <p className="text-text-secondary">
              Exam submissions will appear here once students complete their exams.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredSubmissions.map((submission) => {
              const exam = exams.find(e => e.examId === submission.examId)
              const submissionIncidents = mockIncidents.filter(i => i.submissionId === submission.submissionId)
              const highRiskIncidents = submissionIncidents.filter(i => i.severity === 'high').length
              const mediumRiskIncidents = submissionIncidents.filter(i => i.severity === 'medium').length
              const lowRiskIncidents = submissionIncidents.filter(i => i.severity === 'low').length

              return (
                <div key={submission.submissionId} className="p-6 hover:bg-surface/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-2">
                        <h3 className="font-medium text-text-primary">
                          {exam?.title || 'Unknown Exam'}
                        </h3>
                        <div className="flex items-center space-x-2">
                          {highRiskIncidents > 0 && (
                            <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium">
                              {highRiskIncidents} High
                            </span>
                          )}
                          {mediumRiskIncidents > 0 && (
                            <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-medium">
                              {mediumRiskIncidents} Medium
                            </span>
                          )}
                          {lowRiskIncidents > 0 && (
                            <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-medium">
                              {lowRiskIncidents} Low
                            </span>
                          )}
                          {submissionIncidents.length === 0 && (
                            <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                              Clean
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-6 text-sm text-text-secondary">
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>Student User</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(submission.startTime).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{new Date(submission.startTime).toLocaleTimeString()}</span>
                        </div>
                        {submission.score && (
                          <div className="flex items-center space-x-1">
                            <span>Score: {submission.score}%</span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <Button
                      variant="outline"
                      onClick={() => setSelectedSubmission(submission)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Report
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </Card>

      {/* Submission Detail Modal */}
      <SubmissionDetailModal />
    </div>
  )
}

export default ProctoringReviewPage