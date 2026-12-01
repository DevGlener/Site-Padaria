import { Leaf } from 'lucide-react'
import Hours from './(section)/Hours'
import Links from './(section)/Links'
import Operating from './(section)/Operating'
import Summary from './(section)/Summary'

import { Container, Copyright } from './style'

const Footer = () => {
  return (
    <Container>
      <div className="container">
        <div className="section-footer">
          <Summary />
          <Links />
          <Hours />
          <Operating />
        </div>
        <Copyright>
          <p className="copy">
            &copy; {new Date().getFullYear()} Pão de Serra Padaria Artesanal &amp; Café. Todos os
            direitos reservados.
          </p>
          <p>
            <Leaf size={18} color="#ffe088" /> Fermentação Natural • Puro Afeto
          </p>
        </Copyright>
      </div>
    </Container>
  )
}

export default Footer
