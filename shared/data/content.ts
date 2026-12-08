/** Conteúdo editorial compartilhado (depoimentos, avaliações, especialidades, FAQs). */

export interface Testimonial {
  name: string;
  detail: string;
  quote: string;
  image: string;
  topic: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Marlene Santos",
    detail: "62 anos",
    quote: "Achei que os implantes dentários iam doer e seriam bem caros, mas decidi averiguar e olha o que eu descobri… Foi a melhor decisão que tomei!",
    image: "depoimento-marlene-santos",
    topic: "Implantes dentários",
  },
  {
    name: "Família Oliveira",
    detail: "Três gerações",
    quote: "Nossa família toda se trata na Brito Odontologia! Desde a vovó até a neta, todas ficaram com sorrisos lindos. Recomendamos de coração!",
    image: "depoimento-familia-oliveira",
    topic: "Família",
  },
  {
    name: "Oseas da Silva",
    detail: "68 anos",
    quote: "Depois de anos sem conseguir mastigar direito, hoje posso comer de tudo! A transformação foi incrível e mudou minha qualidade de vida.",
    image: "depoimento-oseas-da-silva",
    topic: "Reabilitação oral",
  },
  {
    name: "José Donizete de Oliveira",
    detail: "45 anos",
    quote: "O atendimento é excepcional! Me senti seguro durante todo o processo. Hoje tenho orgulho do meu sorriso e recomendo para todos.",
    image: "depoimento-jose-donizete-de-oliveira",
    topic: "Implantes e próteses",
  },
  {
    name: "Amélia Inocencio Soares",
    detail: "74 anos",
    quote: "Nunca pensei que aos 74 anos teria um sorriso tão bonito! A Dra. Suzi e sua equipe são anjos. Muito obrigada por tudo!",
    image: "depoimento-amelia-inocencio-soares",
    topic: "Prótese dentária",
  },
  {
    name: "Vinicius Santiago Pereira",
    detail: "28 anos",
    quote: "A avaliação na Brito Odontologia para Invisalign foi ótima! Equipe atenciosa, esclareceu tudo e mostrou a simulação do meu sorriso. Super recomendo!",
    image: "depoimento-vinicius-santiago-pereira",
    topic: "Invisalign",
  },
  {
    name: "Dorival José Pereira",
    detail: "Prótese protocolo",
    quote: "Anos com dentes ruins, sem comer ou sorrir. A equipe da Brito indicou prótese protocolo. Hoje sorrio, como bem e me sinto ótimo!",
    image: "depoimento-dorival-jose-pereira",
    topic: "Prótese protocolo",
  },
  {
    name: "Maria Aparecida de Souza",
    detail: "73 anos",
    quote: "Fui muito bem cuidada na Brito! Atendimento incrível e um sorriso que me enche de alegria.",
    image: "depoimento-maria-aparecida-de-souza",
    topic: "Atendimento",
  },
  {
    name: "José Carlos da Silva",
    detail: "68 anos",
    quote: "Nunca imaginei que ir ao dentista pudesse ser tão bom. Atendimento excelente e sem dor!",
    image: "depoimento-jose-carlos-da-silva",
    topic: "Atendimento",
  },
  {
    name: "Luzia Pereira dos Santos Nascimento",
    detail: "58 anos",
    quote: "Tinha vergonha de sorrir. Agora, meu espelho virou meu amigo!",
    image: "depoimento-luzia-pereira-dos-santos",
    topic: "Estética do sorriso",
  },
];

export interface Review {
  name: string;
  text: string;
  image: string;
  topic: string;
}

export const REVIEWS: Review[] = [
  {
    name: "Gerson Donizete",
    topic: "Implante dentário",
    image: "avaliacao-gerson-donizete",
    text: "Fiz meu implante dentário na Brito Odontologia e estou extremamente satisfeito com o resultado. Desde o primeiro atendimento até a finalização do procedimento, fui tratado com profissionalismo, cuidado e atenção. Recomendo a Brito Odontologia com total confiança para quem busca qualidade e segurança no tratamento odontológico.",
  },
  {
    name: "Dorinéia Maciel Carvalho",
    topic: "Invisalign",
    image: "avaliacao-dorineia-maciel-carvalho",
    text: "Minha experiência com o Invisalign foi simplesmente incrível! Sempre tive receio de usar aparelho fixo por causa da estética e do desconforto, mas com o Invisalign tudo foi diferente. As placas são super discretas, confortáveis e quase ninguém percebia que eu estava usando. Em poucos meses já consegui ver resultados e o acompanhamento foi sempre muito atencioso. Hoje sorrio com confiança e não poderia estar mais feliz com a escolha. Recomendo de olhos fechados!",
  },
  {
    name: "Wiliam Marques",
    topic: "Extração de siso",
    image: "avaliacao-wiliam-marques",
    text: "Realizei a extração do siso na Brito Odontologia e tive uma experiência muito tranquila. Antes do procedimento, recebi todas as orientações necessárias e me senti seguro com a equipe, que foi extremamente atenciosa e profissional. A cirurgia foi rápida, com anestesia eficaz e uma recuperação mais leve do que eu imaginava. Recomendo a Brito Odontologia para quem precisa remover o siso com conforto e segurança.",
  },
];

export const INVISALIGN_REVIEWS: Review[] = [
  {
    name: "Rossana",
    topic: "Invisalign",
    image: "avaliacao-invisalign-rossana",
    text: "Estou encantada com o resultado do meu tratamento com Invisalign na Brito Odontologia! Desde a primeira consulta até o acompanhamento final, tudo foi feito com muito cuidado e profissionalismo. Meus dentes ficaram perfeitos e sem precisar usar aparelho metálico!",
  },
  {
    name: "Vinicius",
    topic: "Invisalign",
    image: "invisalign-paciente-vinicius",
    text: "Escolhi o Invisalign por ser discreto e mais confortável, e a equipe da Brito me passou muita confiança. Fui muito bem atendido em todas as consultas e adorei poder acompanhar a evolução pelo aplicativo. Recomendo demais!",
  },
  {
    name: "Rogério",
    topic: "Invisalign",
    image: "avaliacao-invisalign-rogerio",
    text: "Fazer Invisalign na Brito Odontologia foi uma das melhores decisões que tomei. A Dra. Suzi explicou tudo com clareza e me senti muito seguro durante todo o processo. O resultado superou minhas expectativas e sem nenhum desconforto!",
  },
];

export interface Specialty {
  name: string;
  text: string;
  image: string;
}

export const SPECIALTIES: Specialty[] = [
  { name: "Limpeza e prevenção", image: "especialidade-limpeza-e-prevencao", text: "Limpeza profissional, aplicação de flúor e orientações de higiene bucal para prevenir problemas futuros." },
  { name: "Tratamento de cáries", image: "especialidade-tratamento-de-caries", text: "Remoção de cáries e restaurações estéticas com materiais de alta qualidade para devolver a função e a estética ao dente." },
  { name: "Tratamento de gengivas", image: "especialidade-tratamento-de-gengivas", text: "Tratamentos para gengivite, periodontite e outras condições que afetam a saúde das gengivas." },
  { name: "Clareamento dental", image: "especialidade-clareamento-dental", text: "Procedimentos de clareamento dental profissional para um sorriso mais branco e radiante." },
  { name: "Tratamento de canal", image: "especialidade-tratamento-de-canal", text: "Procedimento para tratar infecções no interior do dente, preservando sua estrutura natural." },
  { name: "Cirurgia oral", image: "especialidade-cirurgia-oral", text: "Extrações dentárias, remoção de sisos e outros procedimentos cirúrgicos realizados com segurança e precisão." },
  { name: "Facetas e lentes de contato", image: "especialidade-facetas-e-lentes", text: "Lâminas finas de porcelana ou resina fixadas na parte da frente dos dentes para melhorar a estética do sorriso." },
  { name: "Diagnóstico e exames", image: "especialidade-diagnostico-e-exames", text: "Raios-X e exames bucais para detectar cáries, doenças gengivais e outras condições." },
  { name: "Emergências dentárias", image: "especialidade-emergencias-dentarias", text: "Atendimento rápido para casos de dor, trauma dental, infecções e outras situações que pedem atenção imediata." },
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQ_IMPLANTES: Faq[] = [
  { q: "O que são implantes dentários?", a: "Implantes dentários são raízes artificiais de titânio inseridas no osso maxilar para substituir dentes perdidos. Sobre eles são colocadas próteses dentárias que imitam os dentes naturais." },
  { q: "O procedimento de implante é doloroso?", a: "Não. O procedimento é feito com anestesia local e, em alguns casos, sedação. Depois, é normal sentir um leve desconforto, controlado com a medicação prescrita pelo dentista." },
  { q: "Quanto tempo dura um implante dentário?", a: "Com os cuidados adequados, os implantes dentários podem durar a vida toda. É importante manter uma boa higiene bucal e visitar o dentista regularmente para check-ups." },
  { q: "Qualquer pessoa pode fazer implantes?", a: "A maioria das pessoas pode receber implantes, desde que tenha boa saúde geral e bucal. Em alguns casos é preciso um procedimento prévio, como enxerto ósseo. Uma avaliação completa define se você é candidato ao tratamento." },
  { q: "Quanto tempo leva todo o processo de implante?", a: "Varia de acordo com cada caso. Em geral, depois da colocação do implante é preciso aguardar de 3 a 6 meses para a osseointegração (fusão do implante ao osso) antes de colocar a prótese definitiva." },
  { q: "Como devo cuidar dos meus implantes?", a: "Os cuidados são os mesmos dos dentes naturais: escovação adequada, fio dental, enxaguante bucal e visitas regulares ao dentista. Nossa equipe passa instruções específicas para o seu caso." },
];

export const FAQ_APARELHOS: Faq[] = [
  { q: "Qual a diferença entre aparelhos tradicionais e alinhadores invisíveis?", a: "O aparelho tradicional usa braquetes e fios fixos nos dentes, metálicos ou cerâmicos, e é indicado inclusive para casos complexos. Os alinhadores invisíveis são placas transparentes, removíveis e feitas sob medida, que movimentam os dentes de forma discreta. Na avaliação indicamos a melhor opção para o seu caso." },
  { q: "Quanto tempo dura o tratamento com alinhadores invisíveis?", a: "O tempo varia de acordo com a complexidade do caso, mas geralmente fica entre 6 e 18 meses. Uma avaliação personalizada determina o tempo necessário para o seu sorriso." },
  { q: "Os alinhadores invisíveis são desconfortáveis?", a: "Os alinhadores invisíveis costumam ser mais confortáveis que os aparelhos tradicionais, porque não têm fios ou braquetes que possam irritar a boca." },
  { q: "Posso comer e beber normalmente com alinhadores?", a: "Os alinhadores devem ser retirados para comer ou beber qualquer coisa além de água, para evitar manchas e danos." },
  { q: "Com que frequência preciso visitar o dentista durante o tratamento?", a: "As consultas geralmente são agendadas a cada 4 a 8 semanas para acompanhar o progresso e ajustar o tratamento quando necessário." },
  { q: "Os alinhadores invisíveis são adequados para todos?", a: "São indicados para a maioria dos casos de alinhamento dental, mas o dentista avalia se são a melhor opção para o seu caso específico." },
];

export const FAQ_INVISALIGN: Faq[] = [
  { q: "O Invisalign dói?", a: "Não. Ele é muito mais confortável que os aparelhos convencionais. Pode haver um leve desconforto no início de cada troca de alinhador, mas é totalmente suportável." },
  { q: "Quanto tempo dura o tratamento com Invisalign?", a: "O tempo varia de acordo com a complexidade do caso, mas geralmente fica entre 6 e 18 meses. Uma avaliação personalizada determina o tempo necessário para o seu sorriso." },
  { q: "Os alinhadores Invisalign são desconfortáveis?", a: "Os alinhadores costumam ser mais confortáveis que os aparelhos tradicionais, porque não têm fios ou braquetes que possam irritar a boca." },
  { q: "Posso comer e beber com o Invisalign?", a: "Não é recomendado comer ou beber (exceto água) usando os alinhadores. Como eles são removíveis, você tira para comer, beber e escovar os dentes com liberdade." },
  { q: "Com que frequência preciso ir ao dentista durante o tratamento?", a: "As consultas geralmente são agendadas a cada 4 a 8 semanas para acompanhar o progresso e ajustar o tratamento quando necessário." },
  { q: "Invisalign é indicado para qualquer idade?", a: "Sim. Adolescentes e adultos podem usar Invisalign. A avaliação com nossa equipe define a melhor estratégia para o seu caso." },
];

export const FAQ_GERAL: Faq[] = [
  { q: "Onde ficam as clínicas da Brito Odontologia?", a: "Temos duas unidades no Sul de Minas: em Varginha, na Rua Santa Cruz, 739 (Térreo do Ed. Centro Médico Marcos Frota II, Centro), e em Poços de Caldas, na Rua Prefeito Chagas, 239, sala 21, Centro." },
  { q: "A Brito Odontologia aceita convênio?", a: "Não. Para manter o nível de qualidade no atendimento, a Brito Odontologia não trabalha com convênios odontológicos." },
  { q: "Qual o horário de atendimento?", a: "As duas unidades atendem de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h." },
  { q: "Quais tratamentos a Brito Odontologia oferece?", a: "Implantes dentários, próteses (incluindo prótese protocolo), aparelhos ortodônticos, alinhadores invisíveis e Invisalign, além de limpeza, tratamento de cáries e gengivas, clareamento, canal, cirurgia oral, facetas e lentes de contato, exames e emergências." },
  { q: "Quem é a responsável técnica da clínica?", a: "A Dra. Suzi Brito, cirurgiã-dentista com mais de 20 anos de experiência, registrada no CRO-MG sob o número 28811." },
  { q: "Como agendar uma consulta?", a: "Pelo WhatsApp da unidade escolhida, pelo telefone (Varginha: (35) 3212-3461; Poços de Caldas: (35) 3721-8416) ou pelo formulário deste site." },
];

export const PILLARS = [
  { title: "Equipe experiente", text: "Profissionais altamente qualificados, prontos para oferecer o melhor atendimento.", icon: "team" },
  { title: "Tecnologia de ponta", text: "Equipamentos modernos para diagnósticos precisos e tratamentos eficazes.", icon: "tech" },
  { title: "Atendimento humanizado", text: "Cada paciente é tratado com atenção e cuidado especiais, com conforto e confiança.", icon: "heart" },
] as const;

export const INVISALIGN_PILLARS = [
  { title: "Especialistas certificados em Invisalign", text: "Profissionais treinados e certificados para um planejamento preciso e personalizado.", icon: "badge" },
  { title: "Tecnologia 3D avançada", text: "Escaneamento digital sem moldes para simular seu novo sorriso antes do tratamento começar.", icon: "scan" },
  { title: "Conforto e estética", text: "Alinhadores quase invisíveis, removíveis e confortáveis, sem fios ou metais.", icon: "aligner" },
] as const;
