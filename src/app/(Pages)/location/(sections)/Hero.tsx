import Button from '@/components/Button'
import Card, { SimpleCard } from '@/components/Cards/SimpleCard'
import { BadgeCheck, Clock, MoveDown, Phone } from 'lucide-react'
import styled from 'styled-components'

export default function Hero() {
  return (
    <Section>
      <div className="container">
        <Texts>
          <h6 className="sub-tag-person">ATENDIMENTO PERSONALIZADO</h6>
          <h1>
            Estamos aqui para
            <span>
              atender <br /> você
            </span>
          </h1>
          <p>
            Entre em contato conosco e descubra como podemos tornar seu dia ainda mais <br />
            especial, seja para reservar pães de fornada fresca, planejar mesas <br />
            comemorativas ou saborear nosso café na serra.
          </p>
          <Groups>
            <p>
              <Clock size={20} color="#735C00" />
              Respostas em até 2 horas
            </p>
            <p>
              <BadgeCheck size={20} color="#735C00" />
              Atendimento das 07h às 20h
            </p>
          </Groups>
        </Texts>
        <div />
        <ul>
          <li>
            <Card
              title="Telefone Fixo"
              icon={<Phone size={22} />}
              subTitle="LINHA DIRETA"
              information="(24) 2233-4455"
            >
              Linha direta com o salão e <br />
              balcão da cafeteria para <br />
              consultas de fornadas do dia.
              <br />
            </Card>
          </li>
          <li>
            <Card
              title="WhatsApp"
              icon={<Phone size={22} />}
              subTitle="AGILIDADE"
              information="(24) 99888-7766"
            >
              Pedidos rápidos, encomendas <br />
              de cestas matinais e tábuas <br />
              artesanais para eventos.
              <br />
            </Card>
          </li>
          <li>
            <Card title="Endereço" icon={<Phone size={22} />} subTitle="SERRA FLUMINENSE">
              Alameda das Hortênsias, 450 <br />
              Centro Histórico <br />
              Petrópolis — RJ, 25685-120
              <br />
              <Button type="button-Link">
                Ver mapa e rotas <MoveDown size={16} />
              </Button>
            </Card>
          </li>
          <li>
            <Card
              title="Funcionamento"
              icon={<Phone size={22} />}
              subTitle="BOAS-VINDAS"
              information={' • aberto hoje'}
            >
              *Segundas-feiras reservadas para <br />
              maturação e descanso térmico dos <br />
              fornos.
              <br />
            </Card>
          </li>
        </ul>
      </div>
    </Section>
  )
}

export const Section = styled.div`
  padding: 0 48px;
  width: 100%;
  background-color: #f8f6f3;
  background-image:
    radial-gradient(circle at 85% 20%, rgba(250, 232, 190, 0.55) 0%, rgba(250, 232, 190, 0) 45%),
    radial-gradient(circle at 15% 80%, rgba(250, 232, 190, 0.45) 0%, rgba(250, 232, 190, 0) 40%);

  ul {
    display: flex;
    gap: 24px;
  }

  ${SimpleCard} {
    padding: 32px;
    background-color: var(--background-primary);
  }
`

export const Texts = styled.div`
  padding: 96px 0;
  .sub-tag-person {
    background-color: var(--background-primary);
    border-radius: 50px;
    padding: 4px 16px;
    display: inline;
    margin-bottom: 16px;
  }
  h1 {
    font-family: var(--font-primary);
    color: var(--color-texts);
    font-size: 56px;
    line-height: 64px;
    font-weight: 600;
    letter-spacing: -1.12px;

    span {
      margin-left: 8px;
      color: var(--accent-color-primary);
      font-style: italic;
    }
  }

  p {
    font-family: var(--font-secondary);
    color: var(--color-texts-secondary);
    font-size: 18px;
    line-height: 30px;
    font-weight: 400;
  }
`
export const Groups = styled.div`
  margin-top: 32px;
  display: flex;
  align-items: center;
  gap: 32px;

  p {
    display: flex;
    align-items: center;
    gap: 8px;
  }
`
