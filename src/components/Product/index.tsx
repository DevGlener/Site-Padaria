'use client'

import { useState } from 'react'
import { Menu } from '@/data/menu'
import { Products, Container, ListOptions, Options, CardProduct, BodyCard } from './style'
import Image from 'next/image'
import Button from '../Button'
import { Handbag } from 'lucide-react'

export default function Product() {
  const [selectedCategory, setSelectedCategory] = useState<string>('especiais')

  const filterProducts = Menu.filter((item) => item.category === selectedCategory)

  return (
    <Container>
      <ListOptions>
        <li>
          <Options
            $selected={selectedCategory === 'especiais'}
            onClick={() => setSelectedCategory('especiais')}
          >
            Especiais
          </Options>
        </li>
        <li>
          <Options
            $selected={selectedCategory === 'paes'}
            onClick={() => setSelectedCategory('paes')}
          >
            Paes
          </Options>
        </li>
        <li>
          <Options
            $selected={selectedCategory === 'salgados'}
            onClick={() => setSelectedCategory('salgados')}
          >
            Salgados
          </Options>
        </li>
        <li>
          <Options
            $selected={selectedCategory === 'doces'}
            onClick={() => setSelectedCategory('doces')}
          >
            Doces
          </Options>
        </li>
        <li>
          <Options
            $selected={selectedCategory === 'bolos'}
            onClick={() => setSelectedCategory('bolos')}
          >
            Bolos
          </Options>
        </li>
      </ListOptions>

      <Products>
        {filterProducts.map((item) => (
          <CardProduct key={item.id}>
            <Image src={item.image} width={374} alt={item.imageAlt} height={280} />
            <BodyCard>
              <h2>
                {item.name}
                <span> {item.priceFormatted}</span>
              </h2>
              <p>{item.description}</p>
              <Button type="button-primary">
                <Handbag size={20} color="#FFF" />
                Adicionar ao Pedido
              </Button>
            </BodyCard>
          </CardProduct>
        ))}
      </Products>
    </Container>
  )
}
