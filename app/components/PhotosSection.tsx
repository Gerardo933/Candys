'use client'

import Image from 'next/image'
import styled from '@emotion/styled'
import { C } from './colors'
import { Section, Badge, H2, Lead } from './shared'
import imgA from '../images/a.jpg'
import imgB from '../images/b.jpg'
import imgC from '../images/c.jpg'
import imgD from '../images/d.jpg'
import imgE from '../images/e.jpg'
import imgF from '../images/f.jpg'

const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 185px;
  gap: 1rem;
  max-width: 860px;
  width: 100%;
  @media (max-width: 580px) {
    grid-template-columns: repeat(2, 1fr);
    grid-auto-rows: 140px;
  }
`

const BentoItem = styled.div<{ cs?: number }>`
  border-radius: 18px;
  grid-column: span ${p => p.cs ?? 1};
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.22s, box-shadow 0.22s;
  &:hover {
    transform: scale(1.025);
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.12);
  }
  &:hover [data-overlay] { opacity: 1; }
`

const BentoOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(61, 32, 48, 0.55) 0%, transparent 55%);
  display: flex;
  align-items: flex-end;
  padding: 1rem 1.1rem;
  opacity: 0;
  transition: opacity 0.22s;
  z-index: 1;
`

const BentoText = styled.span`
  color: white;
  font-size: 0.88rem;
  font-weight: 700;
`

const PHOTOS = [
  { label: 'Arreglo de Cumpleaños',  src: imgA, cs: 2 },
  { label: 'Chocolates Artesanales', src: imgB, cs: 1 },
  { label: 'Paletas Especiales',     src: imgC, cs: 1 },
  { label: 'Caja Sorpresa',          src: imgD, cs: 1 },
  { label: 'Trufas Gourmet',         src: imgE, cs: 2 },
  { label: 'Mazapanes Premium',      src: imgF, cs: 1 },
]

export default function PhotosSection() {
  return (
    <Section id="productos" style={{ background: C.bg }}>
      <Badge style={{ background: C.mintLight }}>Galería</Badge>
      <H2>Nuestros Productos</H2>
      <Lead>Una mirada a nuestras creaciones más especiales</Lead>

      <BentoGrid>
        {PHOTOS.map(ph => (
          <BentoItem key={ph.label} cs={ph.cs}>
            <Image
              src={ph.src}
              alt={ph.label}
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 580px) 50vw, 33vw"
            />
            <BentoOverlay data-overlay="true">
              <BentoText>{ph.label}</BentoText>
            </BentoOverlay>
          </BentoItem>
        ))}
      </BentoGrid>
    </Section>
  )
}
