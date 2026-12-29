export interface KnowledgeChunk {
  id: string;
  category: 
    | 'HOSTEL'
    | 'LOCALIZACAO'
    | 'ACOMODACOES'
    | 'COMODIDADES'
    | 'CHECKIN_CHECKOUT'
    | 'REGRAS'
    | 'FAQ'
    | 'TURISMO'
    | 'ATENDIMENTO'
    | 'RESERVA';
  title: string;
  content: string;
  keywords: string[];
}

export const BASE_HOSTEL_KNOWLEDGE: KnowledgeChunk[] = [
  {
    id: "hostel-001",
    category: "HOSTEL",
    title: "Sobre o Base Hostel",
    content: "O Base Hostel é um hostel acolhedor e autêntico localizado em um casarão histórico amplo e restaurado no coração de Belém do Pará. Focado em convivência, hospitalidade e conexão entre viajantes do mundo todo.",
    keywords: ["base", "hostel", "sobre", "casarão", "casarao", "historia", "histórico", "proposta", "ambiente", "atmosfera", "quem somos"]
  },
  {
    id: "localizacao-001",
    category: "LOCALIZACAO",
    title: "Endereço e Bairro",
    content: "O Base Hostel fica na Rua Gama Abreu, 138 - Bairro Batista Campos, Belém - PA. Uma localização central privilegiada, segura e arborizada, ideal para se locomover a pé ou de transporte público.",
    keywords: ["endereco", "endereço", "rua", "onde fica", "localizacao", "localização", "bairro", "batista campos", "gama abreu", "como chegar", "mapa", "cidade", "belem", "belém"]
  },
  {
    id: "turismo-001",
    category: "TURISMO",
    title: "Pontos Turísticos Próximos",
    content: "O Base Hostel fica próximo aos principais pontos turísticos e culturais de Belém: Theatro da Paz (Praça da República), Estação das Docas, Mercado Ver-o-Peso e Basílica Santuário de Nazaré.",
    keywords: ["turismo", "theatro da paz", "docas", "estação das docas", "ver-o-peso", "mercado", "basilica", "basílica", "nazaré", "pontos turisticos", "passeios", "perto"]
  },
  {
    id: "acomodacoes-001",
    category: "ACOMODACOES",
    title: "Tipos de Quarto e Acomodações",
    content: "O Base Hostel oferece 4 opções de acomodação: 1) Dormitório Misto compartilhado (até 8 pessoas com beliches em madeira e lockers individuais); 2) Dormitório Feminino compartilhado (até 6 pessoas exclusivo para mulheres); 3) Quarto Privativo (cama de casal, ideal para 2 pessoas); 4) Quarto Familiar (espaço privativo acolhedor para até 4 pessoas). Todas as acomodações possuem ar-condicionado.",
    keywords: ["quarto", "quartos", "dormitorio", "dormitório", "misto", "feminino", "privativo", "familiar", "camas", "beliche", "acomodacao", "acomodações", "suite", "suíte"]
  },
  {
    id: "comodidades-001",
    category: "COMODIDADES",
    title: "Comodidades e Estrutura",
    content: "O hostel oferece: ar-condicionado em todas as acomodações, Wi-Fi gratuito de alta velocidade em todas as áreas, café da manhã opcional (pago à parte, R$ 25 por pessoa/dia, servido das 7h30 às 10h, não incluso na diária), cozinha compartilhada totalmente equipada para preparar refeições, amplas áreas comuns e de convivência, entrada com reconhecimento facial (só hóspedes cadastrados entram no casarão), armários individuais com chave para guardar bagagem e estação de trabalho (mesa com tomadas para trabalhar com o notebook).",
    keywords: ["comodidades", "servicos", "serviços", "cafe", "café", "cafe da manha", "café da manhã", "ar condicionado", "ar-condicionado", "climatizado", "wifi", "wi-fi", "internet", "cozinha", "cozinha compartilhada", "geladeira", "locker", "lockers", "armario", "armário", "reconhecimento facial", "segurança", "estação de trabalho", "notebook", "home office", "chave"]
  },
  {
    id: "checkin-001",
    category: "CHECKIN_CHECKOUT",
    title: "Check-in, Check-out e Recepção",
    content: "O check-in e check-out oficiais são gerenciados diretamente pelo sistema HQBeds. Para horários específicos de entrada antecipada (early check-in) ou saída tardia (late check-out) e guarda de bagagens, nossa equipe atende via WhatsApp.",
    keywords: ["checkin", "check-in", "checkout", "check-out", "horario", "horário", "chegada", "saida", "saída", "bagagem", "malas", "guardar mala"]
  },
  {
    id: "regras-001",
    category: "REGRAS",
    title: "Regras Gerais e Convivência",
    content: "Para dormitórios compartilhados com lockers individuais, recomendamos trazer seu próprio cadeado. Políticas de cancelamento, pagamento e condições de estadia são definidas e confirmadas no momento da reserva no motor oficial HQBeds.",
    keywords: ["regras", "politica", "política", "cancelamento", "cadeado", "seguranca", "segurança", "pagamento", "normas", "animais", "pet", "crianca", "criança"]
  },
  {
    id: "reserva-001",
    category: "RESERVA",
    title: "Motor Oficial de Reservas (HQBeds)",
    content: "Todas as consultas de valores em tempo real, tarifas promocionais, disponibilidade exata de camas e confirmação de reserva são feitas exclusivamente pelo motor oficial HQBeds: https://booking.hqbeds.com.br/basehostel.",
    keywords: ["reserva", "reservar", "preco", "preço", "valor", "valores", "tarifa", "tarifas", "custo", "quanto custa", "desconto", "vaga", "vagas", "disponibilidade", "disponivel", "disponível", "hqbeds", "pagar", "comprar"]
  },
  {
    id: "atendimento-001",
    category: "ATENDIMENTO",
    title: "Canais de Contato e Atendimento Humano",
    content: "Para falar diretamente com a equipe do Base Hostel: WhatsApp Oficial (91) 98550-7873 (link: https://wa.me/5591985507873) ou E-mail: jorgeneto.j@gmail.com. Endereço: Rua Gama Abreu, 138 - Batista Campos, Belém - PA.",
    keywords: ["contato", "telefone", "whatsapp", "whats", "zap", "email", "e-mail", "falar com atendente", "humano", "falar com alguem", "falar com alguém", "duvida", "dúvida", "ajuda", "suporte"]
  },
  {
    id: "faq-001",
    category: "FAQ",
    title: "Perguntas Frequentes",
    content: "O Base Hostel aceita viajantes individuais, grupos e famílias. Possui ambientes seguros e preparados com Wi-Fi, ar-condicionado e café da manhã opcional (pago à parte, R$ 25 por pessoa/dia, servido das 7h30 às 10h) no coração de Belém.",
    keywords: ["faq", "perguntas", "duvidas frequentes", "dúvidas frequentes", "grupo", "grupos", "individual", "sozinho", "mochileiro"]
  }
];
