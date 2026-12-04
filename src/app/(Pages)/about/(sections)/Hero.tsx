import Image from 'next/image'
import styled from 'styled-components'

export default function Hero() {
  return (
    <Container>
      <div className="container">
        <Texts>
          <h6 className="sub-tag-person">DESDE 1994 • TRADIÇÃO GAÚCHA</h6>
          <h1>
            Uma história feita de
            <span>
              tradição e <br /> sabor.
            </span>
          </h1>
          <p>
            Nascemos no coração da serra com um compromisso inegociável: honrar a <br />
            paciência dos ciclos naturais, a pureza da terra e a comunhão em torno do pão <br />
            recém-saído do forno a lenha.
          </p>
        </Texts>
        <Image
          src={'/salao.png'}
          alt={'imagem do salao'}
          width={1184}
          height={580}
          loading="eager"
        />
      </div>
    </Container>
  )
}
export const Container = styled.section`
  background-color: var(--background-secondary);

  img {
    border-radius: 12px;
  }

  .container {
    padding: 96px 48px;
  }
`

export const Texts = styled.div`
  text-align: center;
  padding: 96px 0 48px 0;

  h1 {
    font-size: 56px;
    margin: 24px 0;
    font-family: var(--font-primary);
    line-height: 64px;
    letter-spacing: -1.12px;
    font-weight: 600;
    color: var(--color-texts);
  }
  span {
    color: var(--accent-color-primary);
    font-style: italic;
    font-weight: 400;
  }

  p {
    font-family: var(--font-secondary);
    font-size: 18px;
    color: var(--color-texts-secondary);
    line-height: 30px;
    font-weight: 300;
  }

  h6 {
    display: inline;
    padding: 6px 16px;
    background-color: var(--background-primary);
    border-radius: 50px;
  }
`
