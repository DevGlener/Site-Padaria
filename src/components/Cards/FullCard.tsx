'use client'

import * as React from 'react'
import styled from 'styled-components'
import Card from '@mui/material/Card'
import CardMedia from '@mui/material/CardMedia'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Collapse from '@mui/material/Collapse'
import Typography from '@mui/material/Typography'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

interface ExpandButtonProps {
  $expand: boolean
}

export default function RecipeReviewCard() {
  const [expanded, setExpanded] = React.useState(false)

  const handleExpandClick = () => {
    setExpanded((prev) => !prev)
  }

  return (
    <Card
      sx={{
        width: 374,
        minHeight: 500,
        height: 'auto',
        borderRadius: '12px',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <CardMedia
        component="img"
        height="256"
        image="/pao.png"
        alt="Croissant Tradicional Francês"
        sx={{ height: 256, objectFit: 'cover', flexShrink: 0 }}
      />

      <CardContent sx={{ flex: 1 }}>
        <CardBody>
          <div className="card-header-row">
            <h3 className="card-title">
              Croissant Tradicional <br /> Francês
            </h3>
            <span className="card-price">R$ 18,00</span>
          </div>

          <p className="card-description">
            Dezenas de lâminas amanteigadas, textura translúcida, aveludada e fragrância sedutora de
            caramelo.
          </p>
        </CardBody>
      </CardContent>

      <CardActions disableSpacing>
        <span className="card-weight">Unidade 95g</span>

        <ExpandButton
          type="button"
          $expand={expanded}
          onClick={handleExpandClick}
          aria-expanded={expanded}
          aria-label="ver detalhes"
        >
          <Typography variant="body2" component="span" className="expand-label">
            Ver detalhes
          </Typography>
          <ArrowForwardIcon fontSize="small" />
        </ExpandButton>
      </CardActions>

      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <CardContent>
          <Typography sx={{ marginBottom: 2 }}>
            Fermentação natural lenta e assado diariamente no forno de lastro.
          </Typography>
        </CardContent>
      </Collapse>
    </Card>
  )
}

const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  .card-header-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  .card-title {
    margin: 0;
    font-family: var(--font-play, serif);
    font-size: 22px;
    font-weight: 500;
    color: var(--color-texts);
    text-align: left;
  }

  .card-price {
    font-family: var(--font-play, serif);
    font-size: 22px;
    font-weight: 500;
    color: #7a6a16;
    white-space: nowrap;
  }

  .card-description {
    margin: 0;
    font-family: var(--font-plus, sans-serif);
    font-size: 14px;
    line-height: 1.5;
    color: var();
    text-align: left;
  }

  .card-weight {
    font-family: var(--font-plus);
    font-size: 50px;
    color: red;
  }
`

const ExpandButton = styled.button<ExpandButtonProps>`
  margin-left: auto;
  border: none;
  background: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 12px;
  color: inherit;
  font: inherit;

  .expand-label {
    font-family: var(--font-plus, sans-serif);
    font-size: 14px;
    font-weight: 600;
  }

  svg {
    transform: ${({ $expand }) => ($expand ? 'rotate(90deg)' : 'rotate(0deg)')};
    transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1);
  }
`
