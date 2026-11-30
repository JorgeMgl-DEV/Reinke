import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ClipboardCheck,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShoppingBag,
  Settings2,
  Wrench,
  X,
} from 'lucide-react';
import { COMPANY, whatsappLink } from './config';

const asset = (path) => `/assets/${path}`;

const NAV = [
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Equipamentos', href: '#equipamentos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

const SERVICES = [
  {
    title: 'Instalação',
    description: 'Montagem e integração de equipamentos à rotina do consultório.',
    icon: Settings2,
  },
  {
    title: 'Manutenção',
    description: 'Atenção técnica para os equipamentos odontológicos da sua clínica.',
    icon: ClipboardCheck,
  },
  {
    title: 'Reparo',
    description: 'Avaliação e reparo de equipamentos que precisam de assistência.',
    icon: Wrench,
  },
  {
    title: 'Comercialização',
    description: 'Equipamentos odontológicos para apoiar a estrutura da sua clínica.',
    icon: ShoppingBag,
  },
];

const EQUIPMENT = [
  { name: 'Autoclaves', image: 'autoclave.webp' },
  { name: 'Raios-X', image: 'raio-x.webp' },
  { name: 'Compressores', image: 'compressor.webp' },
  { name: 'Peças de mão', image: 'pecas-de-mao.webp' },
  { name: 'Bombas de vácuo', image: 'bomba-de-vacuo.webp' },
  { name: 'Cadeiras odontológicas', image: 'cadeira-odontologica.webp' },
];

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('reveal-ready');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add('is-visible');
          observer.unobserve(target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.08 });

    nodes.forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('reveal-ready');
    };
  }, []);
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#inicio" aria-label="Reinke — início" onClick={closeMenu}>
          <img src={asset('reinke-logo.png')} alt="Reinke" />
          <span>Assistência Técnica Odontológica</span>
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {NAV.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="btn btn-outline desktop-cta" href="#contato">Orçamento <ArrowUpRight size={16} /></a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      <div className={`mobile-menu${menuOpen ? ' is-open' : ''}`} id="mobile-menu" hidden={!menuOpen}>
        <nav aria-label="Navegação móvel">
          {NAV.map(({ label, href }) => (
            <a href={href} key={href} onClick={closeMenu}>{label}<ArrowUpRight size={18} /></a>
          ))}
          <a className="mobile-quote" href="#contato" onClick={closeMenu}>Solicitar orçamento</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="container hero-layout">
        <div className="hero-content">
          <span className="eyebrow">ASSISTÊNCIA TÉCNICA ODONTOLÓGICA</span>
          <h1 id="hero-title">
            <span>SUA CLÍNICA</span>
            <span>NÃO PODE</span>
            <em>Parar.</em>
          </h1>
          <p>Manutenção, instalação e comercialização de equipamentos odontológicos.</p>
          <a className="btn btn-primary hero-cta" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            Solicitar atendimento <ArrowUpRight size={18} />
          </a>
          <div className="hero-note">
            <span aria-hidden="true" />
            <span>D E S D E&nbsp; 1 9 8 7</span>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src={asset('imagens/autoclave-hero.webp')}
            alt="Imagem ilustrativa de uma autoclave odontológica"
            fetchPriority="high"
            width="900"
            height="650"
          />
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  return (
    <section className="solutions section-space" id="solucoes" aria-labelledby="solutions-title">
      <div className="container">
        <div className="section-heading" data-reveal>
          <span className="eyebrow">NOSSA ATUAÇÃO</span>
          <h2 id="solutions-title">Cuidado técnico para<br />a rotina da sua clínica.</h2>
        </div>
        <div className="service-list">
          {SERVICES.map(({ title, description, icon: Icon }, index) => (
            <article className="service-item" key={title} data-reveal>
              <span className="service-number">0{index + 1}</span>
              <Icon className="service-icon" size={23} strokeWidth={1.5} aria-hidden="true" />
              <div className="service-copy">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <a
                className="service-link"
                href={whatsappLink({ description: `Gostaria de informações sobre ${title.toLowerCase()} de equipamentos odontológicos.` })}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Solicitar informações sobre ${title.toLowerCase()}`}
              >
                <ArrowUpRight size={19} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Equipment() {
  return (
    <section className="equipment section-space" id="equipamentos" aria-labelledby="equipment-title">
      <div className="container">
        <div className="equipment-heading" data-reveal>
          <div>
            <span className="eyebrow">EQUIPAMENTOS</span>
            <h2 id="equipment-title">Tecnologia que<br />mantém sua clínica em movimento.</h2>
          </div>
          <p>Conheça algumas das categorias atendidas pela Reinke. Fale com a equipe para saber mais.</p>
        </div>
        <div className="equipment-grid">
          {EQUIPMENT.map(({ name, image }) => (
            <article className="equipment-item" key={name} data-reveal>
              <a
                className="equipment-image"
                href={whatsappLink({ description: `Gostaria de informações sobre ${name.toLowerCase()}.` })}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Consultar sobre ${name}`}
              >
                <img src={asset(`equipamentos/${image}`)} alt={`Imagem ilustrativa: ${name}`} loading="lazy" width="600" height="420" />
                <span aria-hidden="true"><ArrowUpRight size={19} /></span>
              </a>
              <h3>{name}</h3>
            </article>
          ))}
        </div>
        <p className="equipment-note">Imagens ilustrativas; os modelos não representam necessariamente os equipamentos comercializados.</p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-space" id="sobre" aria-labelledby="about-title">
      <div className="container about-layout">
        <div className="about-image" data-reveal>
          <img
            src={asset('imagens/assistencia-tecnica.webp')}
            alt="Imagem ilustrativa de assistência técnica em equipamento odontológico"
            loading="lazy"
            width="900"
            height="680"
          />
        </div>
        <div className="about-copy" data-reveal>
          <span className="eyebrow">SOBRE A REINKE</span>
          <h2 id="about-title">Tradição e<br />experiência<span>.</span></h2>
          <p className="about-since">desde 1987.</p>
          <p>Assistência técnica em equipamentos odontológicos com atuação em Itajubá. Uma trajetória construída com dedicação e conhecimento técnico.</p>
          <a className="text-link" href="#contato">Conheça a Reinke <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  );
}

function RequestForm() {
  const [form, setForm] = useState({ name: '', equipment: '', description: '' });
  const [fallbackUrl, setFallbackUrl] = useState('');

  const update = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submit = (event) => {
    event.preventDefault();
    const url = whatsappLink(form);
    setFallbackUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="request-form section-space" aria-labelledby="request-title">
      <div className="container request-layout">
        <div className="request-copy" data-reveal>
          <span className="eyebrow">FALE SOBRE SUA NECESSIDADE</span>
          <h2 id="request-title">Conte à equipe<br />o que sua clínica precisa.</h2>
          <p>O formulário prepara uma mensagem no WhatsApp. Nenhuma informação é enviada ou armazenada por este site.</p>
        </div>
        <form className="request-fields" onSubmit={submit} data-reveal>
          <label htmlFor="request-name">Seu nome <span>(opcional)</span></label>
          <input
            id="request-name"
            autoComplete="name"
            maxLength={100}
            value={form.name}
            onChange={(event) => update('name', event.target.value)}
          />
          <label htmlFor="request-equipment">Equipamento</label>
          <input
            id="request-equipment"
            name="equipment"
            autoComplete="off"
            placeholder="Ex.: cadeira odontológica"
            maxLength={120}
            required
            value={form.equipment}
            onChange={(event) => update('equipment', event.target.value)}
          />
          <label htmlFor="request-description">Como podemos ajudar?</label>
          <textarea
            id="request-description"
            name="description"
            rows={3}
            maxLength={1600}
            placeholder="Descreva brevemente sua necessidade."
            required
            value={form.description}
            onChange={(event) => update('description', event.target.value)}
          />
          <button className="btn btn-primary request-submit" type="submit">
            Preparar mensagem no WhatsApp <ArrowUpRight size={17} />
          </button>
          {fallbackUrl && (
            <p className="form-status" role="status">
              Se o WhatsApp não abriu, <a href={fallbackUrl} target="_blank" rel="noopener noreferrer">abra a mensagem preparada</a>.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contato" aria-labelledby="contact-title">
      <div className="container contact-inner" data-reveal>
        <div>
          <span className="eyebrow eyebrow-light">FALE COM A NOSSA EQUIPE</span>
          <h2 id="contact-title">SOLICITE<br />UM ORÇAMENTO.</h2>
          <p>Fale com nossa equipe e encontre a melhor solução para sua clínica.</p>
        </div>
        <a className="btn btn-white" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          Entrar em contato pelo WhatsApp <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#inicio" aria-label="Reinke — voltar ao início">
              <img src={asset('reinke-logo.png')} alt="Reinke" loading="lazy" />
            </a>
            <p>Assistência Técnica Odontológica</p>
          </div>
          <div className="footer-contact">
            <span className="footer-label">CONTATO</span>
            <a href={`tel:${COMPANY.phoneHref}`}><Phone size={16} />{COMPANY.phoneDisplay}</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />WhatsApp</a>
            <a href={`mailto:${COMPANY.email}`}><Mail size={16} />{COMPANY.email}</a>
            <span className="footer-address"><MapPin size={16} /><span>{COMPANY.address}<br />{COMPANY.city}</span></span>
          </div>
          <div className="footer-navigation">
            <span className="footer-label">NAVEGAÇÃO</span>
            {NAV.map(({ label, href }) => <a href={href} key={href}>{label}</a>)}
            <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={16} />Instagram</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Reinke Assistência Técnica</span>
          <span>Itajubá · Minas Gerais</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Solutions />
        <Equipment />
        <About />
        <RequestForm />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
