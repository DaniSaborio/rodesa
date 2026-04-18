import { ArrowRight, MapPin } from 'lucide-react'

export function Hero() {
  return (
    <section id="inicio" className="relative w-full overflow-hidden py-24 md:py-40 bg-transparent">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(192,38,211,0.13),_transparent_34%),radial-gradient(circle_at_top_right,_rgba(79,70,229,0.1),_transparent_30%),linear-gradient(180deg,_rgba(248,250,255,0.98),_rgba(238,244,255,0.96))]" />
      <div className="absolute left-1/2 top-16 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-fuchsia-400/15 blur-3xl" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Contenido */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
                Tu mueble merece una segunda oportunidad
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
                Tapicería profesional de muebles y asientos de vehiculos. Transformamos tus muebles con calidad y dedicación.
              </p>
            </div>

            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-2 text-slate-700">
                <MapPin size={20} className="text-fuchsia-600" />
                <span className="font-medium">Servimos a Venecia, Aguas Zarcas, Rio Cuarto y alrededores</span>
              </div>
              <p className="text-slate-500 ml-7">San Martín de Venecia, Alajuela</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-fuchsia-500 to-indigo-600 text-white font-semibold px-8 py-3.5 rounded-2xl transition shadow-lg shadow-fuchsia-500/20 hover:shadow-fuchsia-500/30"
              >
                Solicitar Presupuesto
                <ArrowRight size={18} />
              </a>
              <a
                href="https://www.google.com/maps/place/Restauraciones+Rodesa/@10.3402756,-84.2721636,17.83z/data=!4m14!1m7!3m6!1s0x8fa0882b770bd6db:0xfef2f275c2e862ef!2sSan+Mart%C3%ADn+de+Venecia!8m2!3d10.3464257!4d-84.2655122!16s%2Fg%2F12hmqqtyw!3m5!1s0x8fa063270d49e15d:0xdc33c683f08966cc!8m2!3d10.3401764!4d-84.2711493!16s%2Fg%2F11l35qf3l3?entry=ttu&g_ep=EgoyMDI2MDQxNS4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-slate-300 bg-white/70 text-slate-700 hover:bg-white font-semibold px-8 py-3.5 rounded-2xl transition"
              >
                <MapPin size={18} />
                Ver en Google Maps
              </a>
            </div>
          </div>

          {/* Imagen placeholder */}
          <div className="w-full h-96 rounded-3xl border border-slate-200 bg-[radial-gradient(circle_at_top,_rgba(192,38,211,0.14),_transparent_35%),linear-gradient(145deg,_rgba(255,255,255,0.98),_rgba(240,245,255,0.98))] flex items-center justify-center shadow-xl shadow-slate-300/50">
            <div className="text-center">
              <div className="text-fuchsia-600 mb-3">
                <MapPin size={48} className="mx-auto" />
              </div>
              <p className="text-slate-900 text-lg font-semibold">Espacio para imagen principal</p>
              <p className="text-slate-500 text-sm mt-2">Tapicería y trabajos realizados</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
