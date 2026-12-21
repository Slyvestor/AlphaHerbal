import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Leaf, Menu, X, ArrowUpRight, Facebook, MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../lib/catalog'

const nav = [
  ['About', '/about'], ['Shop', '/shop'], ['Ingredients', '/ingredients'], ['Conditions', '/conditions'], ['Become an Agent', '/agents'], ['Contact', '/contact'],
]
export const LOGO_SRC = `${import.meta.env.BASE_URL}assets/logo.png?v=20261217-3`

export function Header() {
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 850px)').matches)
  const location = useLocation()
  useEffect(() => {
    const media = window.matchMedia('(max-width: 850px)')
    const update = () => setCompact(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return <>
    <div className="announcement">Thoughtful botanical care, made for everyday rituals <span>— South Africa</span></div>
    <header className="site-header"><div className="header-inner" style={compact ? { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', gap: 8, position: 'relative', width: 'calc(100% - 32px)', marginInline: 'auto', alignItems: 'center' } : undefined}>
      <Link to="/" className="brand" aria-label="Herbal Alive home" style={compact ? { width: 90, gridColumn: 1, justifySelf: 'start' } : undefined}><img src={LOGO_SRC} alt="Herbal Alive" /></Link>
      <nav id="main-navigation" className={open ? 'main-nav open' : 'main-nav'} aria-label="Main navigation" style={compact ? { display: open ? 'flex' : 'none', position: 'absolute', top: 'calc(100% + 1px)', left: -16, right: -16, zIndex: 50, flexDirection: 'column', alignItems: 'stretch', gap: 0, height: 'auto', maxHeight: 'calc(100dvh - 110px)', overflowY: 'auto', padding: '12px 22px 20px', background: '#fbfaf6', boxShadow: '0 16px 26px rgba(32,56,45,.14)' } : undefined}>
        <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
        {nav.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}
        <a className="mobile-contact" href={whatsappUrl('Hello Herbal Alive, I would like to make an enquiry.')} target="_blank" rel="noreferrer">WhatsApp us <ArrowUpRight size={15}/></a>
      </nav>
      <div className="header-actions" style={compact ? { gridColumn: 2, display: 'flex', alignItems: 'center', justifySelf: 'end', gap: 8 } : undefined}>
        <a className="header-contact" href={whatsappUrl('Hello Herbal Alive, I would like to make an enquiry.')} target="_blank" rel="noreferrer" style={compact ? { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 'max-content', height: 44, margin: 0, padding: '0 12px', whiteSpace: 'nowrap', fontSize: 12, gap: 7 } : undefined}><MessageCircle size={16}/> Get in touch</a>
        <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen(!open)} style={compact ? { display: 'grid', placeItems: 'center', width: 44, height: 44, minWidth: 44, minHeight: 44, margin: 0, padding: 8, border: '1px solid #dfe2d9', background: '#f8f7f1', color: '#20382d' } : undefined}>{open ? <X/> : <Menu/>}</button>
      </div>
    </div></header>
    {location.pathname !== '/' && <div className="mobile-backdrop" hidden={!open} onClick={() => setOpen(false)}/>}
  </>
}

export function Footer() {
  return <footer className="footer"><div className="footer-main wrap">
    <div className="footer-brand"><Link to="/" className="brand"><img src={LOGO_SRC} alt="Herbal Alive"/></Link><p>Rooted in botanicals.<br/>Made for everyday care.</p></div>
    <div><p className="footer-title">Explore</p><Link to="/shop">Shop the range</Link><Link to="/ingredients">Ingredients</Link><Link to="/conditions">Conditions guide</Link><Link to="/agents">Become an agent</Link></div>
    <div><p className="footer-title">Herbal Alive</p><Link to="/about">Our approach</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms &amp; conditions</Link></div>
    <div className="footer-touch"><p className="footer-title">A personal conversation</p><p>Ask us about products, availability or placing an order.</p><a className="footer-wa" href={whatsappUrl('Hello Herbal Alive, I would like to make an enquiry.')} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Message us on WhatsApp <ArrowUpRight size={14}/></a><a href="https://www.facebook.com/Herbal Alive.info" target="_blank" rel="noreferrer" className="social"><Facebook size={16}/> Follow Herbal Alive</a></div>
  </div><div className="footer-bottom wrap"><span>© {new Date().getFullYear()} Herbal Alive. All rights reserved.</span><span>Botanical wellness · South Africa</span></div></footer>
}

export function FloatingWhatsApp() {
  return <a className="float-wa" href={whatsappUrl('Hello Herbal Alive, I would like to make an enquiry.')} target="_blank" rel="noreferrer" aria-label="Contact Herbal Alive on WhatsApp"><MessageCircle size={21}/><span>Chat with us</span></a>
}

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <section className="page-hero"><div className="wrap"><p className="eyebrow">{eyebrow}</p><h1>{title.replace(/\\n/g, '\n')}</h1><p className="page-hero-text">{text}</p></div><div className="page-hero-leaf"><Leaf/></div></section>
}

export function PageMeta({ title, description }: {title: string; description: string}) {
  document.title = `${title} | Herbal Alive`
  let desc = document.querySelector('meta[name="description"]')
  if (!desc) { desc = document.createElement('meta'); desc.setAttribute('name', 'description'); document.head.appendChild(desc) }
  desc.setAttribute('content', description)
  for (const [property, content] of [['og:title', document.title], ['og:description', description]] as const) {
    let meta = document.querySelector(`meta[property="${property}"]`)
    if (!meta) { meta = document.createElement('meta'); meta.setAttribute('property', property); document.head.appendChild(meta) }
    meta.setAttribute('content', content)
  }
  const canonical = document.querySelector('link[rel="canonical"]')
  canonical?.setAttribute('href', `${window.location.origin}${import.meta.env.BASE_URL}${window.location.pathname.replace(/^\//, '')}`)
  return null
}
