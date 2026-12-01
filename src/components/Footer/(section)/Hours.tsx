import styled from 'styled-components'

const Hours = () => {
  return (
    <Container>
      <h2>Horários</h2>
      <p>
        Terça a Domingo
        <br />
        <span>07h às 20h</span>
      </p>
      <p>
        Feriados
        <br />
        <span>08h às 18h</span>
      </p>
      <h3>Segunda-feira</h3>
      <span>Fechado para produção técnica</span>
    </Container>
  )
}

export default Hours

export const Container = styled.div`
  h2 {
    font-family: var(--font-primary);
    font-size: 22px;
    font-weight: 500;
    color: var(--background-primary);
    margin-bottom: 16px;
  }
  p {
    color: var(--background-primary);
    font-family: var(--font-secondary);
    font-size: 14px;
    line-height: 20px;
    margin-bottom: 12px;
  }

  h3 {
    color: var(--accent-color-third);
    line-height: 20px;
    font-size: 14px;
    font-family: var(--font-secondary);
    font-weight: 500;
  }

  span {
    color: var(--alternative-color);
    font-family: var(--font-secondary);
    font-size: 14px;
    line-height: 20px;
  }
`
