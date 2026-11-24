import styled from 'styled-components'

export const Nav = styled.nav`
  background-color: var(--background);
  display: flex;
  justify-content: space-between;
  padding: 26px 64px;
  align-items: center;
  border-bottom: 1px solid var(--color-border);

  ul {
    display: flex;
    gap: 24px;
    align-items: center;
  }

  a {
    font-family: var(--font-secondary);
    color: var(--color-text-highlight);
    font-weight: 600;
    line-height: 20px;
    font-size: 14px;
  }
`
export const Button = styled.button`
  background-color: var(--color-highlight);
  color: var(--color-text-white);
  padding: 8px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-family: var(--font-secondary);
  font-weight: 600;
  line-height: 20px;
  font-size: 14px;
`
