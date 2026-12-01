import Card, { SimpleCard } from '@/components/Cards/SimpleCard'
import { BadgeCheck, Flame, Hourglass, Leaf } from 'lucide-react'
import styled from 'styled-components'

export default function Foundations() {
  return (
    <Container>
      <div className="container">
        <Texts>
          <h6 className="sub-tag-person"> FILOSOFIA DE OFÍCIO</h6>
          <h2>Nossos pilares fundamentais</h2>
          <p>
            Três princípios sagrados que regem cada amanhecer de nossa produção, guiando
            <br />
            nossas mãos desde a primeira mistura até a crocância da crosta final.
          </p>
        </Texts>
        <ul>
          <li>
            <Card
              icon={<Leaf color="#735C00" />}
              title="Qualidade dos Ingredientes"
              subTitle="01 • ORIGEM"
            >
              Farinhas puras de moagem integral e semi- <br />
              integral não branqueadas quimicamente, <br />
              manteiga de terroir de alta gordura e água <br />
              mineral cristalina filtrada diretamente do <br />
              maciço da serra.
              <br />
              <span>
                <BadgeCheck size={20} color="#735C00" />
                Sem aditivos ou conservantes químicos
              </span>
            </Card>
          </li>
          <li>
            <Card
              icon={<Hourglass color="#735C00" />}
              title="Tradição e Cuidado"
              subTitle="02 • TEMPO"
            >
              Fermentação ultralenta de até 48 horas sob
              <br />
              temperatura controlada. Modelagem
              <br />
              manual uma a uma em cestos de vime
              <br />
              (bannetons) e fornadas diárias
              <br />
              rigorosamente escalonadas.
              <br />
              <span>
                <BadgeCheck size={20} color="#735C00" />
                Digestibilidade incomparável
              </span>
            </Card>
          </li>
          <li>
            <Card
              icon={<Flame color="#735C00" />}
              title="Paixão pela Panificação"
              subTitle="03 • ESPÍRITO"
            >
              Cada fornada é tratada como celebração
              <br />
              sensorial. O estalo dourado da casca
              <br />
              quente, o aroma que invade o salão e a<br />
              hospitalidade calorosa para enriquecer o<br />
              momento sagrado da sua mesa.
              <br />
              <span>
                <BadgeCheck size={20} color="#735C00" />
                Experiência acolhedora e afetiva
              </span>
            </Card>
          </li>
        </ul>
      </div>
    </Container>
  )
}

export const Container = styled.section`
  background-color: var(--background-secondary);

  .container {
    padding: 128px 48px;
    text-align: center;
  }

  ul {
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
  }

  ${SimpleCard} {
    h2 {
      font-family: var(--font-primary);
      font-size: 22px;
      line-height: 30px;
      color: var(--color-texts);
      margin: 4px 0 16px 0;
    }

    h3 {
      color: var(--accent-color-primary);
      font-family: var(--font-secondary);
      font-size: 10px;
      margin-top: 32px;
    }

    p {
      font-family: var(--font-secondary);
      line-height: 22px;
      font-size: 14px;
      font-weight: 300;
    }

    margin-top: 64px;
    padding: 40px;
    height: fit-content;
    background-color: var(--background-primary);
    border-radius: 12px;
    width: 374px;

    small {
      background-color: var(--background-secondary);
      width: fit-content;
      padding: 20px;
      border-radius: 50%;
      svg {
        width: 22px;
        height: auto;
      }
    }
  }
  span {
    margin-top: 52px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
`
export const Texts = styled.div`
  text-align: center;
  .sub-tag-person {
    display: block;
  }

  h2 {
    font-size: 40px;
    line-height: 48px;
    font-weight: 600;
    font-family: var(--font-primary);
    color: var(--color-texts);
    margin-bottom: 26px;
  }

  p {
    font-family: var(--font-secondary);
    color: var(--color-texts-secondary);
    font-size: 16px;
    line-height: 24px;
    font-weight: 300;
  }
`
