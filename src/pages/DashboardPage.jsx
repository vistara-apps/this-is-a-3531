import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useExams } from '../contexts/ExamContext'
import { useNavigate } from 'react-router-dom'
import { 
  BookOpen, 
  Users, 
  Shield, 
  TrendingUp, 
  Plus,
  Calendar,
  Clock,
  AlertTriangle
} from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const DashboardPage = () => {
  const { user } = useAuth()
  const { exams, submissions } = useExams()
  const navigate = useNavigate()

  const stats = {
    totalExams: exams.length,
    activeExams: exams.filter(exam => new Date(exam.startTime) <= new Date() && new Date(exam.endTime) >= new Date()).length,
    totalSubmissions: submissions.length,
    averageScore: submissions.length > 0 ? Math.round(submissions.reduce((sum, sub) => sum + (sub.score || 0), 0) / submissions.length) : 0
  }

  const recentExams = exams.slice(0, 3)
  const recentSubmissions = submissions.slice(0, 3)

  const StatCard = ({ icon: Icon, title, value, description, color = "primary" }) => (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-text-secondary">{title}</p>
          <p className="text-3xl font-bold text-text-primary mt-1">{value}</p>
          {description && (
            <p className="text-sm text-text-secondary mt-1">{description}</p>
          )}
        </div>
        <div className={`p-3 rounded-lg bg-${color}/10`}>
          <Icon className={`h-6 w-6 text-${color}`} />
        </div>
      </div>
    </Card>
  )

  const QuickActions = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
      <div className="space-y-3">
        <Button 
          variant="outline" 
          className="w-full justify-start"
          onClick={() => navigate('/app/exam-builder')}
        >
          <Plus className="h-4 w-4 mr-2" />
          Create New Exam
        </Button>
        <Button 
          variant="outline" 
          className="w-full justify-start"
          onClick={() => navigate('/app/proctoring-review')}
        >
          <Shield className="h-4 w-4 mr-2" />
          Review Proctoring Reports
        </Button>
        <Button 
          variant="outline" 
          className="w-full justify-start"
          onClick={() => navigate('/app/settings')}
        >
          <Users className="h-4 w-4 mr-2" />
          Manage Settings
        </Button>
      </div>
    </Card>
  )

  const RecentExamsWidget = () => (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Recent Exams</h3>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => navigate('/app/exam-builder')}
        >
          View All
        </Button>
      </div>
      
      {recentExams.length === 0 ? (
        <div className="text-center py-8">
          <BookOpen className="h-12 w-12 text-text-secondary/30 mx-auto mb-3" />
          <p className="text-text-secondary">No exams created yet</p>
          <Button 
            variant="outline" 
            size="sm" 
            className="mt-3"
            onClick={() => navigate('/app/exam-builder')}
          >
            Create Your First Exam
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {recentExams.map((exam) => (
            <div key={exam.examId} className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div className="flex-1">
                <h4 className="font-medium text-text-primary">{exam.title}</h4>
                <div className="flex items-center space-x-4 mt-1">
                  <div className="flex items-center text-sm text-text-secondary">
                    <Calendar className="h-3 w-3 mr-1" />
                    {new Date(exam.startTime).toLocaleDateString()}
                  </div>
                  <div className="flex items-center text-sm text-text-secondary">
                    <Clock className="h-3 w-3 mr-1" />
                    {exam.duration} min
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  exam.status === 'published' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {exam.status}
                </span>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => navigate(`/app/exam-builder/${exam.examId}`)}
                >
                  Edit
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  )

  const ActivityFeed = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
      
      {recentSubmissions.length === 0 ? (
        <div className="text-center py-8">
          <TrendingUp className="h-12 w-12 text-text-secondary/30 mx-auto mb-3" />
          <p className="text-text-secondary">No recent activity</p>
        </div>
      ) : (
        <div className="space-y-3">
          {recentSubmissions.map((submission) => {
            const exam = exams.find(e => e.examId === submission.examId)
            return (
              <div key={submission.submissionId} className="flex items-center space-x-3 p-3 border border-border rounded-lg">
                <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">
                    Exam submission: {exam?.title || 'Unknown Exam'}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {submission.score ? `Score: ${submission.score}%` : 'In progress'}
                  </p>
                </div>
                <div className="text-xs text-text-secondary">
                  {new Date(submission.startTime).toLocaleDateString()}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </Card>
  )

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">
            Welcome back, {user?.name?.split(' ')[0] || 'User'}!
          </h1>
          <p className="text-text-secondary mt-1">
            Here's what's happening with your exams today.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Button onClick={() => navigate('/app/exam-builder')}>
            <Plus className="h-4 w-4 mr-2" />
            Create Exam
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={BookOpen}
          title="Total Exams"
          value={stats.totalExams}
          description="Created this month"
        />
        <StatCard
          icon={Users}
          title="Active Exams"
          value={stats.activeExams}
          description="Currently running"
          color="accent"
        />
        <StatCard
          icon={TrendingUp}
          title="Submissions"
          value={stats.totalSubmissions}
          description="This week"
          color="blue-600"
        />
        <StatCard
          icon={Shield}
          title="Average Score"
          value={`${stats.averageScore}%`}
          description="Last 30 days"
          color="purple-600"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <RecentExamsWidget />
          <ActivityFeed />
        </div>
        <div>
          <QuickActions />
        </div>
      </div>

      {/* Alerts Section */}
      {user?.role === 'educator' && (
        <Card className="p-6">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-text-primary">
                Proctoring Setup Required
              </h3>
              <p className="text-sm text-text-secondary mt-1">
                Configure your proctoring settings to ensure secure exam delivery. 
                Set up webcam requirements, lockdown browser rules, and AI monitoring preferences.
              </p>
              <Button 
                variant="outline" 
                size="sm" 
                className="mt-3"
                onClick={() => navigate('/app/settings')}
              >
                Configure Settings
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}

export default DashboardPage