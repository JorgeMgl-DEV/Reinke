import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight, ArrowRight, ArrowDownRight, ChevronDown, Menu, X, Phone,
  Mail, MapPin, Clock3, MoveUpRight, Settings2, Wrench, ClipboardCheck,
  Armchair, Gauge, ScanLine, Microscope, Check, Plus, ArrowUp,
  ExternalLink, Instagram, Send, ShieldCheck, MessageCircle,
} from 'lucide-react';
import { COMPANY, whatsappLink } from './config';

const asset = (name) => `/assets/${name}`;
const NAV = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Equipamentos', href: '#equipamentos' },
  { label: 'Contato', href: '#contato' },
];
const SERVICES = [
  {
    no: '01', title: 'Instalação', icon: Settings2,
    desc: 'Atenção técnica desde a montagem e a integração dos equipamentos à estrutura do consultório.',
    keyword: 'COMEÇO CERTO',
  },
  {
    no: '02', title: 'Manutenção', icon: ClipboardCheck,
    desc: 'Serviços técnicos para acompanhar as condições de funcionamento dos equipamentos odontológicos.',
    keyword: 'CUIDADO CONTÍNUO',
  },
  {
    no: '03', title: 'Reparo', icon: Wrench,
    desc: 'Assistência especializada para avaliação e reparo de equipamentos que apresentam problemas.',
    keyword: 'ATENÇÃO AO DETALHE',
  },
];
const CATEGORIES = [
  {
    label: 'Consultório', index: '01', icon: Armchair,
    title: 'A estrutura central do atendimento.',
    description: 'Equipamentos essenciais à rotina clínica, com particularidades de instalação, funcionamento e manutenção.',
    examples: ['Cadeiras odontológicas', 'Equipos', 'Refletores', 'Mochos'],
    image: 'hero-clinica.webp',
  },
  {
    label: 'Ar e sucção', index: '02', icon: Gauge,
    title: 'Sistemas que trabalham nos bastidores.',
    description: 'Infraestrutura pneumática e de sucção utilizada em diferentes etapas dos procedimentos odontológicos.',
    examples: ['Compressores', 'Bombas de vácuo'],
    image: 'tecnologia-clinica.webp',
  },
  {
    label: 'Esterilização', index: '03', icon: ShieldCheck,
    title: 'Tecnologia essencial ao processamento.',
    description: 'Assistência técnica para equipamentos empregados no processamento de instrumentais odontológicos.',
    examples: ['Autoclaves'],
    image: 'hero-clinica.webp',
  },
  {
    label: 'Peças de mão', index: '04', icon: Wrench,
    title: 'Precisão nos instrumentos rotatórios.',
    description: 'Componentes que exigem atenção às particularidades de cada modelo e fabricante.',
    examples: ['Alta rotação', 'Contra-ângulos', 'Micromotores', 'Peças retas'],
    image: 'fotopolimerizador.webp',
  },
  {
    label: 'Tecnologia e imagem', index: '05', icon: ScanLine,
    title: 'Equipamentos para diferentes aplicações.',
    description: 'Soluções técnicas para dispositivos de iluminação, profilaxia e diagnóstico por imagem.',
    examples: ['Fotopolimerizadores', 'Equipamentos de profilaxia', 'Raios-X periapicais e panorâmicos', 'Negatoscópios', 'Amalgamadores'],
    image: 'fotopolimerizador.webp',
  },
];

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible')); return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) { target.classList.add('is-visible'); obs.unobserve(target); }
      });
    }, { rootMargin: '0px 0px -50px 0px', threshold: 0.08 });
    nodes.forEach((node) => obs.observe(node));
    return () => obs.disconnect();
  }, []);
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onEscape = (ev) => ev.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onEscape);
    return () => document.removeEventListener('keydown', onEscape);
  }, [open]);
  return <>
    <div className="top-strip"><span>SUPORTE TÉCNICO PARA A ODONTOLOGIA</span><span>ITAJUBÁ · MINAS GERAIS</span></div>
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#inicio" className="brand" aria-label="Reinke — início" onClick={() => setOpen(false)}>
          <img src={asset('reinke-logo.png')} alt="Reinke Assistência Técnica Especializada" />
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {NAV.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a href="#contato" className="btn btn-blue desktop-cta">Solicitar atendimento <ArrowUpRight size={16}/></a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
    {open && <div className="mobile-menu" id="mobile-menu"><nav aria-label="Navegação móvel">{NAV.map((i) => <a href={i.href} key={i.href} onClick={() => setOpen(false)}>{i.label}<ArrowUpRight size={20}/></a>)}<a href={`tel:${COMPANY.phoneHref}`} className="mobile-call" onClick={() => setOpen(false)}><Phone size={18}/> Ligar para a Reinke</a></nav></div>}
  </>;
}

function Hero() {
  return <section id="inicio" className="hero">
    <div className="hero-grid" aria-hidden="true" />
    <div className="container hero-layout">
      <div className="hero-content">
        <div className="eyebrow eyebrow-light"><span className="eyebrow-line"/>ASSISTÊNCIA TÉCNICA ESPECIALIZADA</div>
        <h1>TECNOLOGIA<br/>QUE EXIGE<br/><em>PRECISÃO<span className="hero-dot">.</span></em></h1>
        <p>Instalação, manutenção e reparo de equipamentos odontológicos. Conhecimento técnico aplicado às necessidades do consultório.</p>
        <div className="hero-actions">
          <a className="btn btn-white" href="#servicos">Conheça nossos serviços <ArrowUpRight size={19}/></a>
          <a className="text-link hero-link" href="#contato">Entrar em contato <ArrowRight size={17}/></a>
        </div>
        <div className="hero-bottom-data" aria-label="Informações da empresa">
          <div><span>DESDE</span><strong>1987</strong></div>
          <div className="hero-stat-divider" />
          <div><span>BASE EM</span><strong>ITAJUBÁ / MG</strong></div>
        </div>
      </div>
      <div className="hero-visual" aria-label="Equipamento odontológico em ambiente clínico">
        <div className="hero-image-wrap"><img src={asset('hero-clinica.webp')} alt="Equipamento odontológico em um consultório" fetchPriority="high"/></div>
        <div className="hero-picture-label"><span>REINKE / 01</span><span>ENGENHARIA DE DETALHES</span></div>
        <div className="hero-orbit" aria-hidden="true" />
      </div>
    </div>
    <div className="hero-edge">01 / EMPRESA</div>
  </section>;
}

function Intro() {
  return <section className="intro-section" id="sobre">
    <div className="container intro-layout">
      <div className="section-label" data-reveal><span className="tiny-sq" /> QUEM SOMOS <span className="label-number">/ 01</span></div>
      <div className="intro-main" data-reveal>
        <h2>UMA ROTINA CLÍNICA TEM MUITOS DETALHES.<br/><span>A PARTE TÉCNICA É UM DELES.</span></h2>
        <div className="intro-foot"><p>A Reinke atua com assistência técnica em equipamentos odontológicos desde outubro de 1987. Uma trajetória ligada ao conhecimento, à dedicação e ao trabalho transparente.</p><a className="inline-action" href="#equipamentos">Explore os equipamentos <ArrowUpRight size={18}/></a></div>
      </div>
    </div>
  </section>;
}

function Services() {
  return <section className="services section-pad" id="servicos">
    <div className="container">
      <div className="section-head" data-reveal>
        <div><div className="eyebrow"><span className="eyebrow-line"/> NOSSA ATUAÇÃO / 02</div><h2>DO PRIMEIRO<br/>AJUSTE AO <span>PRÓXIMO PASSO.</span></h2></div>
        <p>Três frentes de atuação para diferentes necessidades dos equipamentos da sua clínica.</p>
      </div>
      <div className="service-grid">
        {SERVICES.map(({ no, title, icon: Icon, desc, keyword }) => <article key={no} className="service-card" data-reveal>
          <div className="service-top"><span>{no} / SERVIÇOS</span><Icon size={29} strokeWidth={1.5}/></div>
          <div className="service-middle"><h3>{title}</h3><p>{desc}</p></div>
          <div className="service-footer"><span>{keyword}</span><ArrowUpRight size={22}/></div>
        </article>)}
      </div>
    </div>
  </section>;
}

function Equipments() {
  const [active, setActive] = useState(0);
  const c = CATEGORIES[active]; const Icon = c.icon;
  return <section className="equipment-section section-pad" id="equipamentos">
    <div className="container">
      <div className="section-head equipment-head" data-reveal>
        <div><div className="eyebrow"><span className="eyebrow-line"/> UNIVERSO ODONTOLÓGICO / 03</div><h2>EQUIPAMENTOS<br/><span>SÃO NOSSO ASSUNTO.</span></h2></div>
        <p>Conheça as categorias de equipamentos contempladas pelos serviços informados pela Reinke.</p>
      </div>
      <div className="equipment-board" data-reveal>
        <div className="equipment-tabs" role="tablist" aria-label="Categorias de equipamentos">
          {CATEGORIES.map(({ label, index, icon: TabIcon }, i) => <button key={label} type="button" role="tab" id={`category-tab-${i}`} aria-selected={i===active} aria-controls="category-panel" className={`equipment-tab ${i===active ? 'active' : ''}`} onClick={() => setActive(i)}>
            <span className="equipment-tab-index">{index}</span><TabIcon size={22} strokeWidth={1.6}/><span>{label}</span><ArrowUpRight className="equipment-tab-arrow" size={20}/>
          </button>)}
        </div>
        <div className="equipment-detail" id="category-panel" role="tabpanel" aria-labelledby={`category-tab-${active}`} key={active}>
          <div className="equipment-detail-top"><span className="mono">CATEGORIA / {c.index}</span><Icon size={30} strokeWidth={1.4}/></div>
          <h3>{c.title}</h3><p>{c.description}</p>
          <div className="equipment-chip-grid">{c.examples.map((x) => <span key={x}><Check size={15}/>{x}</span>)}</div>
          <img src={asset(c.image)} alt={active===4 ? 'Fotopolimerizador odontológico' : 'Representação de tecnologia e equipamentos odontológicos'} loading="lazy" className="equipment-detail-photo"/>
        </div>
      </div>
    </div>
  </section>;
}

function Editorial() {
  return <section className="editorial-section" aria-label="Compromisso técnico">
    <div className="editorial-image" role="img" aria-label="Equipamento odontológico em destaque" />
    <div className="editorial-panel"><div className="eyebrow eyebrow-light"><span className="eyebrow-line"/> VISÃO TÉCNICA / 04</div><h2>POR TRÁS DO<br/>EQUIPAMENTO,<br/><em>EXISTE UM<br/>SISTEMA.</em></h2><p>Do compressor ao equipamento de imagem, cada tecnologia tem suas especificidades. Por isso, a assistência técnica exige atenção aos detalhes de cada aplicação.</p><a href="#contato" className="btn btn-outline-light">Falar com a equipe <ArrowUpRight size={18}/></a></div>
  </section>;
}

function Steps() {
  return <section className="steps-section section-pad"><div className="container">
    <div className="steps-header" data-reveal><div className="eyebrow"><span className="eyebrow-line"/> ANTES DE ENTRAR EM CONTATO / 05</div><h2>UM BOM ATENDIMENTO<br/><span>COMEÇA COM INFORMAÇÃO.</span></h2><p>Alguns detalhes ajudam a explicar o que está acontecendo com seu equipamento.</p></div>
    <div className="steps-grid" data-reveal>
      {[
        {no:'01',title:'Identifique',desc:'Tenha em mãos o tipo e, se possível, o modelo do equipamento.'},
        {no:'02',title:'Descreva',desc:'Conte o que aconteceu e quais comportamentos foram observados.'},
        {no:'03',title:'Converse',desc:'Entre em contato para receber orientações sobre o atendimento.'},
      ].map((x) => <article className="step" key={x.no}><span>{x.no}</span><div className="step-line"/><h3>{x.title}</h3><p>{x.desc}</p></article>)}
    </div>
  </div></section>;
}

function Contact() {
  const [form, setForm] = useState({ name: '', equipment: '', description: '' });
  const [done, setDone] = useState(false);
  const update = (key, val) => setForm((old) => ({ ...old, [key]: val }));
  const submit = (e) => {e.preventDefault();setDone(true);window.open(whatsappLink(form), '_blank', 'noopener,noreferrer');};
  return <section className="contact-section" id="contato"><div className="container contact-layout">
    <div className="contact-content" data-reveal>
      <div className="eyebrow eyebrow-light"><span className="eyebrow-line"/> CONTATO / 06</div>
      <h2>O PRÓXIMO<br/><em>PASSO É</em><br/>CONVERSAR.</h2>
      <p>Tem uma necessidade técnica no seu consultório? Entre em contato com a Reinke.</p>
      <a href={`tel:${COMPANY.phoneHref}`} className="big-phone"><Phone size={26}/>{COMPANY.phoneDisplay}<ArrowUpRight size={25}/></a>
      <div className="contact-facts">
        <div><Mail size={18}/><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div>
        <div><MessageCircle size={18}/><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">Conversar pelo WhatsApp</a></div>
        <div><Instagram size={18}/><a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer">@reinkeassistencia</a></div>
        <div><MapPin size={18}/><a href="https://www.google.com/maps/search/?api=1&query=Rua+Jos%C3%A9+Verano+da+Silva+101+Itajub%C3%A1+MG" target="_blank" rel="noopener noreferrer">{COMPANY.address}<br/>{COMPANY.city}</a></div>
        <div><Clock3 size={18}/><span>{COMPANY.hours.map((h) => <React.Fragment key={h}>{h}<br/></React.Fragment>)}</span></div>
      </div>
    </div>
    <div className="contact-form-wrap" data-reveal>
      <div className="form-head"><div><span>FALE COM A REINKE</span><h3>Descreva sua necessidade.</h3></div><ArrowUpRight size={30}/></div>
      <p>Preencha os campos para preparar uma mensagem no WhatsApp. Nenhum dado é armazenado neste site.</p>
      <form onSubmit={submit}>
        <label htmlFor="client-name">Nome</label><input id="client-name" type="text" name="name" autoComplete="name" placeholder="Seu nome" required maxLength={100} value={form.name} onChange={(e) => update('name',e.target.value)}/>
        <label htmlFor="client-equipment">Equipamento</label><input id="client-equipment" type="text" name="equipment" placeholder="Ex.: cadeira odontológica" required maxLength={120} value={form.equipment} onChange={(e) => update('equipment',e.target.value)}/>
        <label htmlFor="client-description">O que está acontecendo?</label><textarea id="client-description" name="description" rows={4} placeholder="Descreva brevemente sua necessidade..." required maxLength={1600} value={form.description} onChange={(e) => update('description',e.target.value)}/>
        <button className="btn btn-blue send-btn" type="submit">Enviar pelo WhatsApp <Send size={18}/></button>
        {done && <small className="form-note" role="status">Se o WhatsApp não abriu automaticamente, use o link informado ao lado.</small>}
      </form>
    </div>
  </div></section>;
}

function Footer() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {const f=()=>setShowTop(window.scrollY>600);window.addEventListener('scroll',f,{passive:true});return ()=>window.removeEventListener('scroll',f)}, []);
  return <footer className="footer"><div className="container"><div className="footer-main"><div><img src={asset('reinke-logo.png')} alt="Reinke" className="footer-logo"/><p>Assistência técnica especializada em equipamentos odontológicos.</p></div><div className="footer-links"><a href="#sobre">Empresa</a><a href="#servicos">Serviços</a><a href="#equipamentos">Equipamentos</a><a href="#contato">Contato</a></div><div className="footer-social"><span>ACOMPANHE A REINKE</span><a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram Reinke"><Instagram size={22}/> Instagram <ArrowUpRight size={15}/></a><a href={COMPANY.website} target="_blank" rel="noopener noreferrer"><ExternalLink size={19}/> Site institucional atual <ArrowUpRight size={15}/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} REINKE ASSISTÊNCIA TÉCNICA</span><span>ITAJUBÁ · MINAS GERAIS</span></div></div>{showTop && <a className="back-top" href="#inicio" aria-label="Voltar ao início"><ArrowUp size={20}/></a>}</footer>;
}

export default function App(){useReveal();return <><Header/><main><Hero/><Intro/><Services/><Equipments/><Editorial/><Steps/><Contact/></main><Footer/></>}
