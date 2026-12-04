import styled from 'styled-components'
import { StyledButton } from '../Button/style'

type Props = {
  $selected: boolean
}

export const Container = styled.div`
  padding: 0 48px;
`

export const ListOptions = styled.ul`
  width: 570px;
  display: flex;
  justify-content: space-between;
  margin: 48px auto 56px auto;
`

export const Options = styled.div<Props>`
  background-color: ${({ $selected }) => ($selected ? 'var(--accent-color-secondary)' : 'var(--background-secondary)')};
  color: ${({ $selected }) => ($selected ? 'var(--background-primary)' : 'var(--color-texts-secondary)')};
  font-family: var(--font-secondary);
  font-weight: 600;
  padding: 8px 20px;
  border-radius: 50px;
  cursor: pointer;
  display: inline;
  width: fit-content;
`
export const Products = styled.div`
  margin-bottom: 64px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
`
export const CardProduct = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;

  img {
    border-top-left-radius: 12px;
    border-top-right-radius: 12px;
    display: block;
    width: 100%;
    height: 280px;
    object-fit: cover;
  }
`

export const BodyCard = styled.div`
  background-color: var(--background-secondary);
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 24px;

  h2 {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    font-size: 22px;
    line-height: 30px;
    color: var(--color-texts);
    font-weight: 600;
    font-family: var(--font-primary);
    gap: 8px;

    span {
      color: var(--accent-color-primary);
      font-style: italic;
      font-size: 24px;
      font-weight: 600;
      white-space: nowrap;
    }
  }

  p {
    margin: 8px 0 16px 0;
    font-size: 14px;
    line-height: 22px;
    color: var(--color-texts-secondary);
    font-weight: 400;
    font-family: var(--font-secondary);
  }

  button,
  ${StyledButton} {
    margin-top: auto;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    gap: 10px;
  }
`
