import { MoveRight } from 'lucide-react'
import Link from 'next/link'
import styled from 'styled-components'

const Links = () => {
  return (
    <Container>
      <h2>Navegação</h2>
      <ul className="groups-links-footer">
        <li>
          <Link href={'/'}>
            <MoveRight size={18} color="#ffe088" />
            inicio
          </Link>
        </li>
        <li>
          <Link href={'/about'}>
            <MoveRight size={18} color="#ffe088" /> Sobre
          </Link>
        </li>
        <li>
          <Link href={'/product'}>
            <MoveRight size={18} color="#ffe088" />
            Produtos
          </Link>
        </li>
        <li>
          <Link href={'/location'}>
            <MoveRight size={18} color="#ffe088" />
            Contato
          </Link>
        </li>
      </ul>
    </Container>
  )
}

export default Links

export const Container = styled.div`
  h2 {
    font-family: var(--font-primary);
    font-size: 22px;
    font-weight: 500;
    color: var(--background-primary);
  }

  a {
    font-family: var(--font-secondary);
    line-height: 20px;
    gap: 8px;
    color: var(--alternative-color);
    display: flex;
    align-items: center;
  }
  .groups-links-footer {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 16px;
  }
`
