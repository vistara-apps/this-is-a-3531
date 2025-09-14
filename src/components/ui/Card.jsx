import React from 'react'
import { clsx } from 'clsx'

const Card = ({ children, variant = 'default', className, ...props }) => {
  const variants = {
    default: "card",
    elevated: "card-elevated"
  }

  return (
    <div className={clsx(variants[variant], className)} {...props}>
      {children}
    </div>
  )
}

const CardHeader = ({ children, className, ...props }) => {
  return (
    <div className={clsx("p-6 pb-0", className)} {...props}>
      {children}
    </div>
  )
}

const CardContent = ({ children, className, ...props }) => {
  return (
    <div className={clsx("p-6", className)} {...props}>
      {children}
    </div>
  )
}

const CardFooter = ({ children, className, ...props }) => {
  return (
    <div className={clsx("p-6 pt-0", className)} {...props}>
      {children}
    </div>
  )
}

Card.Header = CardHeader
Card.Content = CardContent
Card.Footer = CardFooter

export default Card