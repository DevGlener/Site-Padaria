import Orders from '@/components/Forms/orders'
import styled from 'styled-components'

export default function NewOrder() {
  return (
    <Section>
      <div className="container">
        <Texts>
          <h6 className="sub-tag-person">ENCOMENDAS • ENTREGA EXPRESSA</h6>
          <h1>
            Faça seu <span>pedido</span>
          </h1>
          <p>Escolha seus produtos favoritos e envie seu pedido de maneira simples e rápida.</p>
        </Texts>
        <Orders />
      </div>
    </Section>
  )
}

export const Section = styled.div`
  background-color: var(--background-secondary);
  padding: 112px 0;
`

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
