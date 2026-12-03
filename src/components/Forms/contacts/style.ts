import styled from 'styled-components'

const ERROR_COLOR = '#b3261e'

export const Card = styled.div`
  width: 100%;
  max-width: 520px;

  padding: 24px;
  background: var(--background-primary);
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(7, 29, 48, 0.08);
  font-family: var(--font-secondary), system-ui, sans-serif;
`

export const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px 16px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`

export const FieldFull = styled(Field)`
  grid-column: 1 / -1;
`

export const Label = styled.label`
  font-size: 13px;
  font-weight: 600;
  color: var(--color-texts);
`

export const Required = styled.span`
  color: var(--accent-color-primary);
`

const baseField = `
  width: 100%;
  padding: 12px 14px;
  font: inherit;
  font-size: 14px;
  color: var(--color-texts);
  background: var(--background-secondary);
  border: 1px solid transparent;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;

  &::placeholder {
    color: var(--alternative-color);
  }
  &:focus-visible {
    border-color: var(--accent-color-secondary);
    box-shadow: 0 0 0 3px rgba(7, 29, 48, 0.12);
  }
  &[aria-invalid="true"] {
    border-color: ${ERROR_COLOR};
  }
`

export const Input = styled.input`
  ${baseField}
`

export const Select = styled.select`
  ${baseField}
  appearance: none;
  padding-right: 36px;
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none' stroke='%2343474c' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m1 1.5 5 5 5-5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
`

export const Textarea = styled.textarea`
  ${baseField}
  min-height: 120px;
  resize: vertical;
  line-height: 1.5;
`

export const Footer = styled.div`
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 4px;

  @media (max-width: 520px) {
    flex-direction: column;
    align-items: stretch;
  }
`

export const ConsentWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`

export const Consent = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  line-height: 1.4;
  color: var(--color-texts-secondary);
  cursor: pointer;
`

export const Checkbox = styled.input`
  margin-top: 2px;
  width: 14px;
  height: 14px;
  accent-color: var(--accent-color-secondary);
  flex-shrink: 0;
`

export const Submit = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-width: 124px;
  padding: 12px 20px;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
  text-align: center;
  color: var(--background-primary);
  background: var(--accent-color-secondary);
  border: 0;
  border-radius: 6px;
  cursor: pointer;
  transition:
    opacity 0.15s,
    transform 0.1s;

  &:hover:not(:disabled) {
    opacity: 0.92;
  }
  &:active:not(:disabled) {
    transform: translateY(1px);
  }
  &:focus-visible {
    outline: 3px solid var(--accent-color-third);
    outline-offset: 2px;
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

export const ErrorText = styled.span`
  font-size: 12px;
  color: ${ERROR_COLOR};
`

export const Success = styled.p`
  grid-column: 1 / -1;
  margin: 0;
  padding: 12px 14px;
  font-size: 13px;
  color: var(--accent-color-primary);
  background: var(--accent-color-third);
  border-radius: 8px;
`
