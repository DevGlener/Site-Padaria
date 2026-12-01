import styled from 'styled-components'

export const Container = styled.header`
  a.active,
  a[aria-current='page'] {
    color: var(--accent-color-primary);
    font-weight: bold;
    font-size: 16px;
    /* border-bottom: 2px solid var(--accent-color-primary); */
  }
  .container {
    margin: 24px auto;
    padding: 0 48px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  ul {
    display: flex;
    gap: 32px;
  }
  a {
    color: var(--color-links);
    font-family: var(--font-secondary);
    font-size: 14px;
    line-height: 20px;
    font-weight: 600;
  }
`
