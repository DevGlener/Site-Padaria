import styled from 'styled-components'

import Product from '@/components/Product'
import { Coffee } from 'lucide-react'

export default function Hero() {
  return (
    <Section>
      <div className="container">
        <Texts>
          <h6 className="sub-tag-person">CARDÁPIO • BOULANGERIE • PATISSERIE</h6>
          <h1>
            Nossos <span>produtos</span>
          </h1>
          <p>Sabores especiais preparados com cuidado para transformar seus momentos.</p>
        </Texts>
        <Product />
        <TagInfo>
          <a href="#">
            <Coffee size={20} color="#735c00" />
          </a>
          <p>
            "A farinha nobre, a água pura e o tempo são os únicos ingredientes indispensáveis para a
            nossa arte." <br />
            <span>— MESTRE PADEIRO BERNARDO ROSSI</span>
          </p>
        </TagInfo>
      </div>
    </Section>
  )
}

export const Section = styled.div``

export const Texts = styled.div`
  text-align: center;
  margin: 96px auto;

  .sub-tag-person {
    display: block;
  }

  h1 {
    font-size: 40px;
    line-height: 48px;
    color: var(--color-texts);
    font-weight: 600;
    font-family: var(--font-primary);
    margin-bottom: 34px;

    span {
      color: var(--accent-color-primary);
      font-style: italic;
    }
  }

  p {
    font-size: 18px;
    line-height: 28px;
    color: var(--color-texts-secondary);
    font-weight: 400;
    font-family: var(--font-secondary);
  }
`
export const TagInfo = styled.div`
  width: 896px;
  margin: 0 auto 96px auto;
  padding: 32px 138px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 24px;
  background-color: var(--background-secondary);

  p {
    font-size: 22px;
    line-height: 30px;
    color: var(--color-texts);
    font-weight: 300;
    font-family: var(--font-primary);
    font-style: italic;

    span {
      color: var(--color-texts-secondary);
      font-family: var(--font-secondary);
      font-style: normal;
      font-size: 11px;
      font-weight: 400;
      line-height: 14px;
    }
  }

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    border-radius: 50%;
    background-color: #ffdf8860;
    cursor: pointer;
    transition: background-color 0.2s ease;

    &:hover {
      background-color: rgba(255, 255, 255, 0.2);
    }
  }
`
