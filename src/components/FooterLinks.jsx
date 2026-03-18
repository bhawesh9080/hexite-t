import React from 'react'

export default function FooterLinks() {
  const links = [
    
  ]

  return (
    <nav aria-label="Footer" className="mt-6 md:mt-0">
      <ul className="flex flex-wrap gap-4 text-sm text-white/70">
        {links.map((l) => (
          <li key={l.name}>
            <a
              href={l.href}
              className="px-2 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500/60 hover:text-white transition-transform transform hover:-translate-y-0.5"
            >
              {l.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
