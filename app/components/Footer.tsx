'use client'

import styled from '@emotion/styled'
import { C } from './colors'

const Foot = styled.footer`
  background: ${C.text};
  color: rgba(255, 255, 255, 0.55);
  text-align: center;
  padding: 2rem;
  font-size: 0.83rem;
  line-height: 1.8;
`

export default function Footer() {
  return (
    <Foot>
      <p>CandyHop &copy; 2026 &mdash; Dulces artesanales hechos con amor</p>
      <p>hola@candyhop.mx &nbsp;&bull;&nbsp; Ciudad de México</p>
    </Foot>
  )
}
