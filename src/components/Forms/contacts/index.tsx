'use client'

import { useForm } from 'react-hook-form'
import {
  Card,
  Form,
  Field,
  FieldFull,
  Label,
  Required,
  Input,
  Select,
  Textarea,
  Footer,
  ConsentWrap,
  Consent,
  Checkbox,
  Submit,
  ErrorText,
  Success
} from './style'

type FormValues = {
  nome: string
  email: string
  telefone?: string
  assunto: string
  mensagem: string
  aceite: boolean
}

const ASSUNTOS = [
  { value: 'duvida', label: 'Dúvida' },
  { value: 'orcamento', label: 'Orçamento' },
  { value: 'encomenda', label: 'Encomenda' },
  { value: 'outro', label: 'Outro' }
]

const maskTelefone = (value: string) => {
  const d = value.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

function SendIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
    </svg>
  )
}

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting, isSubmitSuccessful }
  } = useForm<FormValues>({
    defaultValues: {
      nome: '',
      email: '',
      telefone: '',
      assunto: '',
      mensagem: '',
      aceite: false
    }
  })

  const onSubmit = async (data: FormValues) => {
    // Troque pelo seu endpoint (ex.: /api/contato)
    await new Promise((r) => setTimeout(r, 800))
    console.log(data)
    reset()
  }

  return (
    <Card>
      <Form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Field>
          <Label htmlFor="nome">
            Nome completo <Required>*</Required>
          </Label>
          <Input
            id="nome"
            placeholder="Seu nome e sobrenome"
            aria-invalid={!!errors.nome}
            {...register('nome', {
              required: 'Informe seu nome completo',
              minLength: { value: 3, message: 'Nome muito curto' }
            })}
          />
          {errors.nome && <ErrorText>{errors.nome.message}</ErrorText>}
        </Field>

        <Field>
          <Label htmlFor="email">
            E-mail <Required>*</Required>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="exemplo@dominio.com.br"
            aria-invalid={!!errors.email}
            {...register('email', {
              required: 'Informe seu e-mail',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'E-mail inválido'
              }
            })}
          />
          {errors.email && <ErrorText>{errors.email.message}</ErrorText>}
        </Field>

        <Field>
          <Label htmlFor="telefone">Telefone / WhatsApp</Label>
          <Input
            id="telefone"
            type="tel"
            inputMode="tel"
            placeholder="(24) 90000-0000"
            aria-invalid={!!errors.telefone}
            {...register('telefone', {
              validate: (v) => !v || v.replace(/\D/g, '').length >= 10 || 'Telefone inválido',
              onChange: (e) => setValue('telefone', maskTelefone(e.target.value))
            })}
          />
          {errors.telefone && <ErrorText>{errors.telefone.message}</ErrorText>}
        </Field>

        <Field>
          <Label htmlFor="assunto">
            Assunto <Required>*</Required>
          </Label>
          <Select
            id="assunto"
            aria-invalid={!!errors.assunto}
            {...register('assunto', { required: 'Selecione um assunto' })}
          >
            <option value="" disabled>
              Selecione um tópico
            </option>
            {ASSUNTOS.map((a) => (
              <option key={a.value} value={a.value}>
                {a.label}
              </option>
            ))}
          </Select>
          {errors.assunto && <ErrorText>{errors.assunto.message}</ErrorText>}
        </Field>

        <FieldFull>
          <Label htmlFor="mensagem">
            Mensagem <Required>*</Required>
          </Label>
          <Textarea
            id="mensagem"
            rows={5}
            placeholder="Como podemos ajudar você hoje? Descreva os pães, datas ou detalhes de sua solicitação..."
            aria-invalid={!!errors.mensagem}
            {...register('mensagem', {
              required: 'Escreva sua mensagem',
              minLength: { value: 10, message: 'Mínimo de 10 caracteres' }
            })}
          />
          {errors.mensagem && <ErrorText>{errors.mensagem.message}</ErrorText>}
        </FieldFull>

        <Footer>
          <ConsentWrap>
            <Consent>
              <Checkbox
                type="checkbox"
                {...register('aceite', {
                  required: 'É necessário concordar para enviar'
                })}
              />
              <span>Concordo com o tratamento dos meus dados para este contato.</span>
            </Consent>
            {errors.aceite && <ErrorText>{errors.aceite.message}</ErrorText>}
          </ConsentWrap>

          <Submit type="submit" disabled={isSubmitting}>
            <span>{isSubmitting ? 'Enviando...' : 'Enviar mensagem'}</span>
            <SendIcon />
          </Submit>
        </Footer>

        {isSubmitSuccessful && <Success role="status">Mensagem enviada com sucesso!</Success>}
      </Form>
    </Card>
  )
}
