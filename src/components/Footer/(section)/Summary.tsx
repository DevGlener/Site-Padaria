import Logo from '@/components/Logo'
import { Earth, Camera, Share2 } from 'lucide-react'
import styled from 'styled-components'

const Summary = () => {
  return (
    <Container>
      <Logo className="Logo" />
      <p>
        Tradição secular em fermentação <br />
        natural lenta, farinhas nobres e <br />
        confeitaria de autor. Uma experiência <br />
        gastronômica serena e autêntica.
      </p>
      <div className="icons">
        <a href="#" aria-label="Website">
          <Earth size={18} color="#ffe088" />
        </a>
        <a href="#" aria-label="Instagram">
          <Camera size={18} color="#ffe088" />
        </a>
        <a href="#" aria-label="Compartilhar">
          <Share2 size={18} color="#ffe088" />
        </a>
      </div>
    </Container>
  )
}

export default Summary

export const Container = styled.div`
  .Logo {
    font-size: 22px;
    font-family: var(--font-primary);
    color: var(--background-primary);
    span {
      color: var(--accent-color-third);
    }
  }

  p {
    margin: 16px 0;
    color: var(--alternative-color);
    line-height: 22px;
    font-size: 14px;
    font-family: var(--font-secondary);
  }

  .icons {
    display: flex;
    gap: 16px;
    align-items: center;

    a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 8px;
      border-radius: 50%;
      background-color: rgba(255, 255, 255, 0.1);
      cursor: pointer;
      transition: background-color 0.2s ease;

      &:hover {
        background-color: rgba(255, 255, 255, 0.2);
      }
    }
  }
`
