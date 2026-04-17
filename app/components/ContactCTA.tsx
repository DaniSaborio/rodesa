import { Phone, MessageCircle, Mail, MapPin, Send } from 'lucide-react'

export function ContactCTA() {
  return (
    <section id="contacto" className="w-full py-20 md:py-28 bg-[linear-gradient(180deg,rgba(246,249,255,0.95),rgba(238,244,255,0.95))]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            ¿Listo para transformar tus muebles?
          </h2>
          <p className="text-xl text-slate-600">
            Contacta con nosotros para obtener un presupuesto sin compromiso
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Teléfono */}
          <div className="bg-white/90 border border-slate-200 rounded-3xl p-8 text-center space-y-4 shadow-lg shadow-slate-300/35">
            <div className="flex justify-center">
              <div className="bg-fuchsia-100 border border-fuchsia-200 p-4 rounded-2xl">
                <Phone size={32} className="text-fuchsia-700" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Llamanos Directamente</h3>
            <p className="text-slate-600">Disponibles para atender tu consulta</p>
            <a
              href="tel:+506"
              className="inline-block bg-gradient-to-r from-fuchsia-500 to-indigo-600 text-white font-bold px-8 py-3.5 rounded-2xl transition shadow-lg shadow-fuchsia-500/20 hover:shadow-fuchsia-500/30"
            >
              Llamar Ahora
            </a>
            <p className="text-xs text-slate-500">Agrega tu número telefónico aquí</p>
          </div>

          {/* WhatsApp */}
          <div className="bg-white/90 border border-slate-200 rounded-3xl p-8 text-center space-y-4 shadow-lg shadow-slate-300/35">
            <div className="flex justify-center">
              <div className="bg-indigo-100 border border-indigo-200 p-4 rounded-2xl">
                <MessageCircle size={32} className="text-indigo-700" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">WhatsApp</h3>
            <p className="text-slate-600">Envía fotos y consultas por mensaje</p>
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-indigo-600 to-fuchsia-500 text-white font-bold px-8 py-3.5 rounded-2xl transition shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30"
            >
              Enviar WhatsApp
            </a>
            <p className="text-xs text-slate-500">Configura tu número de WhatsApp</p>
          </div>
        </div>

        {/* Formulario */}
        <div className="rounded-3xl border border-slate-200 bg-white/95 shadow-lg shadow-slate-300/35 p-8 md:p-10">
          <h3 className="text-2xl font-bold text-slate-900 mb-8">O Envianos un Mensaje</h3>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">Nombre</label>
                <input
                  type="text"
                  className="w-full px-5 py-3 rounded-2xl border border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-fuchsia-400 focus:border-transparent transition"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">Teléfono</label>
                <input
                  type="tel"
                  className="w-full px-5 py-3 rounded-2xl border border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-fuchsia-400 focus:border-transparent transition"
                  placeholder="Tu teléfono"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">Tipo de Servicio</label>
              <select className="w-full px-5 py-3 rounded-2xl border border-slate-200 bg-white focus:ring-2 focus:ring-fuchsia-400 focus:border-transparent transition text-slate-700">
                <option>Selecciona un servicio</option>
                <option>Tapizado de muebles</option>
                <option>Asiento de moto/vehículo</option>
                <option>Consulta general</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">Mensaje</label>
              <textarea
                className="w-full px-5 py-3 rounded-2xl border border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-fuchsia-400 focus:border-transparent transition"
                rows={4}
                placeholder="Cuéntanos sobre tu proyecto..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-fuchsia-500 to-indigo-600 text-white font-bold py-3.5 rounded-2xl transition flex items-center justify-center gap-2 shadow-lg shadow-fuchsia-500/20 hover:shadow-fuchsia-500/30"
            >
              <Send size={20} />
              Enviar Mensaje
            </button>
          </form>
        </div>

        {/* Ubicación */}
        <div className="mt-12 text-center">
          <div className="flex items-center justify-center gap-3 text-slate-700">
            <MapPin size={20} className="text-fuchsia-600" />
            <p className="text-lg">
              Nos encuentras en San Martín de Venecia, Alajuela
            </p>
          </div>
          <a
            href="https://www.google.com/maps/place/Restauraciones+Rodesa/@10.3402756,-84.2721636,17.83z/data=!4m14!1m7!3m6!1s0x8fa0882b770bd6db:0xfef2f275c2e862ef!2sSan+Mart%C3%ADn+de+Venecia!8m2!3d10.3464257!4d-84.2655122!16s%2Fg%2F12hmqqtyw!3m5!1s0x8fa063270d49e15d:0xdc33c683f08966cc!8m2!3d10.3401764!4d-84.2711493!16s%2Fg%2F11l35qf3l3?entry=ttu&g_ep=EgoyMDI2MDQxNS4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-slate-600 hover:text-fuchsia-700 transition font-medium"
          >
            Buscanos en Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
