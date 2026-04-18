'use client'

import { Sofa, Menu } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
          <a href="#inicio" className="flex items-center gap-3">
          <img src="/LOGO.png" alt=""   className='h-30' />
          </a>

        {/* Links - Desktop */}
        <div className="hidden md:flex gap-10">
          <a href="#inicio" className="text-slate-700 hover:text-fuchsia-700 transition font-medium text-sm">
            Inicio
          </a>
          <a href="#servicios" className="text-slate-700 hover:text-fuchsia-700 transition font-medium text-sm">
            Servicios
          </a>
          <a href="#trabajos" className="text-slate-700 hover:text-fuchsia-700 transition font-medium text-sm">
            Trabajos
          </a>
          <a href="#contacto" className="text-slate-700 hover:text-fuchsia-700 transition font-medium text-sm">
            Contacto
          </a>
        </div>

        {/* CTA Button */}
        <a
          href="#contacto"
          className="bg-gradient-to-r from-fuchsia-500 to-indigo-600 text-white font-semibold px-6 py-2.5 rounded-2xl transition shadow-lg shadow-fuchsia-500/20 hover:shadow-fuchsia-500/30"
        >
          Cotizar
        </a>
      </nav>
    </header>
  );
}
