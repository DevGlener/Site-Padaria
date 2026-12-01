import Acordion from '@/components/Acordion/Acordion'
import styled from 'styled-components'

export default function Questions() {
  return (
    <Section>
      <h6 className="sub-tag-person">DÚVIDAS & ATENDIMENTO</h6>
      <h2>Tudo o que você precisa saber.</h2>
      <p>
        Respondemos às principais dúvidas para tornar sua experiência ainda <br />
        melhor.
      </p>
      <Acordion />
    </Section>
  )
}
export const Section = styled.section`
  text-align: center;
  background-color: var(--background-secondary);
  padding: 112px 0;
  text-align: center;

  .sub-tag-person {
    display: block;
  }

  h2 {
    font-family: var(--font-primary);
    color: var(--color-texts);
    font-size: 40px;
    line-height: 48px;
    font-weight: 600;
  }

  p {
    font-family: var(--font-secondary);
    color: var(--color-texts-secondary);
    font-size: 16px;
    line-height: 24px;
    font-weight: 500;
    margin: 16px 64px;
  }
`
