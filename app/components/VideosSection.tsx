'use client'

import styled from '@emotion/styled'
import { C } from './colors'
import { Section, Badge, H2, Lead } from './shared'

const VGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.4rem;
  max-width: 860px;
  width: 100%;
  @media (max-width: 580px) { grid-template-columns: 1fr; }
`

const VCard = styled.article`
  background: ${C.white};
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.055);
  transition: transform 0.22s, box-shadow 0.22s;
  &:hover { transform: translateY(-5px); box-shadow: 0 10px 32px rgba(0, 0, 0, 0.1); }
`

const VThumb = styled.div`
  width: 100%;
  aspect-ratio: 16 / 9;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  &:hover [data-play] { transform: scale(1.14); }
`

const PlayBtn = styled.div`
  width: 56px; height: 56px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.18);
  transition: transform 0.2s;
`

const PlayArrow = styled.div`
  width: 0; height: 0;
  border-style: solid;
  border-width: 9px 0 9px 16px;
  border-color: transparent transparent transparent ${C.textMed};
  margin-left: 4px;
`

const VInfo = styled.div`
  padding: 0.9rem 1.1rem;
`

const VTitle = styled.h4`
  font-size: 0.93rem;
  font-weight: 700;
  color: ${C.text};
  margin-bottom: 0.2rem;
  line-height: 1.3;
`

const VDur = styled.span`
  font-size: 0.76rem;
  color: ${C.textLight};
`

const VIDEOS = [
  { title: 'Elaboración de Paletas Artesanales', dur: '3:24', bg: `linear-gradient(135deg, ${C.pinkLight}, ${C.pink})` },
  { title: 'Proceso de Temperado de Chocolate',  dur: '5:10', bg: `linear-gradient(135deg, ${C.lavenderLight}, ${C.lavender})` },
  { title: 'Creación de Gomitas en Molde',       dur: '2:45', bg: `linear-gradient(135deg, ${C.mintLight}, ${C.mint})` },
  { title: 'Diseño de Arreglos Especiales',      dur: '4:30', bg: `linear-gradient(135deg, ${C.yellowLight}, ${C.yellow})` },
]

export default function VideosSection() {
  return (
    <Section id="videos" style={{ background: C.white }}>
      <Badge style={{ background: C.yellowLight }}>Detrás de Cámara</Badge>
      <H2>Nuestros Procesos</H2>
      <Lead>Conoce cómo elaboramos cada uno de nuestros productos artesanales</Lead>

      <VGrid>
        {VIDEOS.map(v => (
          <VCard key={v.title}>
            <VThumb style={{ background: v.bg }}>
              <PlayBtn data-play="true"><PlayArrow /></PlayBtn>
            </VThumb>
            <VInfo>
              <VTitle>{v.title}</VTitle>
              <VDur>{v.dur}</VDur>
            </VInfo>
          </VCard>
        ))}
      </VGrid>
    </Section>
  )
}
