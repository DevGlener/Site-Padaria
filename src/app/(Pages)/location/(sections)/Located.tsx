'use client'

import { Award, MapPin, Navigation } from 'lucide-react'
import dynamic from 'next/dynamic'

import styled from 'styled-components'

const Map = dynamic(() => import('@/components/Map'), {
  ssr: false
})

export default function Located() {
  return (
    <Container>
      <div className="container">
        <Texts>
          <h6 className="sub-tag-person">
            <MapPin size={20} color="#735C00" /> DESTINO GASTRONÔMICO
          </h6>
          <h2>Nossa Localização na Serra</h2>
          <div className="text-info">
            <p>
              Situada no coração histórico de Petrópolis, nossa casa convida para manhãs de <br />
              neblina suave, café passado na mesa e o cheiro inconfundível de brioches <br />
              dourando.
            </p>
            <p className="text-button">
              <Navigation size={20} color="#735C00" /> Abrir no Google Maps
            </p>
          </div>
        </Texts>
        <Section>
          <ImagesInfo>
            <div className="texts">
              <h6 className="sub-tag-person">AMBIENTE PRESERVADO</h6>
              <h2>
                Casarão do Século XIX com Varanda e Forno a <br />
                Lenha
              </h2>
              <p>
                Venha desfrutar de mesas externas sob araucárias e um balcão tradicional de <br />
                mármore e madeira nobre, ambientado com música instrumental e luz natural.
              </p>
            </div>
          </ImagesInfo>

          <Locations>
            <Map />
            <LocateInfo>
              <div className="hours-info">
                <Award size={20} color="#735C00" />
                <div className="texts-badge">
                  <h3>Estacionamento Próprio com Manobrista</h3>
                  <p>
                    Oferecemos serviço de manobrista gratuito para <br />
                    clientes no acesso lateral pelo portão de ferro <br />
                    trabalhado da Rua dos Ipês.
                    <br />
                  </p>
                </div>
              </div>
              <div className="hours-info">
                <Award size={20} color="#735C00" />
                <div className="texts-badge">
                  <h3>Acessibilidade Total & Pet Friendly</h3>
                  <p>
                    Rampas suaves para acesso ao salão principal e <br />
                    espaço garden aberto acolhedor para animais de <br />
                    estimação.
                  </p>
                </div>
              </div>
            </LocateInfo>
          </Locations>
        </Section>
      </div>
    </Container>
  )
}

export const Container = styled.div`
  background-color: var(--background-secondary);
  .container {
    padding: 80px 48px;
  }
  img {
    border-radius: 12px;
  }
`
export const Texts = styled.div`
  margin-bottom: 48px;

  .text-info {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }

  h2 {
    font-size: 40px;
    font-family: var(--font-primary);
    line-height: 48px;
    font-weight: 600;
    margin-bottom: 12px;
  }

  p {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 18px;
    font-family: var(--font-secondary);
    line-height: 28px;
    font-weight: 300;
    margin-bottom: 12px;
    color: var(--color-texts-secondary);
  }

  .text-button {
    padding: 10px 14px;
    background-color: var(--background-primary);
    border-radius: 50px;
    cursor: pointer;
  }
`
export const Section = styled.div`
  display: flex;
  justify-content: space-between;
`
export const ImagesInfo = styled.div`
  padding: 40px;
  position: relative;
  background-image: url('/ambiente.png');
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  border-radius: 12px;
  width: 678px;
  height: 586px;
  color: white;
  overflow: hidden;
  z-index: 1;

  .texts::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.55);
    z-index: 0;
  }

  .texts {
    margin-top: 350px;
  }

  .texts > * {
    position: relative;
    z-index: 1;
  }
  h2 {
    font-size: 28px;
    line-height: 36px;
    font-family: var(--font-primary);
    margin: 10px 0;
  }
  p {
    font-size: 14px;
    line-height: 22px;
    font-family: var(--font-secondary);
  }

  h6 {
    background-color: wheat;
    display: inline;
    padding: 4px 12px;
    border-radius: 50px;
  }
`
export const Locations = styled.div`
  width: fit-content;
`
export const LocateInfo = styled.div`
  .hours-info {
    display: flex;
    gap: 10px;
  }
  margin-top: 24px;
  background-color: var(--background-primary);
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;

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
