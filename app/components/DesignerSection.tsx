'use client'

import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { C } from './colors'
import { Section, Badge, H2, Lead } from './shared'

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-14px); }
`

const DLayout = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 4rem;
  max-width: 860px;
  width: 100%;
  align-items: center;
  @media (max-width: 680px) {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
  }
`

const Avatar = styled.div`
  width: 220px; height: 220px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${C.pink} 0%, ${C.lavender} 100%);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.92);
  letter-spacing: -2px;
  box-shadow: 0 14px 50px rgba(200, 150, 200, 0.35);
  animation: ${float} 4.5s ease-in-out infinite;
`

const DName = styled.h3`
  font-size: 2rem;
  font-weight: 900;
  color: ${C.text};
  margin-bottom: 0.6rem;
`

const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1.5rem;
  @media (max-width: 680px) { justify-content: center; }
`

const SmallTag = styled.span`
  font-size: 0.74rem;
  font-weight: 700;
  color: ${C.textMed};
  padding: 0.28rem 0.75rem;
  border-radius: 14px;
  letter-spacing: 0.3px;
`

const StatsRow = styled.div`
  display: flex;
  gap: 2.5rem;
  @media (max-width: 680px) { justify-content: center; }
`

const StatBox = styled.div`
  display: flex;
  flex-direction: column;
`

const StatN = styled.span`
  font-size: 2.2rem;
  font-weight: 900;
  color: ${C.pinkDark};
  line-height: 1;
`

const StatL = styled.span`
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: ${C.textLight};
  margin-top: 0.2rem;
`

const SPECIALTIES = [
  { label: 'Paletas',               bg: C.pinkLight },
  { label: 'Chocolates',            bg: C.lavenderLight },
  { label: 'Gomitas',               bg: C.mintLight },
  { label: 'Trufas',                bg: C.yellowLight },
  { label: 'Mazapanes',             bg: C.peachLight },
  { label: 'Diseños personalizados', bg: C.skyLight },
]

const STATS = [
  { n: '8+',    l: 'Años de exp.' },
  { n: '500+',  l: 'Productos' },
  { n: '1.2k+', l: 'Clientes felices' },
]

export default function DesignerSection() {
  return (
    <Section id="disenadora" style={{ background: C.white }}>
      <Badge style={{ background: C.lavenderLight }}>La Creadora</Badge>
      <H2>Conoce al diseñador</H2>
      <Lead>Pasión, creatividad y amor en cada dulce creación</Lead>

      <DLayout>
        <Avatar>SM</Avatar>
        <div>
          <DName>Ramirez Martinez Yahir</DName>
          <TagRow>
            {SPECIALTIES.map(s => (
              <SmallTag key={s.label} style={{ background: s.bg }}>{s.label}</SmallTag>
            ))}
          </TagRow>
          <StatsRow>
            {STATS.map(s => (
              <StatBox key={s.l}>
                <StatN>{s.n}</StatN>
                <StatL>{s.l}</StatL>
              </StatBox>
            ))}
          </StatsRow>
        </div>
      </DLayout>
    </Section>
  )
}
