export type HealthNewsItem = {
  title: string
  summary: string
  source_name: string
  date: string
  url: string
}

export type HealthNewsTopic = {
  title: string
  news: HealthNewsItem[]
}

export type HealthNewsTopicKey =
  | 'sus'
  | 'dengue'
  | 'vacinacao'
  | 'mental'
  | 'cancer'
  | 'habitos'

/**
 * Notícias curadas manualmente (julho de 2026). Única fonte de dados
 * para o NewsDialog — não inventar itens além destes.
 */
export const HEALTH_NEWS: Record<HealthNewsTopicKey, HealthNewsTopic> = {
  sus: {
    title: 'SUS e atenção primária',
    news: [
      {
        title:
          'Novo PAC Saúde libera R$ 1,2 bilhão para construir 541 novas unidades de saúde',
        summary:
          'O governo federal liberou R$ 1,2 bilhão para a construção de 541 novas Unidades Básicas de Saúde, Centros de Atenção Psicossocial (Caps) e Centros Especializados em Reabilitação em 505 municípios brasileiros. É o maior repasse já feito de uma só vez pelo Novo PAC Saúde e deve beneficiar cerca de 11 milhões de pessoas, ampliando a estrutura física da atenção primária pelo país.',
        source_name: 'Ministério da Saúde / Governo Federal',
        date: 'abril de 2026',
        url: 'https://www.gov.br/saude/pt-br/assuntos/noticias/2026/abril/ministerio-da-saude-libera-r-1-2-bilhao-para-a-construcao-de-541-novas-unidades-de-saude-em-505-municipios-do-pais',
      },
      {
        title: 'Programa Mais Médicos cresce 99% e amplia acesso à atenção primária',
        summary:
          'O número de profissionais do Mais Médicos quase dobrou em três anos, passando de 13,7 mil para 27,3 mil médicos atuando em 4,5 mil municípios e atendendo cerca de 67 milhões de brasileiros. O reforço ajudou a elevar em 30% as consultas de atenção primária entre 2022 e 2025 e contribuiu para reduzir internações evitáveis, especialmente entre crianças e adultos.',
        source_name: 'Ministério da Saúde / Governo Federal',
        date: 'dezembro de 2025',
        url: 'https://www.gov.br/saude/pt-br/assuntos/noticias/2025/dezembro/programa-mais-medicos-cresce-99-e-amplia-acesso-a-atencao-primaria-em-4-5-mil-municipios-brasileiros',
      },
      {
        title: 'Atenção primária do SUS ganha reforço de quase 4 mil novas equipes',
        summary:
          'O Ministério da Saúde credenciou 3.953 novas equipes, serviços e incentivos de atenção primária em 1.878 municípios, incluindo equipes multiprofissionais, de Saúde da Família e de Saúde Bucal, além de novos polos da Academia da Saúde e unidades fluviais para populações ribeirinhas. O investimento soma R$ 362 milhões em 2025 e R$ 640,4 milhões previstos para 2026, reforçando a porta de entrada do cidadão no SUS.',
        source_name: 'Agência Gov (EBC)',
        date: 'maio de 2025',
        url: 'https://agenciagov.ebc.com.br/noticias/202505/ministerio-da-saude-credencia-3-9-mil-novas-equipes-e-servicos-na-atencao-primaria-do-sus',
      },
      {
        title: 'Balanço 2025 da Saúde: SUS fortalecido e atenção primária ampliada',
        summary:
          'O balanço oficial de 2025 mostra que o SUS chegou a 45,7 mil Unidades Básicas de Saúde em funcionamento e cresceu 30% nas consultas de atenção primária desde 2022, além de ampliar cirurgias eletivas e cobertura vacinal em 15 das 16 vacinas do calendário nacional. O período também marcou a certificação da OMS pela eliminação da transmissão vertical do HIV e queda de 13% na mortalidade por aids no país.',
        source_name: 'Agência Brasil (via Na Mídia/Fapesp)',
        date: '31/12/2025',
        url: 'https://namidia.fapesp.br/balanco-2025-saude-sus-fortalecido-atendimento-ampliado-e-combate-a-desinformacao/660927',
      },
    ],
  },
  dengue: {
    title: 'Dengue e arboviroses',
    news: [
      {
        title: 'Brasil registra queda de 75% nos casos de dengue em 2026',
        summary:
          'O Ministério da Saúde informou que, entre janeiro e 11 de abril de 2026, o país notificou cerca de 227,5 mil casos prováveis de dengue, ante 916,4 mil no mesmo período de 2025. A pasta atribui a melhora à ampliação de ovitrampas (armadilhas contra o Aedes aegypti) em mais de 1,6 mil municípios e à vacinação de crianças e adolescentes de 10 a 14 anos, além do início dos testes-piloto da vacina de dose única do Butantan.',
        source_name: 'A8 Sergipe',
        date: '15/04/2026',
        url: 'https://a8se.com/noticias/saude/casos-de-dengue-caem-75-no-brasil-em-2026-aponta-ministerio-da-saude/',
      },
      {
        title: 'Brasil se aproxima dos 150 mil casos prováveis de dengue em 2026',
        summary:
          'Um balanço do Ministério da Saúde apontava 148,2 mil casos prováveis de dengue até 24 de março de 2026, com Goiás, São Paulo e Minas Gerais entre os estados mais afetados. O boletim também mostrou 16,5 mil casos de chikungunya e 3,7 mil de zika no mesmo período, reforçando que o combate ao Aedes aegypti precisa considerar as três arboviroses em conjunto.',
        source_name: 'Associação Paulista de Medicina (APM)',
        date: '24/03/2026',
        url: 'https://www.apm.org.br/brasil-se-aproxima-dos-150-mil-casos-provaveis-de-dengue-em-2026/',
      },
      {
        title: 'Vacina de dose única contra dengue do Butantan começa a ser aplicada',
        summary:
          'A Butantan-DV, primeira vacina do mundo contra dengue em dose única, foi aprovada pela Anvisa para pessoas de 12 a 59 anos e começou a ser aplicada em 2026 em municípios-piloto como Botucatu (SP) e Maranguape (CE). Estudos clínicos indicaram 74,7% de eficácia geral, 91,6% de proteção contra casos graves e 100% contra hospitalizações, com produção estimada em 30 milhões de doses ainda em 2026.',
        source_name: 'Estado de Minas (EM)',
        date: '20/01/2026',
        url: 'https://www.em.com.br/trends/2026/01/7337050-vacinacao-contra-dengue-quem-pode-tomar-a-vacina-de-dose-unica-e-quando.html',
      },
      {
        title: 'Brasil avança na implementação da vacina contra chikungunya',
        summary:
          'O Instituto Butantan, em parceria com a farmacêutica Valneva, iniciou em 2026 a implementação-piloto de uma vacina contra chikungunya de vírus vivo atenuado, a primeira desse tipo aprovada no país, destinada a adultos de 18 a 59 anos. Os estudos mostraram 98,1% de proteção um ano após a aplicação em dose única, mas a incorporação definitiva no SUS ainda depende de decisão do Programa Nacional de Imunizações.',
        source_name: 'Sociedade Brasileira de Infectologia',
        date: '20/05/2026',
        url: 'https://infectologia.org.br/destaque/brasil-avanca-na-implementacao-da-vacinacao-contra-chikungunya/',
      },
    ],
  },
  vacinacao: {
    title: 'Vacinação',
    news: [
      {
        title:
          'Anvisa determina atualização das vacinas contra covid-19 para nova variante',
        summary:
          'A Anvisa publicou norma exigindo que as vacinas contra covid-19 sejam atualizadas para a variante LP.8.1, hoje predominante no país. Vacinas já distribuídas ainda podem ser usadas por até nove meses, depois disso ficam proibidas. A medida busca manter a proteção da população diante do aumento de casos de síndrome gripal associados à doença.',
        source_name: 'Agência Brasil (EBC)',
        date: '09/07/2026',
        url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-07/vacinas-contra-covid-19-serao-atualizadas-contra-novas-variantes',
      },
      {
        title: 'OMS e Unicef destacam avanço do Brasil na vacinação infantil',
        summary:
          'Um relatório da OMS e da Unicef apontou o Brasil como um dos países que mais recuperaram a cobertura vacinal infantil no mundo, com queda de cerca de 90% no número de crianças sem nenhuma dose (de 360 mil em 2023 para 50 mil em 2025). O país também saiu da lista dos 20 com mais crianças não vacinadas e teve um dos maiores avanços globais na cobertura da vacina pentavalente entre 2019 e 2025.',
        source_name: 'Agência Gov (EBC)',
        date: '15/07/2026',
        url: 'https://agenciagov.ebc.com.br/noticias/202607/oms-e-unicef-destacam-avanco-do-brasil-em-vacinacao',
      },
      {
        title:
          'Ministério da Saúde amplia proteção contra a poliomielite com novo reforço para crianças',
        summary:
          'A partir de 3 de agosto de 2026, o Calendário Nacional de Vacinação passa a incluir uma segunda dose de reforço da vacina inativada contra poliomielite (VIP), aplicada aos 4 anos de idade, além do reforço já existente aos 15 meses. A mudança tem como foco reforçar a proteção de crianças menores de cinco anos, especialmente as com esquema vacinal incompleto.',
        source_name: 'Conselho Federal de Farmácia (CFF)',
        date: '22/06/2026',
        url: 'https://site.cff.org.br/noticia/Noticias-gerais/22/06/2026/ministerio-da-saude-amplia-protecao-contra-a-poliomielite-com-novo-reforco-vacinal-para-criancas',
      },
      {
        title:
          'Cientistas da Fiocruz avançam em pesquisa para vacina mais completa contra a malária',
        summary:
          'Pesquisadores da Fiocruz identificaram 453 fragmentos de proteínas do parasita da malária capazes de ativar uma resposta imune mais ampla, usando um mecanismo diferente das vacinas atuais (baseado em linfócitos T, não apenas anticorpos). O estudo, publicado na revista Nature, ainda está em fase inicial e precisará passar por novas validações e testes clínicos antes de gerar um imunizante.',
        source_name: 'Agência Brasil (EBC)',
        date: '02/07/2026',
        url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-07/cientistas-da-fiocruz-podem-produzir-vacina-completa-contra-malaria',
      },
    ],
  },
  mental: {
    title: 'Saúde mental',
    news: [
      {
        title: 'Afastamentos por transtornos mentais dobram em dez anos e chegam a 440 mil',
        summary:
          'Dados oficiais do Ministério da Previdência mostram que os afastamentos do trabalho por transtornos mentais saltaram de 203 mil em 2014 para 440 mil em 2024, alta de 67% só no último ano da série. Ansiedade e depressão lideram os casos, e especialistas apontam a pandemia, a precarização do trabalho e as transformações tecnológicas como fatores por trás do que chamam de "sociedade adoecida".',
        source_name: 'Agência Brasil (EBC)',
        date: 'março de 2025',
        url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2025-03/afastamentos-por-transtornos-mentais-dobram-em-dez-anos-chegam-440-mil',
      },
      {
        title:
          'Nova NR-1 amplia prevenção de riscos para a saúde mental nos ambientes de trabalho',
        summary:
          'Desde 26 de maio de 2026, a Norma Regulamentadora nº 1 passou a exigir que empresas identifiquem e gerenciem riscos psicossociais no trabalho, como assédio moral, sobrecarga e jornadas excessivas, com multas para quem descumprir. A mudança responde ao recorde de mais de 546 mil benefícios por incapacidade concedidos pelo INSS por transtornos mentais em 2025, mais que o dobro de dez anos atrás.',
        source_name: 'Tribunal Superior do Trabalho (TST)',
        date: 'maio de 2026',
        url: 'https://www.tst.jus.br/en/-/nova-nr-1-amplia-prevencao-de-riscos-para-a-saude-mental-nos-ambientes-de-trabalho',
      },
      {
        title: 'Crianças e adolescentes vão ter atendimento de saúde mental garantido no SUS',
        summary:
          'Uma lei publicada no Diário Oficial da União em 22 de maio de 2026 passou a assegurar atendimento em saúde mental para crianças e adolescentes pelo SUS, incluindo atenção psicossocial básica, especializada e de urgência. A medida busca responder ao dado de que cerca de 20% dos jovens entre 10 e 19 anos enfrentam algum tipo de transtorno mental, priorizando o acesso gratuito para quem está em situação de vulnerabilidade.',
        source_name: 'Agência Brasil (Radioagência Nacional)',
        date: 'maio de 2026',
        url: 'https://agenciabrasil.ebc.com.br/radioagencia-nacional/saude/audio/2026-05/criancas-e-adolescentes-vao-ter-atendimento-de-saude-mental-no-sus',
      },
      {
        title:
          'Blocos de carnaval quebram preconceitos e reforçam inclusão na saúde mental no Rio',
        summary:
          'No Carnaval do Rio, blocos como Loucura Suburbana, Tá Pirando, Pirado, Pirou! e Zona Mental reúnem usuários da rede de saúde mental, familiares e profissionais para desfilar e promover oficinas de música e arte ao longo do ano. A iniciativa celebra os 25 anos da Lei Antimanicomial (10.216/2001) e mostra como cultura e alegria também são ferramentas de inclusão social para pessoas em sofrimento psíquico.',
        source_name: 'Agência Brasil (EBC)',
        date: 'janeiro de 2026',
        url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-01/blocos-da-saude-mental-quebram-preconceitos-e-reforcam-inclusao-no-rio',
      },
    ],
  },
  cancer: {
    title: 'Câncer e prevenção',
    news: [
      {
        title: 'INCA estima 781 mil novos casos de câncer por ano no Brasil entre 2026 e 2028',
        summary:
          'O Instituto Nacional de Câncer projetou, em relatório divulgado no Dia Mundial do Câncer, cerca de 781 mil novos casos anuais no país (ou 518 mil se excluídos os tumores de pele não melanoma). O documento reforça que vacinação contra HPV, controle do tabagismo, redução do consumo de álcool, alimentação saudável e atividade física seguem sendo as principais medidas de prevenção, além do rastreamento para diagnóstico precoce.',
        source_name: 'gov.br/INCA',
        date: '04/02/2026',
        url: 'https://www.gov.br/inca/pt-br/assuntos/noticias/2026/inca-estima-781-mil-novos-casos-de-cancer-por-ano-no-brasil-entre-2026-e-2028',
      },
      {
        title: 'INCA lança estudo inédito de rastreamento de câncer de pulmão no SUS',
        summary:
          'O Instituto Nacional de Câncer, em parceria com a Secretaria Municipal de Saúde do Rio de Janeiro, iniciou um estudo de dois anos para avaliar a viabilidade de um programa nacional de rastreamento de câncer de pulmão pelo SUS, usando tomografia computadorizada de baixa dose em fumantes e ex-fumantes de 50 a 80 anos. A pesquisa busca embasar uma futura diretriz nacional, já que o exame pode reduzir a mortalidade da doença em até 20%, chegando a 38% quando combinado com a cessação do tabagismo.',
        source_name: 'Portal Afya (saúde)',
        date: '02/04/2026',
        url: 'https://portal.afya.com.br/saude/inca-inicia-estudo-para-viabilizar-rastreamento-de-cancer-de-pulmao-no-sus',
      },
      {
        title: 'Fiocruz e agência de pesquisa em câncer da OMS assinam parceria inédita',
        summary:
          'A Fiocruz e a Agência Internacional de Pesquisa em Câncer (IARC), ligada à OMS, formalizaram um memorando de cooperação de cinco anos para desenvolver pesquisas conjuntas, promover intercâmbio de pesquisadores e apoiar políticas de saúde baseadas em evidências para vigilância, prevenção e controle do câncer. O acordo amplia uma cooperação de décadas entre as instituições, incluindo o Centro de Aprendizagem IARC-Brasil voltado a profissionais de saúde de países de língua portuguesa.',
        source_name: 'IARC / OMS',
        date: '22/05/2026',
        url: 'https://www.iarc.who.int/news-events/iarc-and-the-fundacao-oswaldo-cruz-sign-memorandum-of-understanding-for-international-cooperation/',
      },
      {
        title:
          'Ministério da Saúde prorroga campanha de vacinação contra HPV para jovens de 15 a 19 anos',
        summary:
          'A estratégia de resgate vacinal contra o HPV, que venceria em dezembro de 2025, foi prorrogada até o primeiro semestre de 2026 e já está em cerca de 5,5 mil municípios brasileiros. O público prioritário inclui adolescentes de 15 a 19 anos sem a vacina completa, pessoas imunocomprometidas e vítimas de violência sexual, já que o imunizante previne cânceres associados ao HPV, como os de colo do útero, vulva, pênis e garganta.',
        source_name: 'Cofen (Conselho Federal de Enfermagem)',
        date: '13/03/2026',
        url: 'https://www.cofen.gov.br/cofen-destaca-prorrogacao-da-estrategia-de-resgate-vacinal-contra-hpv-para-jovens-e-o-papel-da-enfermagem/',
      },
    ],
  },
  habitos: {
    title: 'Atividade física, obesidade e hábitos',
    news: [
      {
        title: 'Mais de 60% da população brasileira tem excesso de peso, aponta Vigitel',
        summary:
          'Levantamento do Ministério da Saúde mostra que o excesso de peso entre adultos brasileiros saltou de 42,6% em 2006 para 62,6% em 2024, e a obesidade praticamente dobrou no período, chegando a 25,7%. A boa notícia é que a prática de atividade física no tempo livre também cresceu, passando de 30,3% para 42,3% da população com pelo menos 150 minutos semanais de exercício.',
        source_name: 'Agência Brasil',
        date: '28/01/2026',
        url: 'https://agenciabrasil.ebc.com.br/saude/noticia/2026-01/estudo-mostra-que-maioria-da-populacao-brasileira-tem-excesso-de-peso',
      },
      {
        title: 'Obesidade cresce 118% no Brasil em 18 anos, segundo Ministério da Saúde',
        summary:
          'Dados do Vigitel 2025 mostram forte avanço de obesidade, diabetes e hipertensão entre 2006 e 2024, ao mesmo tempo em que a atividade física de deslocamento (caminhar ou pedalar para o trabalho) caiu pela metade. Em resposta, o governo lançou a estratégia Viva Mais Brasil, com R$ 340 milhões destinados a políticas de promoção da saúde e hábitos mais ativos.',
        source_name: 'CNN Brasil',
        date: '28/01/2026',
        url: 'https://www.cnnbrasil.com.br/saude/obesidade-cresce-118-no-brasil-segundo-ministerio-da-saude/',
      },
      {
        title: 'Ministério da Saúde amplia em 58% atendimentos contra obesidade na Atenção Básica',
        summary:
          'Em três anos, o número de pessoas com obesidade acompanhadas na Atenção Primária à Saúde passou de 6,2 milhões para 9,7 milhões, um crescimento de 58%. O ministério também registrou aumento de 95% nas atividades físicas oferecidas nas unidades de saúde desde 2023, impulsionado pela expansão do Programa Academia da Saúde e por linhas de cuidado específicas para sobrepeso e obesidade.',
        source_name: 'Ministério da Saúde (via Prefeitos & Governantes)',
        date: '30/04/2026',
        url: 'https://prefeitosegovernantes.com.br/ministerio-da-saude-amplia-em-58-atendimentos-contra-obesidade-na-atencao-basica-em-tres-anos/',
      },
      {
        title: 'Governo amplia em até 233% o custeio do Programa Academia da Saúde',
        summary:
          'O Ministério da Saúde reforçou o financiamento federal do Programa Academia da Saúde, que passa a oferecer até R$ 10 mil mensais por unidade, um aumento de até 233% em relação ao valor anterior. O programa, que já conta com 1.772 unidades no país oferecendo atividades como exercícios físicos, dança e yoga, também passou a incluir novos profissionais, como enfermeiros e fisiatras, para ampliar o acesso da população a hábitos de vida mais saudáveis.',
        source_name: 'Ministério da Saúde (via Prefeitos & Governantes)',
        date: '24/02/2026',
        url: 'https://prefeitosegovernantes.com.br/academia-da-saude-ministerio-da-saude-amplia-custeio-do-programa-em-ate-233-e-inclui-novas-categorias-profissionais/',
      },
    ],
  },
}
