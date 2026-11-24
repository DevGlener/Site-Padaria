'use client'

import Image from 'next/image'

import { ButtonsHeroo, Hero, InfoTexts, Stars } from './style'
import { ArrowRight, Croissant, Star } from 'lucide-react'
import Button from '@/components/Button'

export default function Home() {
  return (
    <div className="container">
      <Hero>
        <InfoTexts>
          <h6> PANIFICAÇÃO ARTESANAL DA MANTIQUEIRA • FERME NTAÇÃO NATURAL 48H</h6>
          <h1>
            O verdadeiro sabor do pão <br />
            feito sem pressa no alto da <br />
            serra
          </h1>
          <p>
            Farinhas puras moídas em pedra, água cristalina da montanha e <br />
            levain ancestral cultivado há mais de 10 anos. Fornadas diárias <br />
            quentinhas a 1.628m de altitude em Campos do Jordão.
          </p>
          <ButtonsHeroo>
            <Button type="highlight-button">Ver Cardapio & Produtos</Button>
            <Button type="normal-button">
              Fazer Encomenda Online <ArrowRight width={12} height={12} />
            </Button>
          </ButtonsHeroo>
          <Stars>
            <div>
              <Star width={16} hanging={16} fill="#53433d" color="#53433d" />
              <Star width={16} hanging={16} fill="#53433d" color="#53433d" />
              <Star width={16} hanging={16} fill="#53433d" color="#53433d" />
              <Star width={16} hanging={16} fill="#53433d" color="#53433d" />
              <Star width={16} hanging={16} fill="#53433d" color="#53433d" />
            </div>
            <p>
              <span>4.9/5</span>.0 por mais de 1.400 clientes e viajantes da serra
            </p>
          </Stars>
        </InfoTexts>

        <div>
          <Image src="/Bancada.png" alt="Foto da Bancada" width={466} height={372} />
          <div>
            <Croissant />
            <p>
              FORNADAS DIARIAS
              <br />
              07:30 & 15:30
            </p>
            <p>Quentinho</p>
          </div>
        </div>
      </Hero>
    </div>
  )
}
