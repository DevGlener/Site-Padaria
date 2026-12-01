import styled from 'styled-components'

export const AcordionStyled = styled.div`
  width: 800px;
  margin: 112px auto;
  display: flex;
  flex-direction: column;
  gap: 16px;

  .styledPerson {
    box-shadow: none;
    margin: 0;
    padding: 0;
    border-radius: 12px;
    text-align: left;
  }

  ::before {
    display: none;
  }

  .FAQ {
    color: var(--color-texts-secondary);
    font-family: var(--font-primary);
    font-size: 22px;
    font-weight: 500;
    line-height: 30px;
    letter-spacing: 0cap.22px;
  }
  .ResponseFAQ {
    color: var(--color-texts-secondary);
    font-family: var(--font-primary);
    font-size: 22px;
    font-weight: 500;
    line-height: 30px;
    letter-spacing: 0cap.22px;
    margin-left: 12px;
  }
  span {
    color: var(--accent-color-primary);
    font-family: var(--font-primary);
    font-size: 22px;
    font-weight: 500;
    line-height: 30px;
    letter-spacing: 0cap.22px;
  }

  .summary {
    height: 72px;
  }
`
