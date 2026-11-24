import Link from 'next/link'
import { Button, Nav } from './style'
import Image from 'next/image'

export default function Header() {
  return (
    <div className="container">
      <Nav>
        <Link href={'/'}>
          <Image src="/Logo.svg" alt="Foto da Logo " width={132} height={32} />
        </Link>
        <ul>
          <li>
            <Link href={'/'}>Inicio</Link>
          </li>
          <li>
            <Link href={'/about'}>Sobre Nos</Link>
          </li>
          <li>
            <Link href={'/product'}>Produtos</Link>
          </li>
          <li>
            <Link href={'/testimonials'}>Depoimentos</Link>
          </li>
          <li>
            <Link href={'/location'}>Localização</Link>
          </li>
        </ul>
        <Link href={'/order'}>
          <Button>Fazer Encomenda</Button>
        </Link>
      </Nav>
    </div>
  )
}
