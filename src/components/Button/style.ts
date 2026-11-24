import styled from 'styled-components'

type StyledButtonProps = {
  variant: 'primary' | 'secondary'
}

export const StyledButton = styled.button<StyledButtonProps>`
  background-color: ${({ variant }) => (variant === 'primary' ? 'var(--color-button-normal)' : 'var(--color-highlight)')};
  color: ${({ variant }) => (variant === 'primary' ? 'var(--color-highlight)' : 'var(--color-text-white)')};
  font-family: var(font-primary);
  font-size: 14px;
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: 600;
`
