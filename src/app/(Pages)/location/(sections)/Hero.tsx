import { BadgeCheck, Clock } from 'lucide-react'
import styled from 'styled-components'

export default function Hero() {
  return (
    <Container>
      <div className="container">
        <Texts>
          <h6 className="sub-tag-person">ATENDIMENTO PERSONALIZADO</h6>
          <h1>
            Estamos aqui para
            <span>
              atender <br />
              voce
            </span>
          </h1>
          <p>
            Entre em contato conosco e descubra como podemos tornar seu dia ainda mais <br />
            especial, seja para reservar pães de fornada fresca, planejar mesas <br />
            comemorativas ou saborear nosso café na serra. <br />
          </p>
        </Texts>
        <Infos>
          <p>
            <Clock size={20} color="#735C00" /> Respostas em ate duas horas
          </p>
          <br />
          <p>
            <BadgeCheck size={20} color="#735C00" />
            Atendimentos das 07h as 20h
          </p>
          <br />
        </Infos>
      </div>
    </Container>
  )
}

export const Container = styled.div`
  background-color: var(--background-secondary);
  padding-top: 96px;

  .container {
    padding: 0 48px;
  }
`
export const Infos = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  p {
    display: flex;
    align-items: center;
    gap: 10px;

    font-size: 14px;
    line-height: 20px;
    color: var(--color-texts-secondary);
    font-family: var(--font-secondary);
    font-weight: 400;
  }
`
export const Texts = styled.div`
  h1 {
    font-size: 56px;
    font-weight: 600;
    font-family: var(--font-primary);
    line-height: 64px;
    letter-spacing: -1.12px;
    color: var(--color-texts);
    margin-top: 16px;

    span {
      margin-left: 12px;
      color: var(--accent-color-primary);
      font-weight: 600;
      font-style: italic;
    }
  }
  h6 {
    display: inline;
    padding: 4px 16px;
    background-color: var(--background-primary);
    border-radius: 50px;
  }
  p {
    margin: 24px 0 32px 0;
    font-size: 18px;
    line-height: 28px;
    color: var(--color-texts-secondary);
    font-family: var(--font-secondary);
    font-weight: 400;
  }
`
