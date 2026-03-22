/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  ShoppingBag, 
  Truck, 
  Phone, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Smartphone, 
  Store,
  ChevronRight,
  Instagram,
  Facebook,
  MessageCircle
} from 'lucide-react';
import { motion } from 'motion/react';

const COLORS = {
  terracota: '#C05A3E',
  green: '#4A6741',
  cream: '#FDF8F1',
  ink: '#2D241E',
  accent: '#E6B34A'
};

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) => (
  <div className="mb-10 text-center">
    {subtitle && (
      <span className="text-sm font-semibold tracking-widest uppercase text-terracota/80 block mb-2">
        {subtitle}
      </span>
    )}
    <h2 className="text-3xl md:text-4xl font-serif font-bold text-ink leading-tight">
      {children}
    </h2>
    <div className="w-16 h-1 bg-terracota mx-auto mt-4 rounded-full" />
  </div>
);

export default function App() {
  const whatsappNumber = "51984451245";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hola%20Viky's%20Market,%20quisiera%20hacer%20un%20pedido.`;

  return (
    <div className="min-h-screen bg-cream font-sans text-ink selection:bg-terracota/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-cream/80 backdrop-blur-md border-b border-ink/5">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-terracota rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl">
              V
            </div>
            <span className="font-serif font-bold text-xl tracking-tight">Viky's Market</span>
          </div>
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-green/90 transition-colors"
          >
            <MessageCircle size={18} />
            <span className="hidden sm:inline">Pedir por WhatsApp</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="inline-flex items-center gap-1.5 bg-white/80 border border-ink/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-ink">
                <Store size={14} className="text-terracota" /> Visítanos en tienda
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/80 border border-ink/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-ink">
                <Truck size={14} className="text-green" /> Hacemos Delivery
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-[0.9] mb-6">
              Calidez y frescura <br />
              <span className="text-terracota">en tu hogar.</span>
            </h1>
            <p className="text-lg text-ink/70 mb-8 max-w-md leading-relaxed">
              Tu minimarket de confianza en Wanchaq. Todo lo que necesitas para tu familia, con el cariño de siempre y entrega a domicilio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-terracota text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-terracota/20"
              >
                Hacer pedido por WhatsApp
                <ChevronRight size={20} />
              </a>
              <a 
                href="#ubicacion"
                className="inline-flex items-center justify-center gap-2 bg-white border-2 border-ink/10 text-ink px-8 py-4 rounded-2xl font-bold text-lg hover:bg-ink/5 transition-colors"
              >
                Ver ubicación
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-[40px] overflow-hidden shadow-2xl rotate-3">
              <img 
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000" 
                alt="Abarrotes frescos" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-ink/5 max-w-[200px] -rotate-3">
              <p className="text-sm font-serif italic text-ink/60 mb-2">"La mejor atención de Wanchaq"</p>
              <div className="flex gap-1 text-accent">
                {[...Array(5)].map((_, i) => <CheckCircle2 key={i} size={14} fill="currentColor" />)}
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-terracota/5 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-green/5 blur-[100px] rounded-full -z-10" />
      </section>

      {/* Sobre Nosotros */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading subtitle="Nuestra Historia">Cercanía y Confianza</SectionHeading>
          <p className="text-xl text-ink/80 leading-relaxed font-serif italic">
            "En Viky's Market, no solo vendemos abarrotes; somos parte de tu día a día. Nacimos en el corazón de Wanchaq con la misión de brindar productos de primera necesidad con esa calidez cusqueña que nos caracteriza. Para nosotros, cada cliente es un vecino y cada pedido es un compromiso con tu bienestar."
          </p>
        </div>
      </section>

      {/* Catálogo de Productos */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Variedad para ti">¿Qué tenemos hoy?</SectionHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "Abarrotes", 
                items: "Arroz, azúcar, harinas, fideos, aceites.", 
                img: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&q=80&w=600",
                color: "bg-terracota/10"
              },
              { 
                title: "Limpieza", 
                items: "Detergentes, jabones, desinfectantes.", 
                img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600",
                color: "bg-green/10"
              },
              { 
                title: "Snacks y Dulces", 
                items: "Galletas, chocolates, piqueos.", 
                img: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&q=80&w=600",
                color: "bg-accent/10"
              }
            ].map((cat, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-[32px] overflow-hidden border border-ink/5 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={cat.img} alt={cat.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif font-bold mb-2">{cat.title}</h3>
                  <p className="text-ink/60 text-sm leading-relaxed">{cat.items}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modalidades de Compra */}
      <section className="py-24 px-4 bg-ink text-white rounded-[48px] mx-4 my-12 overflow-hidden relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold tracking-widest uppercase text-terracota block mb-2">Atención flexible</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold">¿Cómo prefieres comprar?</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* En Tienda */}
            <div className="bg-white/5 backdrop-blur-sm p-10 rounded-[32px] border border-white/10">
              <div className="w-16 h-16 bg-terracota rounded-2xl flex items-center justify-center mb-6">
                <Store size={32} />
              </div>
              <h3 className="text-3xl font-serif font-bold mb-4">Visítanos en Tienda</h3>
              <p className="text-white/70 mb-8">Ven y elige tus productos favoritos personalmente. Te esperamos con la mejor sonrisa.</p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="text-terracota shrink-0" />
                  <span>Jr. Calca, Wanchaq, Cusco</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="text-terracota shrink-0" />
                  <span>Lunes a Domingo: 7:00 AM - 9:00 PM</span>
                </li>
              </ul>
            </div>

            {/* Delivery */}
            <div className="bg-white/5 backdrop-blur-sm p-10 rounded-[32px] border border-white/10">
              <div className="w-16 h-16 bg-green rounded-2xl flex items-center justify-center mb-6">
                <Truck size={32} />
              </div>
              <h3 className="text-3xl font-serif font-bold mb-4">Pedido por Delivery</h3>
              <p className="text-white/70 mb-8">No salgas de casa. Nosotros te llevamos todo lo que necesites de forma rápida y segura.</p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Smartphone className="text-green shrink-0" />
                  <span>Pide por WhatsApp al 984 451 245</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="text-green shrink-0" />
                  <span>Cobertura en todo Wanchaq y zonas aledañas.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="text-green shrink-0" />
                  <span>Tiempo estimado: 20 - 40 minutos.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-terracota/10 -skew-x-12 translate-x-1/2" />
      </section>

      {/* Métodos de Pago */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <SectionHeading subtitle="Facilidad para ti">Métodos de Pago</SectionHeading>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="bg-white p-8 rounded-3xl border border-ink/5 shadow-sm flex flex-col items-center gap-4 w-full sm:w-64">
              <div className="w-20 h-20 bg-[#6E39A6] rounded-2xl flex items-center justify-center text-white font-bold text-2xl italic">
                yape
              </div>
              <span className="font-bold text-lg">Yape</span>
              <p className="text-center text-sm text-ink/60">Escanea nuestro QR o paga al número de la tienda.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-ink/5 shadow-sm flex flex-col items-center gap-4 w-full sm:w-64">
              <div className="w-20 h-20 bg-green/20 rounded-2xl flex items-center justify-center text-green">
                <ShoppingBag size={40} />
              </div>
              <span className="font-bold text-lg">Efectivo</span>
              <p className="text-center text-sm text-ink/60">Aceptamos efectivo en tienda y contra entrega.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo Comprar */}
      <section className="py-24 px-4 bg-terracota/5">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Paso a paso">¿Cómo comprar?</SectionHeading>
          <div className="grid md:grid-cols-2 gap-16">
            {/* Pasos Tienda */}
            <div>
              <h3 className="text-2xl font-serif font-bold mb-8 flex items-center gap-3">
                <Store className="text-terracota" /> En Tienda
              </h3>
              <div className="space-y-8">
                {[
                  { step: "01", text: "Visítanos en nuestro local en Wanchaq." },
                  { step: "02", text: "Elige los productos que necesites de nuestras góndolas." },
                  { step: "03", text: "Paga en caja con Yape o efectivo y ¡listo!" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <span className="text-4xl font-serif font-black text-terracota/20">{item.step}</span>
                    <p className="text-lg font-medium pt-2">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pasos Delivery */}
            <div>
              <h3 className="text-2xl font-serif font-bold mb-8 flex items-center gap-3">
                <Truck className="text-green" /> Por Delivery
              </h3>
              <div className="space-y-8">
                {[
                  { step: "01", text: "Escríbenos por WhatsApp con tu lista de productos." },
                  { step: "02", text: "Confirmamos la disponibilidad y el total de tu pedido." },
                  { step: "03", text: "Recibe tus productos en casa y paga al recibir." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <span className="text-4xl font-serif font-black text-green/20">{item.step}</span>
                    <p className="text-lg font-medium pt-2">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ubicación y Contacto */}
      <section id="ubicacion" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Ven a vernos">Ubicación y Contacto</SectionHeading>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <div className="bg-cream p-8 rounded-[32px] border border-ink/5">
                <h4 className="text-xl font-serif font-bold mb-6">Información de contacto</h4>
                <div className="space-y-6">
                  <a href="tel:984451245" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:bg-terracota group-hover:text-white transition-colors">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-ink/50 uppercase font-bold tracking-wider">Llámanos</p>
                      <p className="text-lg font-bold">984 451 245</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-ink/50 uppercase font-bold tracking-wider">Dirección</p>
                      <p className="text-lg font-bold">Jr. Calca, Wanchaq, Cusco, Perú</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-ink/50 uppercase font-bold tracking-wider">Horario</p>
                      <p className="text-lg font-bold">Lun - Dom: 7:00 AM - 9:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-green text-white py-6 rounded-[32px] font-bold text-xl flex items-center justify-center gap-3 shadow-lg shadow-green/20 hover:scale-[1.02] transition-transform"
              >
                <MessageCircle size={24} />
                Chatea con nosotros
              </a>
            </div>
            
            <div className="h-[500px] rounded-[48px] overflow-hidden border-8 border-cream shadow-2xl relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!4v1774104746178!6m8!1m7!1sQabgi5GWHAWArDW1OtaIow!2m2!1d-13.5294149198925!2d-71.96068048164241!3f139.00253!4f0!5f0.7820865974627469" 
                className="w-full h-full border-0" 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-white pt-20 pb-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-terracota rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl">
                  V
                </div>
                <span className="font-serif font-bold text-2xl tracking-tight">Viky's Market</span>
              </div>
              <p className="text-white/50 leading-relaxed">
                Tu minimarket de confianza en Cusco. Calidad, frescura y la mejor atención para tu hogar.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Enlaces Rápidos</h4>
              <ul className="space-y-4 text-white/60">
                <li><a href="#" className="hover:text-terracota transition-colors">Inicio</a></li>
                <li><a href="#productos" className="hover:text-terracota transition-colors">Productos</a></li>
                <li><a href="#ubicacion" className="hover:text-terracota transition-colors">Ubicación</a></li>
                <li><a href={whatsappLink} className="hover:text-terracota transition-colors">Hacer Pedido</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Síguenos</h4>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-terracota transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-terracota transition-colors">
                  <Instagram size={20} />
                </a>
                <a href={whatsappLink} className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-green transition-colors">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-10 text-center text-white/30 text-sm">
            <p>© {new Date().getFullYear()} Viky's Market — Wanchaq, Cusco. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
