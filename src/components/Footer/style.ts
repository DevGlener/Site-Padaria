import styled from 'styled-components'

export const Container = styled.footer`
  padding: 64px 0 48px;
  background-color: var(--accent-color-secondary);
  color: var(--background-primary);
  .container {
    padding: 0 48px;
  }
  .section-footer {
    display: flex;
    justify-content: space-between;
    margin-bottom: 64px;
  }
`
export const Copyright = styled.div`
  border-top: 1px solid var(--alternative-color);
  padding-top: 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .copy {
    font-family: var(--font-secondary);
    font-size: 14px;
    color: var(--alternative-color);
    line-height: 20px;
  }

  p {
    font-family: var(--font-secondary);
    color: var(--accent-color-third);
    line-height: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    font-size: 14px;
  }
`
