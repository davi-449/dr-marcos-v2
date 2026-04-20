import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  Phone, 
  MapPin, 
  Calendar, 
  Award, 
  ShieldCheck, 
  Star, 
  ChevronRight,
  Sparkles
} from 'lucide-react';

// --- Types ---
interface Service {
  title: string;
  description: string;
  image: string;
}

interface Testimonial {
  name: string;
  text: string;
  role: string;
}

// --- Data ---
const SERVICES: Service[] = [
  {
    title: "Lentes de Contato",
    description: "Transformação estética minimamente invasiva para um sorriso impecável e natural.",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80"
  },
  {
    title: "Implantes Guiados",
    description: "Tecnologia suíça para reposição dentária com máxima precisão e conforto.",
    image: "https://images.unsplash.com/photo-1593054941142-5507c974c6ee?auto=format&fit=crop&q=80"
  },
  {
    title: "Invisalign® Platinum",
    description: "O sistema de alinhadores invisíveis mais avançado do mundo para sua discrição.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80"
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Carolina Mendes",
    role: "Empresária",
    text: "A atenção aos detalhes do Dr. Marcos é impressionante. O resultado das minhas lentes superou todas as expectativas."
  },
  {
    name: "Ricardo Fontes",
    role: "Advogado",
    text: "Ambiente impecável no Jardim Paulista. Tecnologia de ponta e um atendimento verdadeiramente premium."
  },
  {
    name: "Beatriz Viana",
    role: "Arquiteta",
    text: "Finalmente encontrei um profissional que entende de harmonia facial integrada ao sorriso."
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#002147] py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex flex-col">
          <span className={`text-2xl font-serif tracking-widest ${isScrolled ? 'text-white' : 'text-white'}`}>DR. MARCOS SILVA</span>
          <span className="text-[10px] tracking-[0.3em] text-[#D4AF37] uppercase font-light">Odontologia Estética</span>
        </div>

        <div className="hidden md:flex space-x-8 items-center text-sm uppercase tracking-widest text-white/90">
          <a href="#about" className="hover:text-[#D4AF37] transition-colors">Sobre</a>
          <a href="#services" className="hover:text-[#D4AF37] transition-colors">Especialidades</a>
          <a href="#contact" className="px-6 py-2 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all duration-300">
            Agendar Consulta
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenu && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-[#002147] p-8 flex flex-col space-y-6 text-white border-t border-white/10"
          >
            <a href="#about" onClick={() => setMobileMenu(false)}>Sobre</a>
            <a href="#services" onClick={() => setMobileMenu(false)}>Especialidades</a>
            <a href="#contact" onClick={() => setMobileMenu(false)}>Contato</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-screen flex items-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80" 
        alt="Boutique Dental Clinic" 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#002147]/90 via-[#002147]/40 to-transparent" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl"
      >
        <div className="flex items-center space-x-2 mb-4">
          <div className="h-[1px] w-12 bg-[#D4AF37]" />
          <span className="text-[#D4AF37] uppercase tracking-[0.4em] text-xs font-semibold">Exclusividade no Jardim Paulista</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-6">
          A arte de criar <br /> 
          <span className="italic text-[#D4AF37]">sorrisos memoráveis</span>
        </h1>
        <p className="text-lg text-white/80 mb-10 font-light leading-relaxed max-w-lg">
          Excelência em Odontologia Estética e Reabilitação Oral. 
          Tecnologia avançada e atendimento personalizado para quem exige o extraordinário.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="bg-[#D4AF37] text-white px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-[#b8952d] transition-all shadow-lg flex items-center justify-center">
            Solicitar Orçamento <ChevronRight size={16} className="ml-2" />
          </button>
        </div>
      </motion.div>
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
    >
      <div className="w-[1px] h-20 bg-gradient-to-b from-white/50 to-transparent mx-auto" />
    </motion.div>
  </section>
);

const Services = () => (
  <section id="services" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-[#002147] text-4xl md:text-5xl font-serif mb-4">Especialidades</h2>
        <div className="w-20 h-1 bg-[#D4AF37] mx-auto mb-6" />
        <p className="text-gray-500 max-w-xl mx-auto uppercase tracking-widest text-xs">A união perfeita entre ciência, tecnologia e estética.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {SERVICES.map((service, index) => (
          <motion.div 
            key={index}
            whileHover={{ y: -10 }}
            className="group cursor-pointer"
          >
            <div className="relative h-96 mb-6 overflow-hidden">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
            </div>
            <h3 className="text-2xl font-serif text-[#002147] mb-3">{service.title}</h3>
            <p className="text-gray-600 leading-relaxed font-light mb-4">{service.description}</p>
            <div className="flex items-center text-[#D4AF37] font-semibold text-xs tracking-widest uppercase">
              Saiba Mais <ChevronRight size={14} className="ml-1" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-24 bg-[#F9F9F9] overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
      <div className="relative">
        <div className="relative z-10">
          <img 
            src="https://images.unsplash.com/photo-1559839734-2b71f1e3c770?auto=format&fit=crop&q=80" 
            alt="Dr. Marcos Silva" 
            className="w-full h-[600px] object-cover shadow-2xl"
          />
        </div>
        <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-[#D4AF37] z-0" />
      </div>

      <div className="space-y-8">
        <div className="space-y-4">
          <span className="text-[#D4AF37] uppercase tracking-widest text-sm font-semibold italic">Clinical Excellence</span>
          <h2 className="text-[#002147] text-4xl md:text-5xl font-serif">Dr. Marcos Silva</h2>
          <p className="text-gray-600 leading-relaxed text-lg font-light">
            Especialista em Reabilitação Oral e Estética Avançada com mais de 15 anos de atuação internacional. Sua clínica no Jardim Paulista foi projetada para oferecer uma experiência sensorial única, aliando o conforto de um hotel boutique à precisão hospitalar.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div className="flex items-start space-x-3">
            <Award className="text-[#D4AF37] shrink-0" size={24} />
            <div>
              <h4 className="text-[#002147] font-bold text-sm uppercase mb-1">Especialização</h4>
              <p className="text-xs text-gray-500">Mestrado em Odontologia Estética pela USP.</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <ShieldCheck className="text-[#D4AF37] shrink-0" size={24} />
            <div>
              <h4 className="text-[#002147] font-bold text-sm uppercase mb-1">Segurança</h4>
              <p className="text-xs text-gray-500">Protocolos rigorosos e tecnologia suíça.</p>
            </div>
          </div>
        </div>
        
        <button className="border-b-2 border-[#D4AF37] text-[#002147] font-bold py-2 uppercase tracking-widest text-xs hover:text-[#D4AF37] transition-colors">
          Conheça nossa trajetória
        </button>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-24 bg-[#002147] text-white">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <Sparkles className="text-[#D4AF37] mx-auto mb-8" size={32} />
      <h2 className="text-4xl font-serif mb-16 italic">A satisfação de quem exige o melhor</h2>
      
      <div className="grid md:grid-cols-3 gap-12">
        {TESTIMONIALS.map((t, i) => (
          <div key={i} className="space-y-6 px-4">
            <div className="flex justify-center space-x-1 text-[#D4AF37]">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#D4AF37" />)}
            </div>
            <p className="text-lg font-light leading-relaxed italic text-white/80">"{t.text}"</p>
            <div>
              <p className="font-bold text-[#D4AF37] uppercase tracking-widest text-xs">{t.name}</p>
              <p className="text-white/40 text-[10px] uppercase tracking-widest mt-1">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
      <div>
        <h2 className="text-[#002147] text-4xl font-serif mb-8">Agende sua avaliação exclusiva</h2>
        <p className="text-gray-600 mb-12 font-light">Estamos localizados no coração do Jardim Paulista, prontos para oferecer um novo padrão em atendimento odontológico.</p>
        
        <div className="space-y-8">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-[#F9F9F9] flex items-center justify-center text-[#D4AF37]">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase text-gray-400 tracking-widest font-bold">Telefone / WhatsApp</p>
              <p className="text-[#002147] font-medium">+55 (11) 99999-0000</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-[#F9F9F9] flex items-center justify-center text-[#D4AF37]">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase text-gray-400 tracking-widest font-bold">Endereço</p>
              <p className="text-[#002147] font-medium">Al. Lorena, Jardim Paulista - São Paulo</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-[#F9F9F9] flex items-center justify-center text-[#D4AF37]">
              <Calendar size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase text-gray-400 tracking-widest font-bold">Horário de Atendimento</p>
              <p className="text-[#002147] font-medium">Segunda a Sexta, 09:00 - 19:00</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#F9F9F9] p-10 shadow-sm border border-gray-100">
        <form className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Nome Completo</label>
              <input type="text" className="w-full bg-white border border-gray-200 px-4 py-3 outline-none focus:border-[#D4AF37] transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">WhatsApp</label>
              <input type="text" className="w-full bg-white border border-gray-200 px-4 py-3 outline-none focus:border-[#D4AF37] transition-colors" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Procedimento de Interesse</label>
            <select className="w-full bg-white border border-gray-200 px-4 py-3 outline-none focus:border-[#D4AF37] transition-colors">
              <option>Lentes de Contato</option>
              <option>Implantes</option>
              <option>Invisalign</option>
              <option>Outros</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Mensagem</label>
            <textarea rows={4} className="w-full bg-white border border-gray-200 px-4 py-3 outline-none focus:border-[#D4AF37] transition-colors"></textarea>
          </div>
          <button className="w-full bg-[#002147] text-white py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-[#001a38] transition-all">
            Enviar Mensagem
          </button>
        </form>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#001a38] py-12 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex flex-col items-center md:items-start">
        <span className="text-xl font-serif tracking-widest text-white">DR. MARCOS SILVA</span>
        <span className="text-[10px] tracking-[0.3em] text-[#D4AF37] uppercase font-light">Odontologia de Alta Performance</span>
      </div>
      
      <div className="flex space-x-6 text-white/50">
        <a href="#" className="hover:text-[#D4AF37] transition-colors"><ShieldCheck size={20} /></a>
        <a href="#" className="hover:text-[#D4AF37] transition-colors font-bold uppercase tracking-widest text-[10px]">LinkedIn</a>
        <a href="#" className="hover:text-[#D4AF37] transition-colors font-bold uppercase tracking-widest text-[10px]">Facebook</a>
      </div>

      <p className="text-white/30 text-[10px] uppercase tracking-widest">
        &copy; {new Date().getFullYear()} Dr. Marcos Silva. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="bg-white font-sans selection:bg-[#D4AF37] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <motion.a 
        href="https://wa.me/5511999990000"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
      >
        <Phone size={24} fill="currentColor" />
      </motion.a>
    </div>
  );
}
