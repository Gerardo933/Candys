import styled from '@emotion/styled'
import { C } from './colors'

export const Section = styled.section`
  padding: 7rem clamp(1.2rem, 4vw, 3.5rem) 5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Badge = styled.span`
  display: inline-block;
  color: ${C.textMed};
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.4px;
  padding: 0.3rem 0.9rem;
  border-radius: 20px;
  margin-bottom: 0.75rem;
`

export const H2 = styled.h2`
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 900;
  color: ${C.text};
  text-align: center;
  margin-bottom: 0.4rem;
  line-height: 1.2;
`

export const Lead = styled.p`
  font-size: 1.05rem;
  color: ${C.textMed};
  text-align: center;
  max-width: 540px;
  line-height: 1.65;
  margin-bottom: 3rem;
`
