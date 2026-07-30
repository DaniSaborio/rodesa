'use client'

export function Gallery() {
  const galleryPlaceholders = [
    { id: 1, title: "Trabajo 1" },
    { id: 2, title: "Trabajo 2" },
    { id: 3, title: "Trabajo 3" },
    { id: 4, title: "Trabajo 4" },
    { id: 5, title: "Trabajo 5" },
    { id: 6, title: "Trabajo 6" },
  ];

  return (
    <section id="trabajos" className="w-full py-20 md:py-28 bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Nuestros Trabajos
          </h2>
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
                <img  
                  src={`/trabajos/trabajo${item.id}.jpg`} 
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 bg-white/80">
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-500 mt-1">Descripción del trabajo</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
