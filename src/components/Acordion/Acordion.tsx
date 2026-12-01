'use client'

import * as React from 'react'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import Typography from '@mui/material/Typography'

import { Plus } from 'lucide-react'
import { AcordionStyled } from './style'

export default function AccordionExpandDefault() {
  const id = React.useId()
  return (
    <AcordionStyled>
      <Accordion className="styledPerson">
        <AccordionSummary
          className="summary"

          expandIcon={<Plus size={20} color={'#735C00'} />}
          aria-controls={`${id}-panel1-content`}
          id={`${id}-panel1-header`}
        >
          <Typography component="span" className="FAQ">
            <span>1.</span> Quais são os horários de funcionamento?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography className="ResponseFAQ">
            Atendemos de segunda a sexta, das 9h às 18h, e aos sábados, das 9h às 13h.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion className="styledPerson">
        <AccordionSummary
          className="summary"
          expandIcon={<Plus size={20} color={'#735C00'} />}
          aria-controls={`${id}-panel2-content`}
          id={`${id}-panel2-header`}
        >
          <Typography component="span" className="FAQ">
            <span>2.</span> Como posso realizar um pedido?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography className="ResponseFAQ">
            Você pode fazer seu pedido diretamente pelo nosso site, WhatsApp ou presencialmente na
            loja.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion className="styledPerson">
        <AccordionSummary
          className="summary"
          expandIcon={<Plus size={20} color={'#735C00'} />}
          aria-controls={`${id}-panel2-content`}
          id={`${id}-panel2-header`}
        >
          <Typography component="span" className="FAQ">
            <span>3.</span> Quais produtos estão disponíveis?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography className="ResponseFAQ">
            Confira nosso catálogo completo disponível aqui no site ou fale com nossa equipe para
            ver a disponibilidade atual.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion className="styledPerson">
        <AccordionSummary
          className="summary"
          expandIcon={<Plus size={20} color={'#735C00'} />}
          aria-controls={`${id}-panel2-content`}
          id={`${id}-panel2-header`}
        >
          <Typography component="span" className="FAQ">
            <span>4.</span> Vocês trabalham com encomendas?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography className="ResponseFAQ">
            Sim! Aceitamos encomendas sob consulta de prazo e disponibilidade.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion className="styledPerson">
        <AccordionSummary
          className="summary"
          expandIcon={<Plus size={20} color={'#735C00'} />}
          aria-controls={`${id}-panel2-content`}
          id={`${id}-panel2-header`}
        >
          <Typography component="span" className="FAQ">
            <span>5.</span> Quais são as formas de pagamento?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography className="ResponseFAQ">
            Aceitamos Pix, cartões de crédito e débito, além de pagamento em dinheiro.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion className="styledPerson">
        <AccordionSummary
          className="summary"
          expandIcon={<Plus size={20} color={'#735C00'} />}
          aria-controls={`${id}-panel2-content`}
          id={`${id}-panel2-header`}
        >
          <Typography component="span" className="FAQ">
            <span>6.</span> Vocês realizam entregas?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography className="ResponseFAQ">
            Sim, realizamos entregas para toda a região. Consulte o prazo e o valor do frete no
            fechamento do pedido.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </AcordionStyled>
  )
}
