import Button from '@/components/Button'
import { ButtonLink } from '@/components/Button/style'
import Card, { SimpleCard } from '@/components/Cards/SimpleCard'
import { Camera, Earth, MoveDown, MoveRight, Phone } from 'lucide-react'
import styled from 'styled-components'

export default function CardsInfo() {
  return (
    <Container>
      <div className="container">
        <List>
          <li>
            <Card
              icon={<Phone size={20} color="#735C00" />}
              title="Telefone Fixo"
              subTitle="LINHA DIRETA"
              information="(24) 2233-4455"
            >
              Linha direta com o salão e <br />
              balcão da cafeteria para <br />
              consultas de fornadas do dia. <br />
            </Card>
          </li>
          <li>
            <Card
              icon={<Phone size={20} color="#735C00" />}
              title="WhatsApp"
              subTitle="AGILIDADE"
              information="(24) 99888-7766"
            >
              Pedidos rápidos, encomendas <br />
              de cestas matinais e tábuas <br />
              artesanais para eventos. <br />
            </Card>
          </li>
          <li>
            <Card
              icon={<Phone size={20} color="#735C00" />}
              title="Endereço"
              subTitle="SERRA FLUMINENSE"
            >
              Alameda das Hortênsias, 450 <br />
              Centro Histórico <br />
              Petrópolis — RJ, 25685-120 <br />
              <Button type="button-Link">
                Ver mapa e Rota <MoveDown size={20} color="#735C00" />
              </Button>
            </Card>
          </li>
          <li>
            <Card
              icon={<Phone size={20} color="#735C00" />}
              title="Telefone Fixo"
              subTitle="LINHA DIRETA"
              information="(24) 2233-4455"
            >
              Linha direta com o salão e <br />
              balcão da cafeteria para <br />
              consultas de fornadas do dia. <br />
            </Card>
          </li>
        </List>
        <Informations>
          <InfosText>
            <a href="#">
              <Camera size={20} color="#735C00" />
            </a>
            <p>
              Acompanhe nossas fornadas em tempo real
              <br />
              <span>
                Compartilhamos o cotidiano dos nossos padeiros, novidades sazonais e bastidores.
              </span>
            </p>
          </InfosText>

          <InfosIcons>
            <p>
              <a href="#">
                <Camera size={20} color="#735C00" />
              </a>
              @paodeserra.artesanal
            </p>
            <p>
              <a href="#">
                <Earth size={20} color="#735C00" />
              </a>
              Facebook
            </p>
          </InfosIcons>
        </Informations>
      </div>
    </Container>
  )
}

export const Container = styled.div`
  background-color: var(--background-secondary);

  .container {
    padding: 80px 48px;
  }
`

export const List = styled.ul`
  display: flex;
  justify-content: space-between;

  ${SimpleCard} {
    background-color: var(--background-primary);

    h3 {
      color: var(--accent-color-primary);
      font-size: 10px;
      font-family: var(--font-secondary);
      line-height: 14px;
    }

    small {
      background-color: var(--background-secondary);
      padding: 10px;
      width: fit-content;
      border-radius: 12px;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    h2 {
      font-family: var(--font-primary);
      font-size: 22px;
      line-height: 30px;
      color: var(--color-texts);
    }

    p {
      color: var(--color-texts-secondary);
      font-size: 14px;
      font-family: var(--font-secondary);
      line-height: 22px;
    }

    span {
      font-family: var(--font-primary);
      font-size: 20px;
      line-height: 30px;
      color: var(--color-texts);
    }
  }

  ${ButtonLink} {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 16px;
    color: var(--accent-color-primary);
  }
`

export const Informations = styled.div`
  border-radius: 12px;
  margin-top: 40px;
  background-color: var(--background-primary);
  width: 1184px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32px;
`

export const InfosText = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  p {
    font-size: 18px;
    font-family: var(--font-primary);
    font-weight: 28px;
    color: var(--color-texts);

    span {
      font-size: 14px;
      font-family: var(--font-secondary);
      font-weight: 20px;
      color: var(--color-texts-secondary);
    }
  }

  a {
    display: inline-flex;
    align-items: center;
    padding: 12px;
    justify-content: center;
    border-radius: 50%;
    background-color: var(--background-secondary);
  }
`

export const InfosIcons = styled.div`
  width: 382px;
  display: flex;
  align-items: center;
  gap: 12px;

  p {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    background-color: var(--background-secondary);
    font-family: var(--font-secondary);
    color: var(--color-texts);
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
    border-radius: 12px;
    cursor: pointer;

    a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background-color: var(--background-primary);
    }
  }
`
