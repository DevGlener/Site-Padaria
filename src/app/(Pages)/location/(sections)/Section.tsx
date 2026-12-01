import { Camera, Earth } from 'lucide-react'
import styled from 'styled-components'

export default function Section() {
  return (
    <Container>
      <div className="group-cards">
        <ul>
          <li></li>
        </ul>
      </div>
      <div className="networks">
        <p>
          <Camera size={32} />
          Acompanhe nossas fornadas em tempo real <br />
          <span>
            Compartilhamos o cotidiano dos nossos padeiros, novidades sazonais e bastidores.
          </span>
        </p>
        <div>
          <a href="#">
            <Camera size={32} />
          </a>
          <a href="#">
            <Earth size={32} />
          </a>
        </div>
      </div>
    </Container>
  )
}

export const Container = styled.div`
  padding: 80px 48px;
  width: 100%;
  background-color: #f8f6f3;
  background-image:
    radial-gradient(circle at 85% 20%, rgba(250, 232, 190, 0.55) 0%, rgba(250, 232, 190, 0) 45%),
    radial-gradient(circle at 15% 80%, rgba(250, 232, 190, 0.45) 0%, rgba(250, 232, 190, 0) 40%);
`
