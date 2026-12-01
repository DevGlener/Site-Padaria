import Button from '@/components/Button'
import { Minus } from 'lucide-react'
import Image from 'next/image'

import styled from 'styled-components'

export default function Essence() {
  return (
    <Section>
      <div className="container">
        <Image src="/ambiente.png" alt="imagem de um ambiente" width="560" height="560" />
        <Texts>
          <h6 className="sub-tag-person">
            <Minus size={12} color="#735C00" /> NOSSA ESSÊNCIA
          </h6>
          <h2>
            Mais que uma padaria, uma <br />
            <span>tradição de sabores.</span>
          </h2>
          <p>
            Nas montanhas da Serra Gaúcha, o tempo ganha outro ritmo. Nossa <br />
            padaria nasceu do respeito absoluto aos processos ancestrais da <br />
            panificação clássica europeia. Aqui, o trigo nobre encontra a água límpida <br />e nosso
            fermento natural vivo, carinhosamente alimentado todos os dias <br />
            há mais de uma década.
          </p>
          <p>
            Cada filão descansa em mantas de linho cru durante até 36 horas. Na <br />
            tranquilidade da madrugada, os fornos de pedra transformam a paciência <br />
            em cascas caramelizadas, estaladiças e douradas, guardando um miolo
            <br />
            úmido de aroma terroso e reconfortante.
          </p>
          <h5>
            “O pão perfeito não pede pressa. Ele exige memória, <br />
            temperatura precisa e reverência aos elementos simples <br />
            da terra.”
          </h5>
          <h6 className="sub-tag-person">
            <Minus size={12} color="#735C00" />
            MESTRE PADEIRO DA CASA
          </h6>
          <Button type="button-primary">Conheca nossa Historia</Button>
        </Texts>
      </div>
    </Section>
  )
}

export const Section = styled.section`
  background-color: var(--background-secondary);

  .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    column-gap: 64px;
    padding: 112px 48px;
    img {
      border-radius: 12px;
    }
  }
`
export const Texts = styled.div`
  h2 {
    font-family: var(--font-primary);
    font-weight: 600;
    font-size: 40px;
    line-height: 48px;
    color: var(--color-texts);
    margin-bottom: 14px;
  }

  span {
    font-family: var(--font-primary);
    font-weight: 100;
    font-style: italic;
    font-size: 40px;
    line-height: 48px;
    color: var(--accent-color-primary);
  }

  > p {
    margin: 10px 0 0 0;
    font-family: var(--font-secondary);
    font-size: 16px;
    line-height: 26px;
    font-weight: 300;
    color: var(--color-texts-secondary);
  }

  h5 {
    margin-top: 40px;
    font-family: var(--font-primary);
    font-style: italic;
    font-size: 22px;
    line-height: 30px;
    font-weight: 500;
    color: var(--accent-color-secondary);
  }
  > h6 {
    margin: 8px 0 32px 0;
    letter-spacing: 1.1;
  }
`
