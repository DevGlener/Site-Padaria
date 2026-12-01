import Button from '@/components/Button'
import { Clock2, Flower2, Minus, MoveRight, ShieldCog } from 'lucide-react'
import Image from 'next/image'
import styled from 'styled-components'

export default function Hero() {
  return (
    <Section>
      <div className="container">
        <Texts>
          <h6 className="sub-tag-person">
            <Minus size={12} color="#735C00" />
            TRADIÇÃO, SABOR E QUALIDADE
          </h6>
          <h1>
            O verdadeiro sabor da <br />
            <span>tradição</span>, feito com <br />
            carinho.
          </h1>
          <p>
            Descubra uma experiência única em panificação artesanal, com <br />
            ingredientes selecionados, receitas especiais e o cuidado de quem <br />
            ama fazer bem.
          </p>
          <Buttons>
            <Button type="button-primary">
              Conheca Nossos Produtos <MoveRight size={15} color="#ffff" />
            </Button>
            <Button type="button-Link">Faca seu pedido</Button>
          </Buttons>
          <GroupCards>
            <div className="content-card">
              <h2>
                <Clock2 size={20} color="#735c00" /> 36h
              </h2>
              <h3>Fermentacao Lenta</h3>
              <p>Sabor & digestibilidade</p>
            </div>
            <div className="content-card">
              <h2>
                <Flower2 size={20} color="#735c00" /> 100%
              </h2>
              <h3>LEVAIN NATURAL</h3>
              <p>Cultura viva cultivada</p>
            </div>
            <div className="content-card">
              <h2>
                <ShieldCog size={20} color="#735c00" />
                0%
              </h2>
              <h3>CONSERVANTES</h3>
              <p>Puro & artesanal</p>
            </div>
          </GroupCards>
        </Texts>
        <Image src="/pao.png" alt="imagem do pao" width={560} height={540} />
      </div>
    </Section>
  )
}

export const Section = styled.section`
  margin: 96px 0;
  > .container {
    display: flex;
    justify-content: space-between;
    padding: 0 48px;
    align-items: center;

    img {
      border-radius: 12px;
    }
  }
`

export const Texts = styled.div`
  h1 {
    font-family: var(--font-primary);
    font-weight: 600;
    font-size: 56px;
    line-height: 64px;
    color: var(--color-texts);
  }

  > p {
    margin: 24px 0 40px 0;
    font-family: var(--font-secondary);
    font-size: 18px;
    line-height: 29px;
    font-weight: 500;
    color: var(--color-texts-secondary);
  }

  span {
    font-family: var(--font-primary);
    font-weight: 100;
    font-style: italic;
    font-size: 56px;
    line-height: 64px;
    color: var(--accent-color-primary);
  }
`

export const Buttons = styled.div`
  display: flex;
  align-items: center;
  column-gap: 16px;
`
export const GroupCards = styled.div`
  width: 560px;
  margin-top: 48px;
  display: flex;
  justify-content: space-between;
  background-color: var(--background-secondary);
  border: none;
  border-radius: 16px;
  padding: 24px;

  .content-card {
    h2 {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 4px;
      font-family: var(--font-primary);
      color: var(--color-texts);
      font-size: 22px;
      line-height: 30px;
      font-weight: bold;
    }
  }
  h3 {
    font-family: var(--font-secondary);
    font-size: 12px;
    line-height: 14px;
    font-weight: 600;
    color: var(--color-texts);
  }
  p {
    font-family: var(--font-secondary);
    font-size: 12px;
    line-height: 14px;
    font-weight: 500;
    color: var(--alternative-color);
  }
`
