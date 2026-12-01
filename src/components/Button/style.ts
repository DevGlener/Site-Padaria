import styled from 'styled-components'

type StyledButtonProps = {
  $variant: 'primary' | 'secondary'
}

export const StyledButton = styled.button<StyledButtonProps>`
  background-color: ${({ $variant }) => ($variant === 'primary' ? 'var(--accent-color-secondary)' : 'var(  --accent-color-primary)')};
  color: var(--background-primary);
  font-family: var(font-primary);
  font-size: 14px;
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
`

export const ButtonLink = styled.button`
  background-color: transparent;
  color: var(--accent-color-secondary);
  font-family: var(font-primary);
  font-size: 14px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  line-height: 20px;
`
