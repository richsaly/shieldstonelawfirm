import { useState } from 'react'
import { firm } from '../config.js'

const links = [
  ['About', '#about'],
  ['Practice areas', '#practice'],
  ['Our team', '#team'],
  ['Contact', '#contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-navy text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a href="#home" className="font-serif text-2xl">{firm.name}</a>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav className={`${open ? 'flex' : 'hidden'} absolute left-0 top-full w-full flex-col gap-4 bg-navy p-4 md:static md:flex md:w-auto md:flex-row md:items-center md:p-0`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={close} className="hover:text-gold">{label}</a>
          ))}
          <a href="#booking" onClick={close} className="rounded bg-blue-500 px-4 py-2 font-semibold text-white">
            Book online
          </a>
        </nav>
      </div>
    </header>
  )
}
