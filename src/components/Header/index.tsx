'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { Container } from './style'
import Button from '../Button'
import Logo from '../Logo'

const Header = () => {
  const pathname = usePathname()
  return (
    <Container>
      <div className="container">
        <Link href={'/'}>
          <Logo />
        </Link>
        <nav>
          <ul>
            <li>
              <Link
                href={'/'}
                aria-current={pathname === '/' ? 'page' : undefined}
                className={pathname === '/' ? 'active' : ''}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                aria-current={pathname === '/about' ? 'page' : undefined}
                className={pathname === '/about' ? 'active' : ''}
              >
                Sobre
              </Link>
            </li>
            <li>
              <Link
                href={'/product'}
                aria-current={pathname === '/product' ? 'page' : undefined}
                className={pathname === '/product' ? 'active' : ''}
              >
                Produtos
              </Link>
            </li>
            <li>
              <Link
                href={'/location'}
                aria-current={pathname === '/location' ? 'page' : undefined}
                className={pathname === '/location' ? 'active' : ''}
              >
                Localizacao
              </Link>
            </li>
          </ul>
        </nav>
        <Button type="button-primary">Faca seu Pedido</Button>
      </div>
    </Container>
  )
}

export default Header
