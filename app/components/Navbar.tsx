'use client'

import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { useState } from 'react'
import { C } from './colors'

const slideDown = keyframes`
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
`

const Nav = styled.nav`
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  height: 68px;
  background: rgba(253, 240, 245, 0.95);
  backdrop-filter: blur(14px);
  border-bottom: 2px solid ${C.pinkLight};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 clamp(1rem, 4vw, 3rem);
  box-shadow: 0 2px 24px rgba(232, 121, 155, 0.12);
`

const LogoBtn = styled.button`
  background: none;
  border: none;
  font-size: 1.65rem;
  font-weight: 900;
  color: ${C.pinkDark};
  cursor: pointer;
  letter-spacing: -0.5px;
  line-height: 1;
  font-family: inherit;
  span { color: ${C.lavenderDark}; }
`

const NavLinks = styled.div`
  display: flex;
  gap: 0.2rem;
  @media (max-width: 720px) { display: none; }
`

const NavA = styled.a`
  text-decoration: none;
  color: ${C.textMed};
  font-weight: 600;
  font-size: 0.88rem;
  padding: 0.44rem 0.88rem;
  border-radius: 20px;
  transition: background 0.18s, color 0.18s;
  &:hover { background: ${C.pinkLight}; color: ${C.text}; }
`

const Hamburger = styled.button`
  display: none;
  background: none;
  border: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  padding: 4px;
  @media (max-width: 720px) { display: flex; }
`

const HBar = styled.span`
  display: block;
  width: 24px;
  height: 2.5px;
  border-radius: 2px;
  background: ${C.pinkDark};
`

const MobileMenu = styled.div`
  position: fixed;
  top: 68px; left: 0; right: 0;
  z-index: 999;
  background: rgba(253, 240, 245, 0.98);
  backdrop-filter: blur(14px);
  border-bottom: 2px solid ${C.pinkLight};
  display: flex;
  flex-direction: column;
  padding: 1rem 1.5rem;
  gap: 0.4rem;
  box-shadow: 0 8px 32px rgba(232, 121, 155, 0.12);
  animation: ${slideDown} 0.2s ease;
`

const MobileA = styled.a`
  text-decoration: none;
  color: ${C.textMed};
  font-weight: 600;
  font-size: 1rem;
  padding: 0.6rem 0.8rem;
  border-radius: 12px;
  transition: background 0.18s;
  &:hover { background: ${C.pinkLight}; }
`

const LINKS = [
  { label: 'Tienda',     href: '#tienda' },
  { label: 'Diseñadora', href: '#disenadora' },
  { label: 'Productos',  href: '#productos' },
  { label: 'Videos',     href: '#videos' },
  { label: 'Propuesta',  href: '#propuesta' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <Nav>
        <LogoBtn onClick={() => { close(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          Candy<span>Hop</span>
        </LogoBtn>

        <NavLinks>
          {LINKS.map(l => <NavA key={l.href} href={l.href}>{l.label}</NavA>)}
        </NavLinks>

        <Hamburger onClick={() => setOpen(v => !v)} aria-label="Menú">
          <HBar /><HBar /><HBar />
        </Hamburger>
      </Nav>

      {open && (
        <MobileMenu>
          {LINKS.map(l => (
            <MobileA key={l.href} href={l.href} onClick={close}>{l.label}</MobileA>
          ))}
        </MobileMenu>
      )}
    </>
  )
}
