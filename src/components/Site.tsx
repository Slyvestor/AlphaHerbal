import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Leaf, Menu, X, ArrowUpRight, Facebook, MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../lib/catalog'

const nav = [
  ['About', '/about'], ['Shop', '/shop'], ['Ingredients', '/ingredients'], ['Conditions', '/conditions'], ['Become an Agent', '/agents'], ['Contact', '/contact'],
]
export const LOGO_SRC = '/assets/logo.webp?v=20261217'

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  return <>
    <div className="announcement">Thoughtful botanical care, made for everyday rituals <span>— South Africa</span></div>
    <header className="site-header"><div className="header-inner">
      <Link to="/" className="brand" aria-label="Alpha Herbal home"><img src={LOGO_SRC} alt="Alpha Herbal" /><span>BOTANICAL WELLNESS</span></Link>
      <nav className={open ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
        <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
        {nav.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}
        <a className="mobile-contact" href={whatsappUrl('Hello Alpha Herbal, I would like to make an enquiry.')} target="_blank" rel="noreferrer">WhatsApp us <ArrowUpRight size={15}/></a>
      </nav>
      <a className="header-contact" href={whatsappUrl('Hello Alpha Herbal, I would like to make an enquiry.')} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Get in touch</a>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div></header>
    {location.pathname !== '/' && <div className="mobile-backdrop" hidden={!open} onClick={() => setOpen(false)}/>}
  </>
}

export function Footer() {
  return <footer className="footer"><div className="footer-main wrap">
    <div className="footer-brand"><Link to="/" className="brand"><img src={LOGO_SRC} alt="Alpha Herbal"/><span>BOTANICAL WELLNESS</span></Link><p>Rooted in botanicals.<br/>Made for everyday care.</p></div>
    <div><p className="footer-title">Explore</p><Link to="/shop">Shop the range</Link><Link to="/ingredients">Ingredients</Link><Link to="/conditions">Conditions guide</Link><Link to="/agents">Become an agent</Link></div>
    <div><p className="footer-title">Alpha Herbal</p><Link to="/about">Our approach</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms &amp; conditions</Link></div>
    <div className="footer-touch"><p className="footer-title">A personal conversation</p><p>Ask us about products, availability or placing an order.</p><a className="footer-wa" href={whatsappUrl('Hello Alpha Herbal, I would like to make an enquiry.')} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Message us on WhatsApp <ArrowUpRight size={14}/></a><a href="https://www.facebook.com/alphaherbal.info" target="_blank" rel="noreferrer" className="social"><Facebook size={16}/> Follow Alpha Herbal</a></div>
  </div><div className="footer-bottom wrap"><span>© {new Date().getFullYear()} Alpha Herbal. All rights reserved.</span><span>Botanical wellness · South Africa</span></div></footer>
}

export function FloatingWhatsApp() {
  return <a className="float-wa" href={whatsappUrl('Hello Alpha Herbal, I would like to make an enquiry.')} target="_blank" rel="noreferrer" aria-label="Contact Alpha Herbal on WhatsApp"><MessageCircle size={21}/><span>Chat with us</span></a>
}

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <section className="page-hero"><div className="wrap"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="page-hero-text">{text}</p></div><div className="page-hero-leaf"><Leaf/></div></section>
}

export function PageMeta({ title, description }: {title: string; description: string}) {
  document.title = `${title} | Alpha Herbal`
  let desc = document.querySelector('meta[name="description"]')
  if (!desc) { desc = document.createElement('meta'); desc.setAttribute('name', 'description'); document.head.appendChild(desc) }
  desc.setAttribute('content', description)
  for (const [property, content] of [['og:title', document.title], ['og:description', description]] as const) {
    let meta = document.querySelector(`meta[property="${property}"]`)
    if (!meta) { meta = document.createElement('meta'); meta.setAttribute('property', property); document.head.appendChild(meta) }
    meta.setAttribute('content', content)
  }
  const canonical = document.querySelector('link[rel="canonical"]')
  canonical?.setAttribute('href', `${window.location.origin}${window.location.pathname}`)
  return null
}
