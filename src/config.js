// Dados obtidos do site oficial reinkeat.com.br e fontes de contato públicas.
// Antes de publicar definitivamente, confirme telefone, email e links com a Reinke.
export const COMPANY = {
  name: 'Reinke Assistência Técnica',
  phoneDisplay: '(35) 3622-4392',
  phoneHref: '+553536224392',
  email: 'socialsreinke@gmail.com',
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
  whatsapp: '5535988713429',
};

export const whatsappLink = ({ name = '', equipment = '', description = '' } = {}) => {
  const details = [
    ['Meu nome', name],
    ['Equipamento', equipment],
    ['Descrição', description],
  ]
    .filter(([, value]) => value.trim())
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n');
  const message = `Olá! Vim pelo site da Reinke e gostaria de falar sobre assistência técnica odontológica.${details ? `\n\n${details}` : ''}`;
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
};
