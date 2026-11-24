import styled from 'styled-components'

export const Hero = styled.div`
  background-color: var(--background);
  display: flex;
  gap: 24px;
  justify-content: space-between;
  padding: 24px 64px 0 64px;
`
export const InfoTexts = styled.div`
  h6 {
    display: inline;
    font-family: var(--font-secondary);
    font-size: 12px;
    font-weight: 600;
    line-height: 16px;
    color: var(--color-highlight);
    padding: 6px 14px;
    border-radius: 50px;
    border: none;
    background-color: var(--color-tag-highlight);
  }
  h1 {
    font-size: 54px;
    font-family: var(--font-primary);
    color: var(--color-highlight);
    line-height: 68px;
    font-weight: 600;
    margin: 16px 0;
  }

  p {
    font-size: 18px;
    font-family: var(--font-secondary);
    color: var(--color-highlight);
    line-height: 28px;
    margin: 16px 0;
    color: var(--color-text-highlight);
  }
`
export const Stars = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  span {
  }

  p {
    font-family: var(--font-secondary);
    font-size: 14px;
    color: var(--color-text-highlight);
  }
`
export const ButtonsHeroo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`
