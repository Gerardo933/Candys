'use client'

import styled from '@emotion/styled'
import { C } from './colors'
import { Section, Badge, H2, Lead } from './shared'

const PLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  max-width: 880px;
  width: 100%;
  @media (max-width: 700px) { grid-template-columns: 1fr; }
`

const PTxt = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
`

const PH3 = styled.h3`
  font-size: 1.7rem;
  font-weight: 900;
  color: ${C.text};
  line-height: 1.3;
`

const PP = styled.p`
  font-size: 0.96rem;
  color: ${C.textMed};
  line-height: 1.72;
`

const BList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
`

const BItem = styled.li`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  font-size: 0.93rem;
  color: ${C.textMed};
`

const Dot = styled.span`
  width: 9px; height: 9px;
  border-radius: 50%;
  flex-shrink: 0;
`

const FormBox = styled.form`
  background: ${C.white};
  border-radius: 24px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  box-shadow: 0 4px 34px rgba(200, 150, 200, 0.18);
`

const fieldBase = `
  width: 100%;
  padding: 0.74rem 1.1rem;
  border-radius: 12px;
  border: 2px solid ${C.pinkLight};
  background: ${C.bg};
  font-size: 0.93rem;
  color: ${C.text};
  outline: none;
  font-family: inherit;
  transition: border-color 0.18s;
  &:focus { border-color: ${C.pink}; }
  &::placeholder { color: ${C.textLight}; }
`

const FInput = styled.input`${fieldBase}`

const FTextarea = styled.textarea`
  ${fieldBase}
  resize: vertical;
  min-height: 96px;
`

const FSend = styled.button`
  background: linear-gradient(135deg, ${C.pink} 0%, ${C.lavender} 100%);
  border: none;
  border-radius: 20px;
  padding: 0.88rem;
  font-size: 0.97rem;
  font-weight: 700;
  color: ${C.text};
  cursor: pointer;
  font-family: inherit;
  transition: filter 0.2s, transform 0.2s;
  &:hover { filter: brightness(1.06); transform: translateY(-2px); }
  &:active { transform: translateY(0); }
`

const BENEFITS = [
  { text: 'Ingredientes 100% naturales y de calidad', dot: C.pink },
  { text: 'Diseños completamente personalizados',     dot: C.lavender },
  { text: 'Envíos a toda la república mexicana',      dot: C.mint },
  { text: 'Empaque premium para regalo',              dot: C.peach },
  { text: 'Producción artesanal bajo pedido',         dot: C.sky },
]

export default function ProposalSection() {
  return (
    <Section id="propuesta" style={{ background: C.bg }}>
      <Badge style={{ background: C.peachLight }}>Trabajemos Juntos</Badge>
      <H2>Nuestra Propuesta</H2>
      <Lead>Creemos algo increíble para tu evento o negocio</Lead>

      <PLayout>
        <PTxt>
          <PH3>Dulces personalizados para cada ocasión especial</PH3>
          <PP>
            Ofrecemos soluciones de dulces artesanales para bodas, cumpleaños, eventos corporativos
            y más. Cada proyecto es único y lo tratamos con la misma pasión y dedicación que
            ponemos en cada dulce que elaboramos.
          </PP>
          <BList>
            {BENEFITS.map(b => (
              <BItem key={b.text}>
                <Dot style={{ background: b.dot }} />
                {b.text}
              </BItem>
            ))}
          </BList>
        </PTxt>

        <FormBox onSubmit={e => e.preventDefault()}>
          <FInput placeholder="Tu nombre completo"  type="text"  />
          <FInput placeholder="Correo electrónico"  type="email" />
          <FInput placeholder="Número de teléfono"  type="tel"   />
          <FInput placeholder="Tipo de evento"      type="text"  />
          <FTextarea placeholder="Cuéntanos sobre tu evento o pedido especial..." />
          <FSend type="submit">Enviar propuesta</FSend>
        </FormBox>
      </PLayout>
    </Section>
  )
}
