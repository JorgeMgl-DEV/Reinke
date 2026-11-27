// Dados obtidos do site oficial reinkeat.com.br e fontes de contato públicas.
// Antes de publicar definitivamente, confirme telefone, email e links com a Reinke.
export const COMPANY = {
  name: 'Reinke Assistência Técnica',
  phoneDisplay: '(35) 3622-4392',
  phoneHref: '+553536224392',
  email: 'assistenciatecnica1@reinkeat.com.br',
  address: 'Rua José Verano da Silva, 101 — Cruzeiro',
  city: 'Itajubá, MG',
  zip: '37500-208',
  hours: [
    'Segunda a quinta: 8h às 18h',
    'Sexta-feira: 8h às 16h',
    'Sábado: fechado',
  ],
  website: 'https://reinkeat.com.br/',
  instagram: 'https://www.instagram.com/reinkeassistencia/',
  whatsapp: '', // Informe apenas após confirmar o número oficial da empresa.
};

export const emailLink = ({ name = '', equipment = '', description = '' } = {}) => {
  const subject = `Solicitação de atendimento — ${equipment || 'Equipamento odontológico'}`;
  const body = `Olá, equipe Reinke!\n\nMeu nome: ${name}\nEquipamento: ${equipment}\nDescrição: ${description}\n\nAguardo orientações.\n`;
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
