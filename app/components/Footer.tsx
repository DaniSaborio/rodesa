import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-200 bg-[linear-gradient(180deg,rgba(246,249,255,0.98),rgba(238,244,255,1))] text-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Información */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900">Rodesa</h3>
            <p className="text-slate-600 leading-relaxed">
              Tapicería profesional con años de experiencia transformando muebles en San Carlos.
            </p>
            <div className="space-y-3 text-slate-600">
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-fuchsia-700 flex-shrink-0" />
                <span>San Martín de Venecia, Alajuela</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-fuchsia-700 flex-shrink-0" />
                <span>San Carlos, Costa Rica</span>
              </div>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-6">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <a href="#inicio" className="text-slate-600 hover:text-fuchsia-700 transition font-medium">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#servicios" className="text-slate-600 hover:text-fuchsia-700 transition font-medium">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#trabajos" className="text-slate-600 hover:text-fuchsia-700 transition font-medium">
                  Trabajos
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-slate-600 hover:text-fuchsia-700 transition font-medium">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-6">Contáctanos</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-slate-600 hover:text-fuchsia-700 transition cursor-pointer">
                <Phone size={18} className="flex-shrink-0 text-fuchsia-700" />
                <span className="font-medium">Agrega tu teléfono</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 hover:text-fuchsia-700 transition cursor-pointer">
                <MessageCircle size={18} className="flex-shrink-0 text-fuchsia-700" />
                <span className="font-medium">WhatsApp disponible</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 hover:text-fuchsia-700 transition cursor-pointer">
                <Mail size={18} className="flex-shrink-0 text-fuchsia-700" />
                <span className="font-medium">rodesa@email.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200 my-8"></div>

        {/* Copyright */}
        <div className="text-center text-slate-500 text-sm space-y-2">
          <p>
            © {currentYear} Rodesa - Tapicería Profesional. Todos los derechos reservados.
          </p>
          <p className="text-xs">
            San Martín de Venecia, Alajuela, San Carlos, Costa Rica
          </p>
        </div>
      </div>
    </footer>
  );
}
