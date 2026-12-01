import { ReactNode } from 'react'
import styled from 'styled-components'

type CardProps = {
  children?: ReactNode
  className?: string
  title?: string
  subTitle?: string
  icon?: ReactNode
  information?: string | ReactNode
}

const Card = ({ children, className, icon, title, subTitle, information }: CardProps) => {
  return (
    <SimpleCard className={className}>
      {icon && <small>{icon}</small>}
      {subTitle && <h3>{subTitle}</h3>}
      {title && <h2>{title}</h2>}
      {children && <p>{children}</p>}
      {information && <span>{information}</span>}
    </SimpleCard>
  )
}
export default Card

export const SimpleCard = styled.div`
  background-color: var(--background);
  width: 270px;
  height: 264px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-radius: 12px;
  text-align: start;

  h2 {
    font-family: var(--font-secondary);
    color: var(--color-highlight);
    font-weight: 600;
    font-size: 20px;
    line-height: 28px;
  }
  p {
    font-family: var(--font-secondary);
    color: var(--color-highlight);

    font-size: 14px;
  }
`
