export type TipoProposicao =
  | "Lei Sancionada"
  | "Projeto de Lei"
  | "Decreto Legislativo";

export interface Proposicao {
  id: string;
  numero: string;
  titulo: string;
  tipo: TipoProposicao;
  data: string;
  ano: number;
  categoria: string;
  publicacao: string;
  ementa: string;
  artigos: string[];
  justificativa?: string;
  linkOficial?: string;
}

export const PROPOSICOES: Proposicao[] = [
  {
    id: "lei-10343-2026",
    numero: "Lei nº 10.343/2026",
    titulo: "Agosto Verde – Mês da Primeira Infância",
    tipo: "Lei Sancionada",
    data: "07/07/2026",
    ano: 2026,
    categoria: "Infância e Família",
    publicacao: "DOM nº 15.463, de 07/07/2026",
    ementa:
      'Institui o "Agosto Verde - Mês da Primeira Infância" no âmbito do Município de Belém, e dá outras providências.',
    artigos: [
      'Art. 1º Fica instituído no Calendário Oficial de Datas e Eventos do Município de Belém o "Agosto Verde - Mês da Primeira Infância", a ser realizado anualmente durante o mês de agosto, com a finalidade de promover a conscientização, a valorização e a garantia dos direitos das crianças na primeira infância.',
      "Art. 2º Considera-se primeira infância o período que compreende do nascimento até os 6 (seis) anos de idade, conforme disposto no Marco Legal da Primeira Infância (Lei Federal nº 13.257/2016).",
      "Art. 3º Objetivos: sensibilizar a sociedade quanto ao desenvolvimento integral da criança; fortalecer o papel da família, da comunidade e do poder público na proteção infantil; e divulgar os direitos previstos na Constituição Federal, no ECA e no Marco Legal da Primeira Infância.",
      "Art. 4º Esta Lei entra em vigor na data de sua publicação.",
    ],
    linkOficial:
      "https://sistemas.belem.pa.gov.br/leisedecretos/#/visualizacao/4506",
  },
  {
    id: "lei-10341-2026",
    numero: "Lei nº 10.341/2026",
    titulo: "Dia Municipal da Mulher Empreendedora",
    tipo: "Lei Sancionada",
    data: "07/07/2026",
    ano: 2026,
    categoria: "Mulher e Empreendedorismo",
    publicacao: "DOM nº 15.463, de 07/07/2026",
    ementa:
      "Institui o Dia Municipal da Mulher Empreendedora no Município de Belém, e dá outras providências.",
    artigos: [
      "Art. 1º Fica instituído, no Município de Belém, o Dia Municipal da Mulher Empreendedora, a ser celebrado anualmente no dia 19 de novembro, em consonância com o Dia Internacional da Mulher Empreendedora.",
      "Art. 2º O Dia Municipal da Mulher Empreendedora passa a integrar o Calendário Oficial de Datas e Eventos do Município de Belém.",
      "Art. 3º Objetivos: valorizar a importância das mulheres empreendedoras para o desenvolvimento econômico e social; incentivar a formalização de negócios e a autonomia econômica feminina; estimular o empreendedorismo como inclusão social e geração de renda; e fomentar a inovação e a economia criativa.",
      "Art. 4º Esta Lei entra em vigor na data de sua publicação.",
    ],
    linkOficial:
      "https://sistemas.belem.pa.gov.br/leisedecretos/#/visualizacao/4504",
  },
  {
    id: "lei-10340-2026",
    numero: "Lei nº 10.340/2026",
    titulo: "Prevenção ao Vício em Jogos e Apostas Online",
    tipo: "Lei Sancionada",
    data: "07/07/2026",
    ano: 2026,
    categoria: "Saúde Mental",
    publicacao: "DOM nº 15.463, de 07/07/2026",
    ementa:
      "Institui a Semana Municipal de Atenção, Conscientização e Prevenção sobre Doenças Causadas pelo Vício em Jogos e Apostas Online no Município de Belém, e dá outras providências.",
    artigos: [
      "Art. 1º Fica instituída, no âmbito do Município de Belém, a Semana Municipal de Atenção, Conscientização e Prevenção sobre as Doenças Causadas pelo Vício em Jogos de Apostas Online, realizada na semana que compreende o dia 10 de outubro, em alusão ao Dia Mundial de Saúde Mental.",
      "Art. 2º A semana ora instituída passa a integrar o Calendário Oficial de Datas e Eventos do Município de Belém.",
      "Art. 3º Objetivos: promover a conscientização sobre os riscos do vício em apostas online; prevenir transtornos ligados ao comportamento compulsivo; divulgar impactos sociais, econômicos e psicológicos; e incentivar a busca por tratamento e apoio psicológico e social.",
      "Art. 4º Esta Lei entra em vigor na data de sua publicação.",
    ],
    linkOficial:
      "https://sistemas.belem.pa.gov.br/leisedecretos/#/visualizacao/4502",
  },
  {
    id: "lei-10339-2026",
    numero: "Lei nº 10.339/2026",
    titulo: 'Evento "Vem Louvar Pará"',
    tipo: "Lei Sancionada",
    data: "07/07/2026",
    ano: 2026,
    categoria: "Fé e Cultura",
    publicacao: "DOM nº 15.463, de 07/07/2026",
    ementa:
      'Inclui o Evento "Vem Louvar Pará" no Calendário Oficial de Datas e Eventos do Município de Belém, e dá outras providências.',
    artigos: [
      'Art. 1º Fica incluído, no Calendário Oficial de Datas e Eventos do Município de Belém, o evento "Vem Louvar Pará", a ser realizado anualmente no mês de maio.',
      "Art. 2º O evento poderá ser promovido por igrejas, entidades religiosas, organizações da sociedade civil ou comissões organizadoras legalmente constituídas.",
      "Art. 3º Esta Lei entra em vigor na data de sua publicação.",
    ],
    linkOficial:
      "https://sistemas.belem.pa.gov.br/leisedecretos/#/visualizacao/4501",
  },
  {
    id: "pl-023-2026",
    numero: "PL 023/2026",
    titulo: "Semana de Valorização e Proteção da Pessoa Idosa",
    tipo: "Projeto de Lei",
    data: "17/06/2026",
    ano: 2026,
    categoria: "Pessoa Idosa",
    publicacao: "Protocolado na Câmara Municipal de Belém",
    ementa:
      "Institui a Semana Municipal de Valorização e Proteção da Pessoa Idosa e a inclui no Calendário Oficial de Eventos do Município de Belém.",
    artigos: [
      "Art. 1º Fica instituída a Semana Municipal de Valorização e Proteção da Pessoa Idosa, a ser realizada anualmente na semana em que estiver compreendido o dia 1º de outubro, Dia Internacional da Pessoa Idosa.",
      "Art. 2º Objetivos: promover a conscientização sobre os direitos da pessoa idosa; incentivar o respeito, a inclusão e a valorização; divulgar mecanismos de prevenção e combate à violência contra idosos; estimular a convivência familiar e comunitária; e fomentar ações de saúde, cultura, lazer e cidadania.",
      "Art. 3º A Semana passa a integrar o Calendário Oficial de Eventos do Município de Belém.",
      "Art. 4º Esta Lei entra em vigor na data de sua publicação.",
    ],
    justificativa:
      "A proposição fortalece as políticas municipais de proteção aos idosos e amplia o debate público para prevenir a violência, o abandono, a discriminação e a exclusão social.",
  },
  {
    id: "lei-10322-2026",
    numero: "Lei nº 10.322/2026",
    titulo: "Dia Municipal da Escola Bíblica Dominical",
    tipo: "Lei Sancionada",
    data: "12/06/2026",
    ano: 2026,
    categoria: "Fé e Educação",
    publicacao: "DOM nº 15.447, de 12/06/2026",
    ementa:
      "Institui o Dia Municipal da Escola Bíblica Dominical no Município de Belém, e dá outras providências.",
    artigos: [
      "Art. 1º Fica instituído o Dia Municipal da Escola Bíblica Dominical no Calendário Oficial de Datas e Eventos do Município de Belém, a ser celebrado anualmente no terceiro domingo do mês de setembro.",
      "Art. 2º Finalidades: reconhecer a importância da educação cristã e do ensino bíblico na formação moral e social; valorizar o trabalho das escolas bíblicas e dominicais em Belém; e incentivar atividades educativas, culturais e sociais relacionadas ao tema.",
      "Art. 3º Esta Lei entra em vigor na data de sua publicação.",
    ],
    linkOficial:
      "https://sistemas.belem.pa.gov.br/leisedecretos/#/visualizacao/4462",
  },
  {
    id: "lei-10319-2026",
    numero: "Lei nº 10.319/2026",
    titulo: "Semana Municipal da Família",
    tipo: "Lei Sancionada",
    data: "12/06/2026",
    ano: 2026,
    categoria: "Infância e Família",
    publicacao: "DOM nº 15.447, de 12/06/2026",
    ementa:
      "Institui a Semana Municipal da Família no âmbito do Município de Belém, e dá outras providências.",
    artigos: [
      "Art. 1º Fica instituída, no âmbito do Município de Belém, a Semana Municipal da Família, a ser realizada anualmente na semana em que estiver compreendido o dia 15 de maio (Dia Internacional da Família).",
      "Art. 2º A Semana Municipal da Família passa a integrar o Calendário Oficial de Datas e Eventos do Município de Belém.",
      "Art. 3º Objetivos: promover a valorização da família como núcleo fundamental da sociedade; incentivar ações de fortalecimento dos vínculos familiares; estimular atividades educativas, culturais, sociais e comunitárias; e sensibilizar a sociedade na proteção à infância, adolescência e à pessoa idosa.",
      "Art. 4º Esta Lei entra em vigor na data de sua publicação.",
    ],
    linkOficial:
      "https://sistemas.belem.pa.gov.br/leisedecretos/#/visualizacao/4459",
  },
  {
    id: "lei-10305-2026",
    numero: "Lei nº 10.305/2026",
    titulo: 'Evento "Escola de Sabedoria"',
    tipo: "Lei Sancionada",
    data: "06/05/2026",
    ano: 2026,
    categoria: "Fé e Educação",
    publicacao: "DOM nº 15.423, de 07/05/2026",
    ementa:
      'Institui, no Município de Belém, o Evento "Escola de Sabedoria", realizado pela Igreja do Evangelho Quadrangular, e dá outras providências.',
    artigos: [
      'Art. 1º Fica instituído, no Calendário Oficial de Datas e Eventos do Município de Belém, o evento denominado "Escola de Sabedoria", realizado pela Igreja do Evangelho Quadrangular.',
      "Art. 2º O evento será realizado anualmente no mês de junho, conforme calendário da instituição organizadora.",
      'Art. 3º A "Escola de Sabedoria" caracteriza-se como evento de natureza educacional, cultural e social, com enfoque na formação ética, espiritual e comunitária, por meio de palestras, seminários, estudos e demais atividades voltadas ao desenvolvimento integral da população.',
      "Art. 4º Esta Lei entra em vigor na data de sua publicação.",
    ],
    linkOficial:
      "https://sistemas.belem.pa.gov.br/leisedecretos/#/visualizacao/4435",
  },
  {
    id: "dl-003-2026",
    numero: "Decreto Legislativo nº 003/2026",
    titulo: "Diploma e Medalha Benemérito Evangélico à IEQ Sede Pará",
    tipo: "Decreto Legislativo",
    data: "25/03/2026",
    ano: 2026,
    categoria: "Honraria",
    publicacao: "Câmara Municipal de Belém • Proc. 2971/25",
    ementa:
      "Concede o Diploma Benemérito Evangélico e a Medalha Condecorativa Benemérito Evangélico à Igreja do Evangelho Quadrangular – IEQ Sede Pará, e dá outras providências.",
    artigos: [
      "Art. 1º Ficam concedidos o Diploma Benemérito Evangélico e a Medalha Condecorativa Benemérito Evangélico à Igreja do Evangelho Quadrangular – IEQ Sede Pará.",
      "Art. 2º A honraria será entregue em Sessão Solene, a realizar-se no Plenário da Câmara Municipal de Belém, em dia e hora previamente designados.",
      "Art. 3º Este Decreto Legislativo entra em vigor na data de sua publicação.",
    ],
  },
  {
    id: "pl-015-2026",
    numero: "PL 015/2026",
    titulo: "Política Municipal de Prevenção ao Abandono e Evasão Escolar",
    tipo: "Projeto de Lei",
    data: "24/03/2026",
    ano: 2026,
    categoria: "Educação",
    publicacao: "Protocolado na Câmara Municipal de Belém",
    ementa:
      "Institui a Política Municipal de Prevenção ao Abandono e Evasão Escolar, e dá outras providências.",
    artigos: [
      "Art. 1º Fica instituída a Política Municipal de Prevenção ao Abandono e à Evasão Escolar no Município de Belém, visando promover o acesso, a permanência e a conclusão da educação básica.",
      "Art. 3º Objetivos: reduzir os índices de abandono e evasão escolar; fortalecer o vínculo entre escola, família e comunidade; incentivar ações de prevenção e acompanhamento; e articular políticas públicas.",
      "Art. 4º Diretrizes: monitoramento da frequência escolar, atuação preventiva, integração entre órgãos públicos, participação da família e respeito à realidade social dos estudantes.",
      "Art. 5º Prevê medidas como busca ativa de alunos com baixa frequência, articulação com a rede de proteção social, apoio pedagógico complementar, capacitação de profissionais e campanhas educativas.",
      "Art. 7º Autoriza parcerias com órgãos públicos, organizações da sociedade civil e instituições privadas.",
    ],
    justificativa:
      "Voltado especialmente a crianças e adolescentes em vulnerabilidade social, o projeto adota natureza programática em consonância com a Constituição Federal, o ECA, a LDB e o Tema 917 do STF para elevar os indicadores educacionais de Belém.",
  },
  {
    id: "lei-10192-2025",
    numero: "Lei nº 10.192/2025",
    titulo: 'Patrimônio Cultural "Mulheres Blindadas no Altar"',
    tipo: "Lei Sancionada",
    data: "23/09/2025",
    ano: 2025,
    categoria: "Fé e Cultura",
    publicacao: "DOM nº 15.281, de 24/09/2025",
    ementa:
      'Reconhece como Patrimônio Cultural de Natureza Imaterial do Município de Belém a manifestação religiosa "Mulheres Blindadas no Altar", e dá outras providências.',
    artigos: [
      'Art. 1º Fica reconhecida como Patrimônio Cultural de Natureza Imaterial do Município de Belém a manifestação religiosa "Mulheres Blindadas no Altar", que celebra a fé, a resistência e o protagonismo feminino no ambiente religioso.',
      "Art. 2º Esta Lei entra em vigor na data de sua publicação.",
    ],
    linkOficial:
      "https://sistemas.belem.pa.gov.br/leisedecretos/#/visualizacao/4305",
  },
  {
    id: "lei-10187-2025",
    numero: "Lei nº 10.187/2025",
    titulo: "Semana Municipal do Clima e Sustentabilidade",
    tipo: "Lei Sancionada",
    data: "22/09/2025",
    ano: 2025,
    categoria: "Meio Ambiente",
    publicacao: "DOM nº 15.280, de 23/09/2025",
    ementa:
      "Institui, no Município de Belém, a Semana Municipal do Clima e Sustentabilidade e dá outras providências.",
    artigos: [
      "Art. 1º Fica instituída, no Calendário Oficial de Datas e Eventos do Município de Belém, a Semana Municipal do Clima e Sustentabilidade, a ser realizada anualmente na primeira semana do mês de novembro.",
      "Art. 2º A Semana Municipal do Clima e Sustentabilidade passará a fazer parte do Calendário Oficial de Datas e Eventos do Município de Belém.",
      "Art. 3º Esta Lei entra em vigor na data de sua publicação.",
    ],
    linkOficial:
      "https://sistemas.belem.pa.gov.br/leisedecretos/#/visualizacao/4300",
  },
  {
    id: "lei-10151-2025",
    numero: "Lei nº 10.151/2025",
    titulo: "Dia da Mulher Cristã Evangélica",
    tipo: "Lei Sancionada",
    data: "16/05/2025",
    ano: 2025,
    categoria: "Mulher e Fé",
    publicacao: "DOM nº 15.192, de 19/05/2025",
    ementa:
      "Institui no Município de Belém, o Dia da Mulher Cristã Evangélica, e dá outras providências.",
    artigos: [
      "Art. 1º Fica instituído no Município de Belém o Dia da Mulher Cristã Evangélica, a ser comemorado anualmente no dia 31 de março.",
      "Art. 2º A data instituída no artigo anterior passará a integrar o Calendário Oficial de Eventos do Município de Belém.",
      "Art. 3º O objetivo do Dia da Mulher Cristã Evangélica é reconhecer a importância da mulher cristã evangélica na sociedade, bem como valorizar seu papel na promoção de princípios éticos, morais e sociais.",
      "Art. 4º Esta Lei entra em vigor na data de sua publicação.",
    ],
    linkOficial:
      "https://sistemas.belem.pa.gov.br/leisedecretos/#/visualizacao/4260",
  },
];