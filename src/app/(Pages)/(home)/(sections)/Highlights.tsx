'use client '

import Button from '@/components/Button'
import { StyledButton } from '@/components/Button/style'
import FullCard from '@/components/Cards/FullCard'
import { Minus, UtensilsCrossed } from 'lucide-react'

import styled from 'styled-components'

export default function Highlights() {
  return (
    <Section>
      <div className="container">
        <Texts>
          <h6 className="sub-tag-person">
            <Minus size={32} /> FORNADAS DO DIA <Minus size={32} />
          </h6>
          <h2>
            Criações <span>artesanais</span> em destaque
          </h2>
          <p>
            Farinhas orgânicas certificadas, manteiga francesa e fermentação biológica paciente. O{' '}
            <br />
            ápice do paladar matinal.
          </p>
        </Texts>
        <ul>
          <li>
            <FullCard />
          </li>
          <li>
            <FullCard />
          </li>
          <li>
            <FullCard />
          </li>
        </ul>
      </div>
      <Button type="button-primary">
        Ver Todos os Produtos <UtensilsCrossed size={20} color="#ffe088" />
      </Button>
    </Section>
  )
}

export const Section = styled.div`
  margin: 112px auto;

  .container {
    padding: 0 48px;
    text-align: center;
  }

  ul {
    margin: 56px 0;
    display: flex;
    gap: 20px;
  }

  > ${StyledButton} {
    margin: 0 auto;
  }
`

export const Texts = styled.div`
  display: flex;
  flex-direction: column;

  h2 {
    font-size: 40px;
    font-family: var(--font-primary);
    color: var(--color-texts);
    font-weight: 600;
    line-height: 48px;
    letter-spacing: -1px;
  }

  span {
    font-size: 40px;
    font-family: var(--font-primary);
    color: var(--accent-color-primary);
    font-weight: 300;
    font-style: italic;
    line-height: 48px;
    letter-spacing: -1px;
  }

  .sub-tag-person {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0;
  }
  p {
    margin: 12px 0;
    color: var(--color-texts-secondary);
    font-size: 16px;
    line-height: 24px;
    font-family: var(--font-secondary);
  }
`
