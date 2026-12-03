import ContactForm from '@/components/Forms/contacts'
import { Award, Minus } from 'lucide-react'
import styled from 'styled-components'

export default function Correspondence() {
  return (
    <Container>
      <div className="container">
        <Texts>
          <h6 className="sub-tag-person ">
            <Minus size={20} color="#735C00" /> CORRESPONDÊNCIA
          </h6>
          <h2>
            Envie-nos uma <br />
            mensagem
          </h2>
          <p>
            Dúvidas sobre os métodos de levain, intolerâncias a <br />
            glúten, encomendas de tortas rústicas ou eventos <br />
            fechados em nossa varanda histórica? Preencha os <br />
            campos e nossa equipe responderá com todo o <br />
            carinho.
          </p>
          <TagMessage>
            <p>
              “O tempo que dedicamos ao descanso da massa é o <br />
              mesmo zelo com que acolhemos cada cliente que <br />
              cruza nossas portas.”
            </p>
          </TagMessage>
          <Badge>
            <Award size={20} color="#735C00" />
            <div className="texts-badge">
              <h3>Eventos & Corporativo</h3>
              <p>
                Para coffee breaks executivos e casamentos na serra, <br />
                entre em contato com pelo menos 7 dias de <br />
                antecedência.
              </p>
            </div>
          </Badge>
        </Texts>

        <ContactForm />
      </div>
    </Container>
  )
}

export const Container = styled.div`
  background-color: var(--background-primary);
  margin: 80px 0;

  .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 48px;
  }
`
export const Texts = styled.div`
  h2 {
    font-family: var(--font-primary);
    font-size: 40px;
    color: var(--color-texts);
    line-height: 48px;
    font-weight: 600;
  }

  p {
    font-family: var(--font-secondary);
    color: var(--color-texts-secondary);
    font-weight: 300;
    font-size: 18px;
    line-height: 30px;
    margin: 24px 0;
  }
`

export const TagMessage = styled.div`
  padding: 0 28px;
  border-left: 2px solid var(--accent-color-primary);

  p {
    font-size: 18px;
    font-style: italic;
    line-height: 26px;
    font-family: var(--font-primary);
    color: var(--color-texts);
    font-weight: 500;
  }
`
export const Badge = styled.div`
  margin-top: 32px;
  background-color: var(--background-secondary);
  border-radius: 12px;
  padding: 24px 40px;
  display: flex;
  align-items: flex-start;
  gap: 16px;

  h3 {
    font-family: var(--font-secondary);
    font-size: 14px;
    color: var(--color-texts);
    line-height: 20px;
    font-weight: 600;
  }

  p {
    font-size: 14px;
    line-height: 22px;
    font-family: var(--font-secondary);
    color: var(--color-texts-secondary);
    font-weight: 500;
  }
`
