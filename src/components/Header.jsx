// import { useState } from 'react'
// import { firm } from '../config.js'

// const links = [
//   ['About', '#about'],
//   ['Practice areas', '#practice'],
//   ['Our team', '#team'],
//   ['Contact', '#contact'],
// ]

// export default function Header() {
//   const [open, setOpen] = useState(false)
//   const close = () => setOpen(false)

//   return (
//     <header className="sticky top-0 z-20 border-b border-white/10 bg-navy text-white">
//       <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
//         <a href="#home" className="font-serif text-2xl">{firm.name}</a>
//         <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
//           {open ? 'Close' : 'Menu'}
//         </button>
//         <nav className={`${open ? 'flex' : 'hidden'} absolute left-0 top-full w-full flex-col gap-4 bg-navy p-4 md:static md:flex md:w-auto md:flex-row md:items-center md:p-0`}>
//           {links.map(([label, href]) => (
//             <a key={href} href={href} onClick={close} className="hover:text-gold">{label}</a>
//           ))}
//           <a href="#booking" onClick={close} className="rounded bg-blue-500 px-4 py-2 font-semibold text-white">
//             Book online
//           </a>
//         </nav>
//       </div>
//     </header>
//   )
// }




// import { useState } from 'react'
// import { firm } from '../config.js'

// const links = [
//   ['Home', '#home'],
//   ['About', '#about'],
//   ['Practice areas', '#practice'],
//   ['Our team', '#team'],
//   ['Contact', '#contact'],
// ]

// export default function Header() {
//   const [open, setOpen] = useState(false)

//   const close = () => setOpen(false)

//   return (
//     <header className="sticky top-0 z-50 border-b border-white/10 bg-navy text-white">
//       <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

//         {/* Logo */}
//         <a
//           href="#home"
//           onClick={close}
//           className="relative z-50 font-serif text-xl font-bold tracking-wide transition-colors duration-300 hover:text-gold sm:text-2xl"
//         >
//           {firm.name}
//         </a>

//         {/* Hamburger / X button */}
//         <button
//           type="button"
//           onClick={() => setOpen(!open)}
//           aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
//           aria-expanded={open}
//           aria-controls="main-navigation"
//           className="relative z-50 flex h-11 w-11 items-center justify-center transition-colors duration-300 hover:text-gold focus:outline-none"
//         >
//           <span className="sr-only">
//             {open ? 'Close menu' : 'Open menu'}
//           </span>

//           <span className="relative flex h-5 w-6 flex-col items-center justify-center">
//             <span
//               className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-300 ease-in-out ${
//                 open ? 'rotate-45' : '-translate-y-2'
//               }`}
//             />

//             <span
//               className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-200 ${
//                 open ? 'opacity-0' : 'opacity-100'
//               }`}
//             />

//             <span
//               className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-300 ease-in-out ${
//                 open ? '-rotate-45' : 'translate-y-2'
//               }`}
//             />
//           </span>
//         </button>
//       </div>

//       {/* Animated navigation menu */}
//       <div
//         id="main-navigation"
//         aria-hidden={!open}
//         className={`absolute left-0 top-full w-full overflow-hidden   bg-navy shadow-2xl transition-all duration-300 ease-in-out ${
//           open
//             ? 'visible max-h-[500px] translate-y-0 opacity-100'
//             : 'invisible max-h-0 -translate-y-2 opacity-0'
//         }`}
//       >
//         <nav className="mx-auto flex max-w-7xl flex-col px-5 py-5 sm:px-8">
//           {links.map(([label, href], index) => (
//             <a
//               key={href}
//               href={href}
//               tabIndex={open ? 0 : -1}
//               onClick={close}
//               style={{ transitionDelay: open ? `${index * 50}ms` : '0ms' }}
//               className={` py-4 text-sm font-medium uppercase tracking-widest transition-all duration-300 hover:translate-x-2 hover:text-gold ${
//                 open
//                   ? 'translate-x-0 opacity-100'
//                   : '-translate-x-3 opacity-0'
//               }`}
//             >
//               {label}
//             </a>
//           ))}

//           {/* Booking button */}
//           {/* <a
//             href="#booking"
//             tabIndex={open ? 0 : -1}
//             onClick={close}
//             className="mt-5 inline-flex items-center justify-center rounded-md bg-blue-600 px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
//           >
//             Book a Consultation
//           </a> */}
//         </nav>
//       </div>
//     </header>
//   )
// }




import { firm } from '../config.js'

export default function Header({ open, setOpen }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="font-serif text-xl font-bold tracking-wide transition-colors duration-300 hover:text-gold sm:text-2xl"
        >
          {firm.name}
        </a>

        {/* Hamburger / X icon */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="hero-navigation"
          className="flex h-11 w-11 items-center justify-center transition-colors duration-300 hover:text-gold focus:outline-none"
        >
          <span className="sr-only">
            {open ? 'Close menu' : 'Open menu'}
          </span>

          <span className="relative flex h-5 w-6 flex-col items-center justify-center">
            <span
              className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${
                open ? 'rotate-45' : '-translate-y-2'
              }`}
            />

            <span
              className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-200 ${
                open ? 'opacity-0' : 'opacity-100'
              }`}
            />

            <span
              className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${
                open ? '-rotate-45' : 'translate-y-2'
              }`}
            />
          </span>
        </button>
      </div>
    </header>
  )
}

