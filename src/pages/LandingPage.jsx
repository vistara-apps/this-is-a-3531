import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Eye, Lock, Users, CheckCircle, ArrowRight } from 'lucide-react'
import Button from '../components/ui/Button'

const LandingPage = () => {
  const navigate = useNavigate()

  const features = [
    {
      icon: Eye,
      title: 'AI-Powered Proctoring',
      description: 'Real-time monitoring with automated detection of suspicious activities during exams.'
    },
    {
      icon: Lock,
      title: 'Lockdown Browser',
      description: 'Secure browser environment that prevents access to unauthorized resources.'
    },
    {
      icon: Users,
      title: 'Exam Builder',
      description: 'Intuitive interface for creating and managing online assessments with multiple question types.'
    },
    {
      icon: Shield,
      title: 'Academic Integrity',
      description: 'Comprehensive tools to maintain fairness and prevent cheating in online exams.'
    }
  ]

  const pricingTiers = [
    {
      name: 'Basic',
      price: '$29',
      period: '/month',
      description: 'Perfect for individual educators',
      features: [
        'Up to 100 exam sessions/month',
        'Basic AI proctoring',
        'Standard lockdown browser',
        'Email support'
      ]
    },
    {
      name: 'Professional',
      price: '$89',
      period: '/month',
      description: 'Great for departments and schools',
      features: [
        'Up to 500 exam sessions/month',
        'Advanced AI detection',
        'Custom lockdown settings',
        'Priority support',
        'Analytics dashboard'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '$249',
      period: '/month',
      description: 'For large institutions',
      features: [
        'Unlimited exam sessions',
        'Premium AI features',
        'White-label solution',
        'Dedicated support',
        'Custom integrations'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-white border-b border-border">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-text-primary">ProctorSuite</span>
          </div>
          <div className="space-x-4">
            <Button variant="ghost" onClick={() => navigate('/login')}>
              Sign In
            </Button>
            <Button onClick={() => navigate('/login')}>
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-extrabold text-text-primary mb-6 leading-tight">
            Secure Online Exam Proctoring
          </h1>
          <p className="text-xl text-text-secondary mb-8 leading-relaxed">
            Ensure academic integrity with AI-powered proctoring, customizable lockdown browser, 
            and intuitive exam building tools for educators and students.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button size="lg" onClick={() => navigate('/login')}>
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-primary mb-4">
              Everything You Need for Secure Online Testing
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Our comprehensive suite of tools ensures academic integrity while providing 
              a seamless experience for both educators and students.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="text-center">
                  <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-primary mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-text-secondary">
              Flexible pricing options to suit institutions of any size
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <div 
                key={index} 
                className={`card p-8 text-center relative ${
                  tier.popular ? 'ring-2 ring-primary' : ''
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <h3 className="text-2xl font-bold text-text-primary mb-2">
                  {tier.name}
                </h3>
                <p className="text-text-secondary mb-6">
                  {tier.description}
                </p>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold text-text-primary">
                    {tier.price}
                  </span>
                  <span className="text-text-secondary">
                    {tier.period}
                  </span>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant={tier.popular ? 'primary' : 'outline'} 
                  className="w-full"
                  onClick={() => navigate('/login')}
                >
                  Get Started
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-primary text-white">
        <div className="container mx-auto text-center max-w-4xl">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Secure Your Online Exams?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of educators who trust ProctorSuite for their online assessments.
          </p>
          <Button 
            variant="secondary" 
            size="lg"
            onClick={() => navigate('/login')}
          >
            Start Your Free Trial Today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text-primary text-white py-12 px-6">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Shield className="h-6 w-6" />
            <span className="text-xl font-bold">ProctorSuite</span>
          </div>
          <p className="text-gray-400 mb-4">
            Secure and seamless online exam proctoring for educators and students.
          </p>
          <p className="text-gray-500 text-sm">
            © 2024 ProctorSuite. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage