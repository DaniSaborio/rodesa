'use client'

import { Image as ImageIcon } from 'lucide-react'

const galleryPlaceholders = [
  { id: 1, title: "Trabajo 1" },
  { id: 2, title: "Trabajo 2" },
  { id: 3, title: "Trabajo 3" },
  { id: 4, title: "Trabajo 4" },
  { id: 5, title: "Trabajo 5" },
  { id: 6, title: "Trabajo 6" },
];

export function Gallery() {
  return (
    <section id="trabajos" className="w-full py-20 md:py-28 bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Nuestros Trabajos</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Galería de proyectos realizados con calidad y dedicación
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {galleryPlaceholders.map((item) => (
            <div
              key={item.id}
              className="border border-slate-200 hover:border-fuchsia-300/40 transition-all rounded-3xl overflow-hidden shadow-lg shadow-slate-300/35 hover:shadow-fuchsia-300/15 group bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(244,247,255,0.98))]"
            >
              <div className="w-full h-64 bg-[radial-gradient(circle_at_top,_rgba(192,38,211,0.14),_transparent_40%),linear-gradient(145deg,_rgba(255,255,255,0.98),_rgba(243,246,255,0.98))] flex items-center justify-center overflow-hidden">
                <div className="text-center group-hover:scale-110 transition-transform">
                  <ImageIcon size={48} className="mx-auto text-fuchsia-600 mb-2" />
                  <p className="text-slate-700 text-sm font-medium">Espacio para foto</p>
                  <p className="text-slate-500 text-xs mt-1">{item.title}</p>
                </div>
              </div>
              <div className="p-6 bg-white/80">
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-500 mt-1">Descripción del trabajo</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 rounded-3xl border border-slate-200 bg-white/70">
          <p className="text-center text-slate-700">
            <span className="font-semibold text-fuchsia-700">💡 Nota:</span> Reemplaza estos espacios con tus mejores trabajos. Las imágenes son la mejor forma de mostrar tu calidad.
          </p>
        </div>
      </div>
    </section>
  );
}
