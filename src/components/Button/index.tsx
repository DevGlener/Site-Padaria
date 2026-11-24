import { ReactNode } from 'react'
import { StyledButton } from './style'

type ButtonProps = {
  children: ReactNode
  className?: string
  type: 'highlight-button' | 'normal-button'
}

const Button = ({ children, className, type }: ButtonProps) => {
  if (type === 'highlight-button') {
    return (
      <StyledButton variant="primary" className={className}>
        {children}
      </StyledButton>
    )
  }

  if (type === 'normal-button') {
    return (
      <StyledButton variant="secondary" className={className}>
        {children}
      </StyledButton>
    )
  }

  return <button className={className}>{children}</button>
}

export default Button
