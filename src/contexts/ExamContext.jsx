import React, { createContext, useContext, useState } from 'react'

const ExamContext = createContext()

export const useExams = () => {
  const context = useContext(ExamContext)
  if (!context) {
    throw new Error('useExams must be used within an ExamProvider')
  }
  return context
}

const mockExams = [
  {
    examId: '1',
    title: 'Introduction to Computer Science Midterm',
    description: 'Covering chapters 1-6 of the textbook',
    startTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 25 * 60 * 60 * 1000).toISOString(),
    duration: 90,
    proctoringSettings: {
      webcamRequired: true,
      screenRecording: true,
      tabSwitchDetection: true,
      lockdownBrowser: true
    },
    passingScore: 70,
    organizationId: 'org-1',
    questions: [
      {
        questionId: '1',
        text: 'What is the time complexity of binary search?',
        type: 'MCQ',
        options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'],
        correctAnswer: 1,
        points: 10
      },
      {
        questionId: '2',
        text: 'Explain the concept of object-oriented programming.',
        type: 'ESSAY',
        points: 20
      }
    ],
    status: 'published'
  }
]

const mockSubmissions = [
  {
    submissionId: '1',
    examId: '1',
    studentId: '2',
    startTime: new Date().toISOString(),
    endTime: null,
    score: null,
    proctoringIncidents: []
  }
]

export const ExamProvider = ({ children }) => {
  const [exams, setExams] = useState(mockExams)
  const [submissions, setSubmissions] = useState(mockSubmissions)
  const [currentExam, setCurrentExam] = useState(null)

  const createExam = (examData) => {
    const newExam = {
      examId: Date.now().toString(),
      ...examData,
      questions: [],
      status: 'draft'
    }
    setExams(prev => [...prev, newExam])
    return newExam
  }

  const updateExam = (examId, updates) => {
    setExams(prev => prev.map(exam => 
      exam.examId === examId ? { ...exam, ...updates } : exam
    ))
  }

  const deleteExam = (examId) => {
    setExams(prev => prev.filter(exam => exam.examId !== examId))
  }

  const getExamById = (examId) => {
    return exams.find(exam => exam.examId === examId)
  }

  const addQuestion = (examId, question) => {
    const newQuestion = {
      questionId: Date.now().toString(),
      ...question
    }
    
    setExams(prev => prev.map(exam => {
      if (exam.examId === examId) {
        return {
          ...exam,
          questions: [...exam.questions, newQuestion]
        }
      }
      return exam
    }))
    
    return newQuestion
  }

  const updateQuestion = (examId, questionId, updates) => {
    setExams(prev => prev.map(exam => {
      if (exam.examId === examId) {
        return {
          ...exam,
          questions: exam.questions.map(q => 
            q.questionId === questionId ? { ...q, ...updates } : q
          )
        }
      }
      return exam
    }))
  }

  const deleteQuestion = (examId, questionId) => {
    setExams(prev => prev.map(exam => {
      if (exam.examId === examId) {
        return {
          ...exam,
          questions: exam.questions.filter(q => q.questionId !== questionId)
        }
      }
      return exam
    }))
  }

  const submitExam = (examId, answers) => {
    const exam = getExamById(examId)
    if (!exam) return null

    let score = 0
    const totalPoints = exam.questions.reduce((sum, q) => sum + q.points, 0)

    exam.questions.forEach(question => {
      const answer = answers[question.questionId]
      if (question.type === 'MCQ' || question.type === 'TRUE_FALSE') {
        if (answer === question.correctAnswer) {
          score += question.points
        }
      }
    })

    const submission = {
      submissionId: Date.now().toString(),
      examId,
      studentId: '2', // Mock student ID
      startTime: new Date().toISOString(),
      endTime: new Date().toISOString(),
      score: Math.round((score / totalPoints) * 100),
      answers,
      proctoringIncidents: []
    }

    setSubmissions(prev => [...prev, submission])
    return submission
  }

  const value = {
    exams,
    submissions,
    currentExam,
    setCurrentExam,
    createExam,
    updateExam,
    deleteExam,
    getExamById,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    submitExam
  }

  return (
    <ExamContext.Provider value={value}>
      {children}
    </ExamContext.Provider>
  )
}