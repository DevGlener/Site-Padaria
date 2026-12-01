import { ReactNode } from 'react'
import { ButtonLink, StyledButton } from './style'

type ButtonProps = {
  children?: ReactNode
  className?: string
  type?: 'button-primary' | 'button-secondary' | 'button-Link'
}

const Button = ({ children, className, type }: ButtonProps) => {
  if (type === 'button-primary') {
    return (
      <StyledButton $variant="primary" className={className}>
        {children}
      </StyledButton>
    )
  }

  if (type === 'button-secondary') {
    return (
      <StyledButton $variant="secondary" className={className}>
        {children}
      </StyledButton>
    )
  }
  if (type === 'button-Link') {
    return <ButtonLink className={className}>{children}</ButtonLink>
  }
}

export default Button
