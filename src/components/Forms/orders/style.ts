import styled from 'styled-components'

const ERROR_COLOR = '#b3261e'

export const Card = styled.div`
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  padding: 32px;
  background: var(--background-primary);
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(7, 29, 48, 0.08);
  font-family: var(--font-secondary), system-ui, sans-serif;
  color: var(--color-texts);

  @media (max-width: 520px) {
    padding: 20px;
  }
`

/* ---------- header ---------- */

export const Header = styled.header`
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--background-secondary);
`

export const HeaderIcon = styled.div`
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 8px;
  background: var(--accent-color-third);
  color: var(--accent-color-primary);
`

export const HeaderText = styled.div`
  flex: 1;
  min-width: 0;
`

export const Title = styled.h1`
  margin: 0;
  font-family: var(--font-primary), serif;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-texts);
`

export const Subtitle = styled.p`
  margin: 6px 0 0;
  max-width: 46ch;
  font-size: 13px;
  line-height: 1.5;
  color: var(--color-texts-secondary);
`

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--accent-color-primary);
  background: var(--background-secondary);
  border: 1px solid var(--accent-color-third);
  border-radius: 999px;
  white-space: nowrap;
`

/* ---------- form / sections ---------- */

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 28px;
  margin-top: 24px;
`

export const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  border: 0;
  margin: 0;
  padding: 0;
  min-width: 0;
`

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`

export const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-family: var(--font-primary), serif;
  font-size: 16px;
  font-weight: 600;
  color: var(--color-texts);
`

export const StepNumber = styled.span`
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  font-family: var(--font-secondary), sans-serif;
  font-size: 11px;
  font-weight: 700;
  color: var(--background-primary);
  background: var(--accent-color-secondary);
  border-radius: 50%;
`

export const Hint = styled.span`
  font-size: 11px;
  font-style: italic;
  color: var(--alternative-color);
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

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

export const Label = styled.label`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--color-texts);

  svg {
    color: var(--accent-color-primary);
    flex-shrink: 0;
  }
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
  min-height: 96px;
  resize: vertical;
  line-height: 1.5;
`

export const ErrorText = styled.span`
  font-size: 12px;
  color: ${ERROR_COLOR};
`

/* ---------- itens artesanais ---------- */

export const ItemsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`

export const ItemCard = styled.div<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px;
  background: ${({ $active }) =>
    $active ? 'rgba(255, 224, 136, 0.18)' : 'var(--background-secondary)'};
  border: 1px solid ${({ $active }) => ($active ? 'var(--accent-color-third)' : 'transparent')};
  border-radius: 10px;
  transition:
    background 0.15s,
    border-color 0.15s;
`

export const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`

export const ItemName = styled.span`
  font-size: 13px;
  font-weight: 600;
  line-height: 1.3;
`

export const ItemPrice = styled.span`
  font-size: 11px;
  color: var(--color-texts-secondary);
`

export const Qty = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  padding: 6px 10px;
  font-size: 12px;
  color: var(--color-texts-secondary);
  background: var(--background-primary);
  border: 1px solid var(--background-secondary);
  border-radius: 6px;

  &:focus-within {
    border-color: var(--accent-color-secondary);
  }
`

export const QtyInput = styled.input`
  width: 32px;
  padding: 0;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  text-align: right;
  color: var(--color-texts);
  background: transparent;
  border: 0;
  outline: none;
  appearance: textfield;
  -moz-appearance: textfield;

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
`

/* ---------- entrega ---------- */

export const DeliveryGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`

export const DeliveryCard = styled.label<{ $active: boolean }>`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px;
  cursor: pointer;
  background: ${({ $active }) =>
    $active ? 'rgba(255, 224, 136, 0.18)' : 'var(--background-primary)'};
  border: 1px solid
    ${({ $active }) => ($active ? 'var(--accent-color-primary)' : 'var(--background-secondary)')};
  border-radius: 10px;
  transition:
    background 0.15s,
    border-color 0.15s;

  &:focus-within {
    box-shadow: 0 0 0 3px rgba(7, 29, 48, 0.12);
  }
`

export const Radio = styled.input`
  margin-top: 2px;
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  accent-color: var(--accent-color-secondary);
`

export const DeliveryBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`

export const DeliveryTop = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`

export const DeliveryTitle = styled.span`
  font-size: 13px;
  font-weight: 600;
`

export const Tag = styled.span`
  padding: 2px 8px;
  font-size: 10px;
  font-weight: 700;
  color: var(--accent-color-primary);
  background: var(--accent-color-third);
  border-radius: 999px;
`

export const DeliveryText = styled.span`
  font-size: 12px;
  line-height: 1.45;
  color: var(--color-texts-secondary);
`

/* ---------- rodapé ---------- */

export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 20px;
  border-top: 1px solid var(--background-secondary);

  @media (max-width: 520px) {
    flex-direction: column;
    align-items: stretch;
  }
`

export const Notice = styled.p`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  max-width: 34ch;
  font-size: 12px;
  line-height: 1.4;
  color: var(--color-texts-secondary);

  svg {
    flex-shrink: 0;
    color: var(--accent-color-primary);
  }
`

export const Submit = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 22px;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  color: var(--background-primary);
  background: var(--accent-color-secondary);
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  transition:
    opacity 0.15s,
    transform 0.1s;

  svg {
    color: var(--accent-color-third);
  }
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

export const Success = styled.p`
  margin: 0;
  padding: 12px 14px;
  font-size: 13px;
  color: var(--accent-color-primary);
  background: var(--accent-color-third);
  border-radius: 8px;
`
