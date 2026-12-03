'use client'

import { useForm } from 'react-hook-form'
import {
  Card,
  Header,
  HeaderIcon,
  HeaderText,
  Title,
  Subtitle,
  Badge,
  Form,
  Section,
  SectionHeader,
  SectionTitle,
  StepNumber,
  Hint,
  Grid,
  Field,
  Label,
  Input,
  Select,
  Textarea,
  ErrorText,
  ItemsGrid,
  ItemCard,
  ItemInfo,
  ItemName,
  ItemPrice,
  Qty,
  QtyInput,
  DeliveryGrid,
  DeliveryCard,
  Radio,
  DeliveryBody,
  DeliveryTop,
  DeliveryTitle,
  Tag,
  DeliveryText,
  Footer,
  Notice,
  Submit,
  Success
} from './style'

type Entrega = 'retirada' | 'entrega'

type FormValues = {
  nome: string
  telefone: string
  itens: Record<string, number>
  data: string
  janela: string
  entrega: Entrega
  instrucoes?: string
}

const ITENS = [
  { id: 'pao-rustico', nome: 'Pão da Serra Rústico', preco: 28 },
  { id: 'croissant', nome: 'Croissant Tradicional', preco: 18 },
  { id: 'baguette', nome: 'Baguette Tradition', preco: 16 },
  { id: 'torta', nome: 'Torta Frutas Vermelhas', preco: 85 },
  { id: 'eclair', nome: 'Éclair Chocolate Belga 70%', preco: 22 },
  { id: 'brioche', nome: 'Brioche Real de Canela', preco: 24 }
]

const JANELAS = [
  '08:00 às 10:00 (Fornada Matinal da Alvorada)',
  '10:00 às 12:00 (Fornada da Manhã)',
  '14:00 às 16:00 (Fornada da Tarde)'
]

const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

const maskTelefone = (value: string) => {
  const d = value.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

const today = () => new Date().toISOString().split('T')[0]

type IconProps = { size?: number; children: React.ReactNode }

const Icon = ({ size = 14, children }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
)

const UserIcon = () => (
  <Icon>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </Icon>
)
const PhoneIcon = () => (
  <Icon>
    <rect x="7" y="2" width="10" height="20" rx="2" />
    <path d="M11 18h2" />
  </Icon>
)
const CalendarIcon = () => (
  <Icon>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </Icon>
)
const ClockIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Icon>
)
const NoteIcon = () => (
  <Icon>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </Icon>
)
const ShieldIcon = () => (
  <Icon size={12}>
    <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z" />
    <path d="m9 12 2 2 4-4" />
  </Icon>
)
const BreadIcon = () => (
  <Icon size={18}>
    <path d="M5 11a4 4 0 0 1 1-7.9h12A4 4 0 0 1 19 11v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" />
  </Icon>
)
const InfoIcon = () => (
  <Icon size={16}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8h.01M11 12h1v4h1" />
  </Icon>
)
const SendIcon = () => (
  <Icon size={16}>
    <path d="M22 2 11 13" />
    <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
  </Icon>
)

export default function Orders() {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setError,
    clearErrors,
    watch,
    formState: { errors, isSubmitting, isSubmitSuccessful }
  } = useForm<FormValues>({
    defaultValues: {
      nome: '',
      telefone: '',
      itens: Object.fromEntries(ITENS.map((i) => [i.id, 0])),
      data: '',
      janela: JANELAS[0],
      entrega: 'retirada',
      instrucoes: ''
    }
  })

  const itens = watch('itens')
  const entrega = watch('entrega')

  const onSubmit = async (data: FormValues) => {
    const selecionados = ITENS.filter((i) => (data.itens[i.id] || 0) > 0).map((i) => ({
      ...i,
      quantidade: data.itens[i.id]
    }))

    if (selecionados.length === 0) {
      setError('root.itens', {
        type: 'manual',
        message: 'Selecione ao menos um item'
      })
      return
    }

    await new Promise((r) => setTimeout(r, 800))
    console.log({ ...data, itens: selecionados })
    reset()
  }

  return (
    <Card>
      <Header>
        <HeaderIcon>
          <BreadIcon />
        </HeaderIcon>
        <HeaderText>
          <Title>Detalhes da Sua Encomenda</Title>
          <Subtitle>
            Preencha os detalhes e nossa equipe preparará sua fornada com todo o cuidado artesanal.
          </Subtitle>
        </HeaderText>
        <Badge>
          <ShieldIcon />
          ATENDIMENTO SEGURO
        </Badge>
      </Header>

      <Form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Section>
          <SectionTitle>
            <StepNumber>1</StepNumber>
            Dados de Contato
          </SectionTitle>
          <Grid>
            <Field>
              <Label htmlFor="nome">
                <UserIcon /> Nome Completo
              </Label>
              <Input
                id="nome"
                placeholder="Ex: Clara Oliveira"
                aria-invalid={!!errors.nome}
                {...register('nome', {
                  required: 'Informe seu nome completo',
                  minLength: { value: 3, message: 'Nome muito curto' }
                })}
              />
              {errors.nome && <ErrorText>{errors.nome.message}</ErrorText>}
            </Field>

            <Field>
              <Label htmlFor="telefone">
                <PhoneIcon /> WhatsApp / Telefone
              </Label>
              <Input
                id="telefone"
                type="tel"
                inputMode="tel"
                placeholder="(24) 99999-0000"
                aria-invalid={!!errors.telefone}
                {...register('telefone', {
                  required: 'Informe seu WhatsApp',
                  validate: (v) => v.replace(/\D/g, '').length >= 10 || 'Telefone inválido',
                  onChange: (e) => setValue('telefone', maskTelefone(e.target.value))
                })}
              />
              {errors.telefone && <ErrorText>{errors.telefone.message}</ErrorText>}
            </Field>
          </Grid>
        </Section>

        <Section>
          <SectionHeader>
            <SectionTitle>
              <StepNumber>2</StepNumber>
              Seleção de Itens Artesanais
            </SectionTitle>
            <Hint>Selecione e ajuste a quantidade</Hint>
          </SectionHeader>

          <ItemsGrid>
            {ITENS.map((item) => (
              <ItemCard key={item.id} $active={(itens?.[item.id] || 0) > 0}>
                <ItemInfo>
                  <ItemName>{item.nome}</ItemName>
                  <ItemPrice>{brl(item.preco)}</ItemPrice>
                </ItemInfo>
                <Qty>
                  <QtyInput
                    type="number"
                    min={0}
                    max={99}
                    inputMode="numeric"
                    aria-label={`Quantidade de ${item.nome}`}
                    {...register(`itens.${item.id}`, {
                      valueAsNumber: true,
                      min: 0,
                      onChange: () => clearErrors('root.itens')
                    })}
                  />
                  un
                </Qty>
              </ItemCard>
            ))}
          </ItemsGrid>
          {errors.root?.itens && <ErrorText role="alert">{errors.root.itens.message}</ErrorText>}
        </Section>

        <Section>
          <SectionTitle>
            <StepNumber>3</StepNumber>
            Agendamento da Fornada
          </SectionTitle>
          <Grid>
            <Field>
              <Label htmlFor="data">
                <CalendarIcon /> Data Desejada
              </Label>
              <Input
                id="data"
                type="date"
                min={today()}
                aria-invalid={!!errors.data}
                {...register('data', {
                  required: 'Escolha a data desejada',
                  validate: (v) => v >= today() || 'Data no passado'
                })}
              />
              {errors.data && <ErrorText>{errors.data.message}</ErrorText>}
            </Field>

            <Field>
              <Label htmlFor="janela">
                <ClockIcon /> Janela da Fornada Preferencial
              </Label>
              <Select id="janela" {...register('janela', { required: true })}>
                {JANELAS.map((j) => (
                  <option key={j} value={j}>
                    {j}
                  </option>
                ))}
              </Select>
            </Field>
          </Grid>
        </Section>

        <Section as="fieldset">
          <SectionTitle as="legend" style={{ marginBottom: 16 }}>
            <StepNumber>4</StepNumber>
            Método de Entrega / Retirada
          </SectionTitle>
          <DeliveryGrid>
            <DeliveryCard $active={entrega === 'retirada'}>
              <Radio type="radio" value="retirada" {...register('entrega')} />
              <DeliveryBody>
                <DeliveryTop>
                  <DeliveryTitle>Retirada na Marcil Pão da Serra</DeliveryTitle>
                  <Tag>Grátis</Tag>
                </DeliveryTop>
                <DeliveryText>Avenida das Araucárias, 1420 — Bairro Nobre</DeliveryText>
              </DeliveryBody>
            </DeliveryCard>

            <DeliveryCard $active={entrega === 'entrega'}>
              <Radio type="radio" value="entrega" {...register('entrega')} />
              <DeliveryBody>
                <DeliveryTop>
                  <DeliveryTitle>Entrega Especial Climatizada</DeliveryTitle>
                  <Tag>+ R$ 15,00</Tag>
                </DeliveryTop>
                <DeliveryText>Envio seguro em embalagens térmicas para toda a região</DeliveryText>
              </DeliveryBody>
            </DeliveryCard>
          </DeliveryGrid>
        </Section>

        <Field>
          <Label htmlFor="instrucoes">
            <NoteIcon /> Instruções Especiais e Fatiamento Artesanal ou Presente
          </Label>
          <Textarea
            id="instrucoes"
            rows={3}
            placeholder="Ex: Por favor, fatiar o pão rústico em fatias médias, embalar os croissants individualmente para presente com fita amarrada..."
            {...register('instrucoes')}
          />
        </Field>

        {isSubmitSuccessful && (
          <Success role="status">
            Pedido enviado! Você receberá a confirmação pelo WhatsApp.
          </Success>
        )}

        <Footer>
          <Notice>
            <InfoIcon />
            Seu pedido será confirmado instantaneamente via WhatsApp pela nossa central
          </Notice>
          <Submit type="submit" disabled={isSubmitting}>
            <SendIcon />
            {isSubmitting ? 'Enviando...' : 'Confirmar e Enviar Pedido'}
          </Submit>
        </Footer>
      </Form>
    </Card>
  )
}
