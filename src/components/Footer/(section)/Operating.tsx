import { Mail, MapPin, MessageSquareText, Phone } from 'lucide-react'
import styled from 'styled-components'

const Operating = () => {
  return (
    <Container>
      <h2>Atendimento</h2>
      <p>
        <MapPin size={18} color="#ffe088" />
        Alameda das Araucárias, 1420 — <br />
        Bairro Nobre, Serra Gaúcha
      </p>
      <p>
        <Phone size={18} color="#ffe088" /> (54) 3286-9000
      </p>
      <p>
        <MessageSquareText size={18} color="#ffe088" /> WhatsApp: (54) 99123-4567
      </p>
      <p>
        <Mail size={18} color="#ffe088" />
        contato@paodeserra.com.br
      </p>
    </Container>
  )
}

export default Operating

export const Container = styled.div`
  h2 {
    font-family: var(--font-primary);
    font-size: 22px;
    font-weight: 500;
    color: var(--background-primary);
    margin-bottom: 16px;
  }
  p {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--alternative-color);
    font-family: var(--font-secondary);
    font-size: 14px;
    line-height: 20px;
    margin-bottom: 12px;
  }
`
