import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useExams } from '../contexts/ExamContext'
import { 
  Plus, 
  Save, 
  Eye, 
  Trash2, 
  Settings,
  Clock,
  Users,
  Shield,
  Edit3
} from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Modal from '../components/ui/Modal'

const ExamBuilderPage = () => {
  const { examId } = useParams()
  const navigate = useNavigate()
  const { exams, createExam, updateExam, getExamById, addQuestion, updateQuestion, deleteQuestion } = useExams()
  
  const [exam, setExam] = useState(null)
  const [showQuestionModal, setShowQuestionModal] = useState(false)
  const [showSettingsModal, setShowSettingsModal] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState(null)
  const [activeTab, setActiveTab] = useState('questions')

  useEffect(() => {
    if (examId) {
      const foundExam = getExamById(examId)
      if (foundExam) {
        setExam(foundExam)
      } else {
        navigate('/app/dashboard')
      }
    } else {
      // Create new exam
      const newExam = createExam({
        title: 'Untitled Exam',
        description: '',
        startTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        endTime: new Date(Date.now() + 25 * 60 * 60 * 1000).toISOString(),
        duration: 60,
        proctoringSettings: {
          webcamRequired: true,
          screenRecording: true,
          tabSwitchDetection: true,
          lockdownBrowser: true
        },
        passingScore: 70
      })
      setExam(newExam)
      navigate(`/app/exam-builder/${newExam.examId}`, { replace: true })
    }
  }, [examId])

  const handleExamUpdate = (field, value) => {
    const updatedExam = { ...exam, [field]: value }
    setExam(updatedExam)
    updateExam(exam.examId, { [field]: value })
  }

  const handleAddQuestion = (questionData) => {
    const newQuestion = addQuestion(exam.examId, questionData)
    setExam(prev => ({
      ...prev,
      questions: [...prev.questions, newQuestion]
    }))
    setShowQuestionModal(false)
    setEditingQuestion(null)
  }

  const handleEditQuestion = (questionId, questionData) => {
    updateQuestion(exam.examId, questionId, questionData)
    setExam(prev => ({
      ...prev,
      questions: prev.questions.map(q => 
        q.questionId === questionId ? { ...q, ...questionData } : q
      )
    }))
    setShowQuestionModal(false)
    setEditingQuestion(null)
  }

  const handleDeleteQuestion = (questionId) => {
    deleteQuestion(exam.examId, questionId)
    setExam(prev => ({
      ...prev,
      questions: prev.questions.filter(q => q.questionId !== questionId)
    }))
  }

  const QuestionModal = () => {
    const [questionData, setQuestionData] = useState(
      editingQuestion || {
        text: '',
        type: 'MCQ',
        options: ['', '', '', ''],
        correctAnswer: 0,
        points: 10
      }
    )

    const handleSubmit = (e) => {
      e.preventDefault()
      if (editingQuestion) {
        handleEditQuestion(editingQuestion.questionId, questionData)
      } else {
        handleAddQuestion(questionData)
      }
    }

    const updateOption = (index, value) => {
      const newOptions = [...questionData.options]
      newOptions[index] = value
      setQuestionData(prev => ({ ...prev, options: newOptions }))
    }

    return (
      <Modal
        isOpen={showQuestionModal}
        onClose={() => {
          setShowQuestionModal(false)
          setEditingQuestion(null)
        }}
        title={editingQuestion ? 'Edit Question' : 'Add New Question'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <Select
            label="Question Type"
            value={questionData.type}
            onChange={(e) => setQuestionData(prev => ({ ...prev, type: e.target.value }))}
            options={[
              { value: 'MCQ', label: 'Multiple Choice' },
              { value: 'TRUE_FALSE', label: 'True/False' },
              { value: 'ESSAY', label: 'Essay' }
            ]}
          />

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Question Text
            </label>
            <textarea
              value={questionData.text}
              onChange={(e) => setQuestionData(prev => ({ ...prev, text: e.target.value }))}
              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors min-h-[100px]"
              placeholder="Enter your question..."
              required
            />
          </div>

          {questionData.type === 'MCQ' && (
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Answer Options
              </label>
              <div className="space-y-3">
                {questionData.options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="correctAnswer"
                      checked={questionData.correctAnswer === index}
                      onChange={() => setQuestionData(prev => ({ ...prev, correctAnswer: index }))}
                      className="text-primary"
                    />
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => updateOption(index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      placeholder={`Option ${index + 1}`}
                      required
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {questionData.type === 'TRUE_FALSE' && (
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Correct Answer
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="correctAnswer"
                    checked={questionData.correctAnswer === 0}
                    onChange={() => setQuestionData(prev => ({ ...prev, correctAnswer: 0 }))}
                    className="text-primary"
                  />
                  <span className="ml-2">True</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="correctAnswer"
                    checked={questionData.correctAnswer === 1}
                    onChange={() => setQuestionData(prev => ({ ...prev, correctAnswer: 1 }))}
                    className="text-primary"
                  />
                  <span className="ml-2">False</span>
                </label>
              </div>
            </div>
          )}

          <Input
            label="Points"
            type="number"
            value={questionData.points}
            onChange={(e) => setQuestionData(prev => ({ ...prev, points: parseInt(e.target.value) }))}
            min="1"
            required
          />

          <div className="flex justify-end space-x-3 pt-4 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowQuestionModal(false)
                setEditingQuestion(null)
              }}
            >
              Cancel
            </Button>
            <Button type="submit">
              {editingQuestion ? 'Update Question' : 'Add Question'}
            </Button>
          </div>
        </form>
      </Modal>
    )
  }

  const SettingsModal = () => {
    const [settings, setSettings] = useState(exam?.proctoringSettings || {})

    const handleSave = () => {
      handleExamUpdate('proctoringSettings', settings)
      setShowSettingsModal(false)
    }

    return (
      <Modal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        title="Exam Settings"
        size="lg"
      >
        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-medium text-text-primary mb-4">Proctoring Settings</h3>
            <div className="space-y-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.webcamRequired || false}
                  onChange={(e) => setSettings(prev => ({ ...prev, webcamRequired: e.target.checked }))}
                  className="text-primary"
                />
                <span className="ml-3">Require webcam</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.screenRecording || false}
                  onChange={(e) => setSettings(prev => ({ ...prev, screenRecording: e.target.checked }))}
                  className="text-primary"
                />
                <span className="ml-3">Enable screen recording</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.tabSwitchDetection || false}
                  onChange={(e) => setSettings(prev => ({ ...prev, tabSwitchDetection: e.target.checked }))}
                  className="text-primary"
                />
                <span className="ml-3">Detect tab switching</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.lockdownBrowser || false}
                  onChange={(e) => setSettings(prev => ({ ...prev, lockdownBrowser: e.target.checked }))}
                  className="text-primary"
                />
                <span className="ml-3">Require lockdown browser</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-border">
            <Button
              variant="outline"
              onClick={() => setShowSettingsModal(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleSave}>
              Save Settings
            </Button>
          </div>
        </div>
      </Modal>
    )
  }

  if (!exam) return <div>Loading...</div>

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <input
            type="text"
            value={exam.title}
            onChange={(e) => handleExamUpdate('title', e.target.value)}
            className="text-3xl font-bold text-text-primary bg-transparent border-none outline-none focus:ring-2 focus:ring-primary/20 rounded px-2 py-1 -mx-2"
            placeholder="Exam Title"
          />
          <textarea
            value={exam.description}
            onChange={(e) => handleExamUpdate('description', e.target.value)}
            className="block w-full mt-2 text-text-secondary bg-transparent border-none outline-none focus:ring-2 focus:ring-primary/20 rounded px-2 py-1 -mx-2 resize-none"
            placeholder="Add a description..."
            rows="2"
          />
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <Button
            variant="outline"
            onClick={() => setShowSettingsModal(true)}
          >
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate(`/exam/${exam.examId}`)}
          >
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button
            onClick={() => handleExamUpdate('status', 'published')}
          >
            <Save className="h-4 w-4 mr-2" />
            Publish
          </Button>
        </div>
      </div>

      {/* Exam Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <Clock className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium text-text-secondary">Duration</p>
              <input
                type="number"
                value={exam.duration}
                onChange={(e) => handleExamUpdate('duration', parseInt(e.target.value))}
                className="text-lg font-semibold text-text-primary bg-transparent border-none outline-none w-20"
                min="1"
              />
              <span className="text-lg font-semibold text-text-primary">min</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <Users className="h-5 w-5 text-accent" />
            <div>
              <p className="text-sm font-medium text-text-secondary">Passing Score</p>
              <input
                type="number"
                value={exam.passingScore}
                onChange={(e) => handleExamUpdate('passingScore', parseInt(e.target.value))}
                className="text-lg font-semibold text-text-primary bg-transparent border-none outline-none w-16"
                min="0"
                max="100"
              />
              <span className="text-lg font-semibold text-text-primary">%</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <Shield className="h-5 w-5 text-purple-600" />
            <div>
              <p className="text-sm font-medium text-text-secondary">Questions</p>
              <p className="text-lg font-semibold text-text-primary">
                {exam.questions?.length || 0}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('questions')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'questions'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary hover:border-border'
            }`}
          >
            Questions ({exam.questions?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('schedule')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'schedule'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary hover:border-border'
            }`}
          >
            Schedule
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'questions' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-text-primary">Questions</h2>
            <Button onClick={() => setShowQuestionModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Question
            </Button>
          </div>

          {exam.questions?.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="max-w-sm mx-auto">
                <Edit3 className="h-12 w-12 text-text-secondary/30 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">
                  No questions yet
                </h3>
                <p className="text-text-secondary mb-6">
                  Start building your exam by adding questions. You can create multiple choice, true/false, or essay questions.
                </p>
                <Button onClick={() => setShowQuestionModal(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Question
                </Button>
              </div>
            </Card>
          ) : (
            <div className="space-y-4">
              {exam.questions.map((question, index) => (
                <Card key={question.questionId} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <span className="bg-primary text-white text-sm font-medium px-2 py-1 rounded">
                          Q{index + 1}
                        </span>
                        <span className="text-sm text-text-secondary">
                          {question.type} • {question.points} points
                        </span>
                      </div>
                      <h3 className="text-lg font-medium text-text-primary mb-3">
                        {question.text}
                      </h3>
                      
                      {question.type === 'MCQ' && (
                        <div className="space-y-2">
                          {question.options?.map((option, idx) => (
                            <div key={idx} className="flex items-center space-x-2">
                              <div className={`w-4 h-4 rounded-full border-2 ${
                                idx === question.correctAnswer ? 'bg-accent border-accent' : 'border-border'
                              }`} />
                              <span className={idx === question.correctAnswer ? 'font-medium' : ''}>
                                {option}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {question.type === 'TRUE_FALSE' && (
                        <p className="text-text-secondary">
                          Correct answer: {question.correctAnswer === 0 ? 'True' : 'False'}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditingQuestion(question)
                          setShowQuestionModal(true)
                        }}
                      >
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteQuestion(question.questionId)}
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'schedule' && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-text-primary">Schedule & Timing</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-medium text-text-primary mb-4">Start Time</h3>
              <input
                type="datetime-local"
                value={exam.startTime?.slice(0, 16)}
                onChange={(e) => handleExamUpdate('startTime', new Date(e.target.value).toISOString())}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </Card>
            
            <Card className="p-6">
              <h3 className="text-lg font-medium text-text-primary mb-4">End Time</h3>
              <input
                type="datetime-local"
                value={exam.endTime?.slice(0, 16)}
                onChange={(e) => handleExamUpdate('endTime', new Date(e.target.value).toISOString())}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </Card>
          </div>
        </div>
      )}

      {/* Modals */}
      <QuestionModal />
      <SettingsModal />
    </div>
  )
}

export default ExamBuilderPage