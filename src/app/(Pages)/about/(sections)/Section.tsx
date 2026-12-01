import Image from 'next/image'
import styled from 'styled-components'

export function Section() {
  return (
    <Container>
      <div className="container">
        <Texts>
          <h6 className="sub-tag-person">CAPÍTULO I • RAÍZES & OFÍCIO</h6>
          <h2>
            A paciência que transforma farinha,
            <br />
            água e sal em poesia diária.
          </h2>
          <p>
            A Pão de Serra nasceu do encantamento pelo silêncio matinal e pela alquimia da <br />
            fermentação espontânea. Nossos fundadores percorreram velhos moinhos de pedra da <br />
            Europa e os campos de trigo do sul brasileiro para resgatar a panificação em seu estado{' '}
            <br />
            mais nobre: lenta, honesta e livre de aditivos artificiais.
          </p>
          <p>
            Nosso levain matriz — carinhosamente batizado de &quot;Origem&quot; — é alimentado todos
            os <br />
            dias com água pura das nascentes da serra e farinhas de moagem artesanal. Ele guarda{' '}
            <br />a memória viva de três décadas de história, desenvolvendo uma acidez equilibrada,{' '}
            <br />
            miolo translúcido e crostas profundamente caramelizadas.
          </p>
          <div className="message-the-customer">
            <p>
              “O tempo não é um obstáculo que apressamos: <br />
              ele é nosso ingrediente mais valioso.”
              <br />
            </p>
            <span>— MESTRE PADEIRO CHEFE, PÃO DE SERRA</span>
          </div>
          <List>
            <li>
              <p>
                48h
                <br />
                <span> Fermentacao fria</span>
              </p>
            </li>
            <li>
              <p>
                48h
                <br />
                <span> Farinhas Nobres</span>
              </p>
            </li>
            <li>
              <p>
                30 Anos%
                <br />
                <span> Levain Preservado</span>
              </p>
            </li>
          </List>
        </Texts>

        <Image src={'/pao.png'} alt="imagem de pao" width={456} height={520} loading="eager" />
      </div>
    </Container>
  )
}

export const Container = styled.div`
  .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 64px;
    padding: 128px 48px;

    img {
      border-radius: 12px;
    }
  }
`
export const Texts = styled.div`
  h2 {
    font-family: var(--font-primary);
    color: var(--color-texts-secondary);
    font-size: 40px;
    line-height: 48px;
    font-weight: 600;
  }

  > p {
    font-family: var(--font-secondary);
    color: var(--color-texts-secondary);
    font-size: 16px;
    font-weight: 300;
    line-height: 26px;
    margin-top: 32px;
  }

  .message-the-customer {
    margin: 32px 0;
    background-color: var(--background-secondary);
    width: 664px;
    padding: 32px;
    border-left: 4px solid var(--accent-color-primary);
    border-radius: 12px;

    p {
      margin-bottom: 26px;
      font-size: 28px;
      font-family: var(--font-primary);
      font-weight: 600;
      line-height: 36px;
      color: var(--accent-color-secondary);
      font-style: italic;
    }

    > span {
      font-size: 12px;
      color: var(--accent-color-primary);
      font-family: var(--font-secondary);
    }
  }
`
export const List = styled.ul`
  display: flex;
  gap: 24px;
  margin: 32px 0;

  p {
    font-size: 28px;
    font-family: var(--font-primary);
    font-weight: 600;
    line-height: 26px;
    color: var(--color-texts);
  }
  span {
    font-size: 14px;
    font-weight: 300;
    color: var(--color-texts-secondary);
    font-family: var(--font-secondary);
  }
`
