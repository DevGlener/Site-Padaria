import styled from 'styled-components'

type Logo = {
  className?: string
}

export default function Logo({ className }: Logo) {
  return (
    <Logotipo className={className}>
      Pao de Serra <br />
      <span>PADARIA ARTESANAL & CAFE</span>
    </Logotipo>
  )
}

export const Logotipo = styled.p`
  display: inline;
  font-family: var(--font-primary);
  color: var(--color-texts);
  font-weight: 500;
  font-size: 22px;
  line-height: 12px;
  span {
    font-family: var(--font-secondary);
    color: var(--accent-color-primary);
    line-height: 14px;
    font-size: 12px;
    font-weight: 500;
  }
`
