import { Armchair, Bike, Palette, Check } from 'lucide-react'

const services = [
  {
    icon: Armchair,
    title: "Tapizado de Muebles",
    description: "Sillones, sillas, bancos y sofás. Transformamos tus muebles del hogar con diseños actuales y materiales de calidad.",
    items: ["Sillones", "Sillas", "Bancos", "Sofás"],
  },
  {
    icon: Bike,
    title: "Asientos de Motos",
    description: "Tapizado profesional de asientos para motos y vehículos con acabados duraderos y cómodos.",
    items: ["Motos", "Vehículos", "Asientos", "Personalizados"],
  },
  {
    icon: Palette,
    title: "Diseño Personalizado",
    description: "Elige tus colores y materiales. Nos adaptamos a tus preferencias y presupuesto.",
    items: ["Consulta gratuita", "Presupuesto sin compromiso", "Variedad de telas"],
  },
];

export function Services() {
  return (
    <section id="servicios" className="w-full py-20 md:py-28 bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Nuestros Servicios</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Ofrecemos soluciones profesionales en tapicería para todos tus muebles
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="border border-slate-200 rounded-3xl p-8 shadow-lg shadow-slate-300/35 hover:shadow-fuchsia-300/15 transition-all hover:border-fuchsia-300/40 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(244,247,255,0.98))]"
              >
                <div className="bg-gradient-to-br from-fuchsia-100 to-indigo-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border border-fuchsia-100">
                  <Icon size={28} className="text-fuchsia-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-3">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700">
                      <Check size={18} className="text-fuchsia-600 flex-shrink-0" />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
