'use client'

import styled from '@emotion/styled'
import { C } from './colors'
import { Section, Badge, H2, Lead } from './shared'

const HeroBanner = styled.div`
  width: 100%;
  max-width: 860px;
  border-radius: 28px;
  padding: clamp(2rem, 5vw, 4rem);
  background: linear-gradient(135deg, ${C.pinkLight} 0%, ${C.lavenderLight} 100%);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.2rem;
  margin-bottom: 3.5rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    width: 260px; height: 260px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.25);
    right: -60px; bottom: -80px;
  }
  &::after {
    content: '';
    position: absolute;
    width: 160px; height: 160px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.18);
    right: 80px; top: -40px;
  }
`

const HeroTitle = styled.h1`
  font-size: clamp(2rem, 5vw, 3.2rem);
  font-weight: 900;
  color: ${C.text};
  line-height: 1.15;
  max-width: 520px;
`

const HeroSub = styled.p`
  font-size: 1.05rem;
  color: ${C.textMed};
  max-width: 420px;
  line-height: 1.6;
`

const HeroCTA = styled.a`
  display: inline-block;
  background: ${C.pinkDark};
  color: ${C.white};
  text-decoration: none;
  font-weight: 700;
  font-size: 0.95rem;
  padding: 0.75rem 2rem;
  border-radius: 24px;
  transition: filter 0.18s, transform 0.18s;
  position: relative; z-index: 1;
  &:hover { filter: brightness(1.08); transform: translateY(-2px); }
`

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));
  gap: 1.4rem;
  width: 100%;
  max-width: 1060px;
`

const ProductCard = styled.article`
  background: ${C.white};
  border-radius: 22px;
  padding: 1.6rem 1.2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.055);
  transition: transform 0.22s, box-shadow 0.22s;
  &:hover { transform: translateY(-7px); box-shadow: 0 10px 34px rgba(0, 0, 0, 0.1); }
`

const ProductCircle = styled.div`
  width: 90px; height: 90px;
  border-radius: 50%;
  margin-bottom: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 800;
  color: ${C.textMed};
  text-align: center;
  line-height: 1.25;
`

const PName = styled.h3`
  font-size: 1rem;
  font-weight: 700;
  color: ${C.text};
  margin-bottom: 0.3rem;
`

const PDesc = styled.p`
  font-size: 0.82rem;
  color: ${C.textLight};
  line-height: 1.48;
  flex: 1;
  margin-bottom: 0.85rem;
`

const PPrice = styled.strong`
  display: block;
  font-size: 1.28rem;
  font-weight: 900;
  color: ${C.text};
  margin-bottom: 0.9rem;
`

const AddBtn = styled.button`
  border: none;
  border-radius: 20px;
  padding: 0.5rem 1.4rem;
  font-size: 0.83rem;
  font-weight: 700;
  color: ${C.text};
  cursor: pointer;
  font-family: inherit;
  transition: filter 0.18s;
  &:hover { filter: brightness(0.92); }
`

const PRODUCTS = [
  { abbr: 'Paletas',  name: 'Paletas Artesanales',  desc: 'Sabores únicos elaborados a mano con ingredientes naturales',   price: '$35',  bg: C.pinkLight,     accent: C.pink },
  { abbr: 'Choco',   name: 'Chocolates Finos',      desc: 'Mezclas especiales de cacao belga y toppings premium',          price: '$120', bg: C.lavenderLight, accent: C.lavender },
  { abbr: 'Gomitas', name: 'Gomitas Gourmet',       desc: 'Formas personalizadas en sabores tropicales y clásicos',        price: '$55',  bg: C.mintLight,     accent: C.mint },
  { abbr: 'Cara',    name: 'Caramelos Artesanales', desc: 'Recetas tradicionales con un toque moderno y colorido',         price: '$40',  bg: C.yellowLight,   accent: C.yellow },
  { abbr: 'Mazapán', name: 'Mazapán Premium',       desc: 'Elaborado con almendras seleccionadas en figuras únicas',       price: '$65',  bg: C.peachLight,    accent: C.peach },
  { abbr: 'Trufas',  name: 'Trufas de Autor',       desc: 'Combinaciones exclusivas de sabores internacionales selectos',  price: '$95',  bg: C.skyLight,      accent: C.sky },
]

export default function ShopSection() {
  return (
    <Section id="tienda" style={{ background: C.bg }}>
      <Badge style={{ background: C.pinkLight }}>Tienda en Línea</Badge>
      <H2>Dulces que enamoran</H2>
      <Lead>Descubre nuestra colección artesanal, hecha con amor y los mejores ingredientes</Lead>

      <HeroBanner>
        <HeroTitle>Endulza cada momento especial</HeroTitle>
        <HeroSub>
          Creaciones artesanales únicas para bodas, cumpleaños, eventos corporativos y cualquier
          ocasión que merezca lo mejor.
        </HeroSub>
        <HeroCTA href="#propuesta">Haz tu pedido</HeroCTA>
      </HeroBanner>

      <ProductGrid>
        {PRODUCTS.map(p => (
          <ProductCard key={p.name}>
            <ProductCircle style={{ background: p.bg }}>{p.abbr}</ProductCircle>
            <PName>{p.name}</PName>
            <PDesc>{p.desc}</PDesc>
            <PPrice>{p.price}</PPrice>
            <AddBtn style={{ background: p.accent }}>Agregar al carrito</AddBtn>
          </ProductCard>
        ))}
      </ProductGrid>
    </Section>
  )
}
