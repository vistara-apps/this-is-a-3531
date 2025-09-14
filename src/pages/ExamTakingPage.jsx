import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useExams } from '../contexts/ExamContext'
import { useProctoring } from '../contexts/ProctoringContext'
import { 
  Shield, 
  Clock, 
  Camera, 
  AlertTriangle,
  CheckCircle,
  Monitor,
  Eye
} from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import AIStatusIndicator from '../components/ui/AIStatusIndicator'

const ExamTakingPage = () => {
  const { examId } = useParams()
  const navigate = useNavigate()
  const { getExamById, submitExam } = useExams()
  const { 
    isActive, 
    webcamStream, 
    incidents, 
    aiStatus, 
    startProctoring, 
    stopProctoring 
  } = useProctoring()

  const [exam, setExam] = useState(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [examStarted, setExamStarted] = useState(false)
  const [examPhase, setExamPhase] = useState('setup') // setup, proctoring-check, exam, completed
  const [proctoringEnabled, setProctoringEnabled] = useState(false)

  useEffect(() => {
    const foundExam = getExamById(examId)
    if (foundExam) {
      setExam(foundExam)
      setTimeRemaining(foundExam.duration * 60) // Convert minutes to seconds
    } else {
      navigate('/app/dashboard')
    }
  }, [examId])

  useEffect(() => {
    let interval
    if (examStarted && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleSubmitExam()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [examStarted, timeRemaining])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleStartProctoring = async () => {
    const result = await startProctoring()
    if (result.success) {
      setProctoringEnabled(true)
      setExamPhase('exam')
      setExamStarted(true)
    } else {
      alert('Failed to start proctoring: ' + result.error)
    }
  }

  const handleSkipProctoring = () => {
    setExamPhase('exam')
    setExamStarted(true)
  }

  const handleAnswerChange = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  const handleSubmitExam = () => {
    const submission = submitExam(examId, answers)
    if (submission) {
      stopProctoring()
      setExamPhase('completed')
    }
  }

  const currentQuestion = exam?.questions?.[currentQuestionIndex]

  // Setup Phase
  if (examPhase === 'setup') {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full p-8">
          <div className="text-center mb-8">
            <Shield className="h-16 w-16 text-primary mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-text-primary mb-2">
              {exam?.title}
            </h1>
            <p className="text-text-secondary">
              {exam?.description}
            </p>
          </div>

          <div className="space-y-6 mb-8">
            <div className="grid md:grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-surface rounded-lg">
                <Clock className="h-6 w-6 text-primary mx-auto mb-2" />
                <p className="text-sm text-text-secondary">Duration</p>
                <p className="font-semibold text-text-primary">{exam?.duration} minutes</p>
              </div>
              <div className="p-4 bg-surface rounded-lg">
                <CheckCircle className="h-6 w-6 text-accent mx-auto mb-2" />
                <p className="text-sm text-text-secondary">Questions</p>
                <p className="font-semibold text-text-primary">{exam?.questions?.length}</p>
              </div>
              <div className="p-4 bg-surface rounded-lg">
                <Shield className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                <p className="text-sm text-text-secondary">Passing Score</p>
                <p className="font-semibold text-text-primary">{exam?.passingScore}%</p>
              </div>
            </div>

            {exam?.proctoringSettings?.webcamRequired && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-yellow-800">
                      Proctoring Required
                    </h3>
                    <p className="text-sm text-yellow-700 mt-1">
                      This exam requires webcam monitoring and lockdown browser. 
                      Please ensure you're in a quiet environment and grant camera permissions.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-medium text-blue-800 mb-2">Exam Instructions</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Read each question carefully before answering</li>
                <li>• You can navigate between questions using the navigation buttons</li>
                <li>• Your progress is automatically saved</li>
                <li>• Submit your exam before time runs out</li>
                {exam?.proctoringSettings?.tabSwitchDetection && (
                  <li>• Do not switch tabs or applications during the exam</li>
                )}
              </ul>
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            {exam?.proctoringSettings?.webcamRequired ? (
              <Button onClick={() => setExamPhase('proctoring-check')}>
                Start Proctored Exam
              </Button>
            ) : (
              <Button onClick={handleSkipProctoring}>
                Start Exam
              </Button>
            )}
          </div>
        </Card>
      </div>
    )
  }

  // Proctoring Check Phase
  if (examPhase === 'proctoring-check') {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full p-8">
          <div className="text-center mb-8">
            <Camera className="h-16 w-16 text-primary mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-text-primary mb-2">
              Proctoring Setup
            </h1>
            <p className="text-text-secondary">
              We need to verify your camera and setup monitoring before starting the exam
            </p>
          </div>

          <div className="space-y-6 mb-8">
            <div className="bg-white border-2 border-dashed border-border rounded-lg p-8 text-center">
              {webcamStream ? (
                <div>
                  <video
                    ref={(video) => {
                      if (video && webcamStream) {
                        video.srcObject = webcamStream
                        video.play()
                      }
                    }}
                    className="w-64 h-48 mx-auto rounded-lg bg-gray-900"
                    muted
                    autoPlay
                  />
                  <p className="text-sm text-accent mt-3">
                    ✓ Camera is working properly
                  </p>
                </div>
              ) : (
                <div>
                  <Monitor className="h-12 w-12 text-text-secondary mx-auto mb-3" />
                  <p className="text-text-secondary">
                    Camera preview will appear here
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  webcamStream ? 'bg-green-100' : 'bg-gray-100'
                }`}>
                  {webcamStream ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <Camera className="h-4 w-4 text-gray-400" />
                  )}
                </div>
                <span className="text-sm text-text-secondary">Webcam Access</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <span className="text-sm text-text-secondary">Browser Compatibility</span>
              </div>
            </div>

            <AIStatusIndicator status={aiStatus} className="justify-center" />
          </div>

          <div className="flex justify-center space-x-4">
            <Button variant="outline" onClick={() => setExamPhase('setup')}>
              Back
            </Button>
            <Button 
              onClick={handleStartProctoring}
              disabled={!webcamStream && exam?.proctoringSettings?.webcamRequired}
            >
              {webcamStream ? 'Start Exam' : 'Enable Camera & Start'}
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  // Exam Phase
  if (examPhase === 'exam') {
    return (
      <div className="min-h-screen bg-gray-900 text-white">
        {/* Lockdown Browser Header */}
        <div className="bg-red-600 text-white p-2 text-center text-sm font-medium">
          🔒 LOCKDOWN BROWSER ACTIVE - Do not close this window or switch applications
        </div>

        {/* Exam Header */}
        <div className="bg-gray-800 border-b border-gray-700 p-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold">{exam.title}</h1>
              <p className="text-gray-300 text-sm">
                Question {currentQuestionIndex + 1} of {exam.questions?.length}
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              {proctoringEnabled && (
                <AIStatusIndicator status={aiStatus} />
              )}
              
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span className="text-xl font-mono">
                  {formatTime(timeRemaining)}
                </span>
              </div>

              {proctoringEnabled && webcamStream && (
                <div className="relative">
                  <video
                    ref={(video) => {
                      if (video && webcamStream) {
                        video.srcObject = webcamStream
                        video.play()
                      }
                    }}
                    className="w-20 h-15 rounded border-2 border-gray-600"
                    muted
                    autoPlay
                  />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Question Content */}
        <div className="max-w-4xl mx-auto p-8">
          {currentQuestion && (
            <Card className="bg-white text-text-primary p-8">
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                    Question {currentQuestionIndex + 1}
                  </span>
                  <span className="text-sm text-text-secondary">
                    {currentQuestion.points} points
                  </span>
                </div>
                
                <h2 className="text-2xl font-semibold mb-6">
                  {currentQuestion.text}
                </h2>

                {/* Question Types */}
                {currentQuestion.type === 'MCQ' && (
                  <div className="space-y-4">
                    {currentQuestion.options?.map((option, index) => (
                      <label key={index} className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:bg-surface cursor-pointer">
                        <input
                          type="radio"
                          name={`question-${currentQuestion.questionId}`}
                          value={index}
                          checked={answers[currentQuestion.questionId] === index}
                          onChange={(e) => handleAnswerChange(currentQuestion.questionId, parseInt(e.target.value))}
                          className="text-primary"
                        />
                        <span className="flex-1">{option}</span>
                      </label>
                    ))}
                  </div>
                )}

                {currentQuestion.type === 'TRUE_FALSE' && (
                  <div className="space-y-4">
                    <label className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:bg-surface cursor-pointer">
                      <input
                        type="radio"
                        name={`question-${currentQuestion.questionId}`}
                        value={0}
                        checked={answers[currentQuestion.questionId] === 0}
                        onChange={(e) => handleAnswerChange(currentQuestion.questionId, parseInt(e.target.value))}
                        className="text-primary"
                      />
                      <span>True</span>
                    </label>
                    <label className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:bg-surface cursor-pointer">
                      <input
                        type="radio"
                        name={`question-${currentQuestion.questionId}`}
                        value={1}
                        checked={answers[currentQuestion.questionId] === 1}
                        onChange={(e) => handleAnswerChange(currentQuestion.questionId, parseInt(e.target.value))}
                        className="text-primary"
                      />
                      <span>False</span>
                    </label>
                  </div>
                )}

                {currentQuestion.type === 'ESSAY' && (
                  <textarea
                    value={answers[currentQuestion.questionId] || ''}
                    onChange={(e) => handleAnswerChange(currentQuestion.questionId, e.target.value)}
                    className="w-full h-32 p-4 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="Type your answer here..."
                  />
                )}
              </div>

              {/* Navigation */}
              <div className="flex justify-between items-center pt-6 border-t border-border">
                <Button
                  variant="outline"
                  onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
                  disabled={currentQuestionIndex === 0}
                >
                  Previous
                </Button>

                <div className="flex items-center space-x-2">
                  {exam.questions?.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentQuestionIndex(index)}
                      className={`w-8 h-8 rounded-full text-sm font-medium ${
                        index === currentQuestionIndex
                          ? 'bg-primary text-white'
                          : answers[exam.questions[index].questionId] !== undefined
                          ? 'bg-accent text-white'
                          : 'bg-surface text-text-secondary'
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>

                {currentQuestionIndex === exam.questions.length - 1 ? (
                  <Button onClick={handleSubmitExam}>
                    Submit Exam
                  </Button>
                ) : (
                  <Button
                    onClick={() => setCurrentQuestionIndex(prev => Math.min(exam.questions.length - 1, prev + 1))}
                  >
                    Next
                  </Button>
                )}
              </div>
            </Card>
          )}
        </div>

        {/* Incidents Panel */}
        {incidents.length > 0 && (
          <div className="fixed bottom-4 right-4 max-w-sm">
            <Card className="bg-red-50 border-red-200 p-4">
              <div className="flex items-center space-x-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <span className="text-sm font-medium text-red-800">
                  {incidents.length} incident(s) detected
                </span>
              </div>
              <p className="text-xs text-red-700">
                Your actions are being monitored and recorded
              </p>
            </Card>
          </div>
        )}
      </div>
    )
  }

  // Completed Phase
  if (examPhase === 'completed') {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <Card className="max-w-lg w-full p-8 text-center">
          <CheckCircle className="h-16 w-16 text-accent mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-text-primary mb-4">
            Exam Completed!
          </h1>
          <p className="text-text-secondary mb-8">
            Your exam has been submitted successfully. You can now close this window.
          </p>
          
          <div className="bg-surface rounded-lg p-4 mb-6">
            <p className="text-sm text-text-secondary mb-2">Questions Answered</p>
            <p className="text-2xl font-bold text-text-primary">
              {Object.keys(answers).length} of {exam?.questions?.length}
            </p>
          </div>

          <Button 
            onClick={() => navigate('/app/dashboard')}
            className="w-full"
          >
            Return to Dashboard
          </Button>
        </Card>
      </div>
    )
  }

  return <div>Loading...</div>
}

export default ExamTakingPage