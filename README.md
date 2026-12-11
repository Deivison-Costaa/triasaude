# TriaSaúde — Triagem Médica Inteligente com Chatbot AI

**Site:** https://triasaude-jp.vercel.app · Projeto de extensão da UCE – Projeto Integrado III (UFPB, 2026.2)

## 1. Introdução

O **TriaSaúde** é uma plataforma web moderna e abrangente desenvolvida para transformar, agilizar e democratizar o acesso à orientação e triagem preliminar de saúde. Através de uma interface conversacional intuitiva alimentada por Inteligência Artificial (utilizando o modelo Gemini da Google via Vercel AI SDK), o sistema permite que cidadãos relatem seus sintomas em linguagem natural, informem seus dados vitais e recebam uma classificação prévia do nível de urgência médica, acompanhada de recomendações de cuidado imediatas e seguras.

Além de sua função primária de assistente virtual conversacional, o TriaSaúde funciona como uma verdadeira **Central de Informação e Educação em Saúde Pública**. O portal agrega estatísticas oficiais atualizadas sobre o Sistema Único de Saúde (SUS), guias práticos de hábitos saudáveis, fatos da fisiologia humana, campanhas nacionais de prevenção e conscientização, bem como um mapa interativo para localização de unidades de atendimento.

---

## 2. Objetivos

### 2.1 Objetivo Geral
Desenvolver um assistente virtual e portal educativo de triagem médica preliminar capaz de orientar os cidadãos sobre a gravidade de seus sintomas, direcionando-os adequadamente na rede de atenção à saúde (cuidados domiciliares, Unidades Básicas de Saúde/clínicas ou pronto-socorro/SAMU 192), ao mesmo tempo em que promove o letramento em saúde e a prevenção de doenças.

### 2.2 Objetivos Específicos
- **Facilitar o Acesso à Orientação 24/7:** Disponibilizar um canal digital rápido, empático e acessível para tirar dúvidas iniciais de saúde a qualquer hora do dia ou da noite.
- **Classificação Transparente de Urgência:** Categorizar a gravidade do quadro em 3 níveis bem definidos (*Cuidado em Casa*, *Unidade de Saúde/UBS* e *Urgência/Emergência*).
- **Personalização por Dados Vitais:** Permitir a inserção opcional de parâmetros biométricos (pressão arterial, temperatura, frequência cardíaca, histórico de alergias, medicamentos e comorbidades) para enriquecer o contexto de orientação.
- **Disseminação de Dados e Estatísticas Oficiais:** Apresentar indicadores reais do SUS, oncologia, arboviroses e saúde mental com fontes de órgãos renomados (Ministério da Saúde, INCA, FIOCRUZ, OMS, OPAS, EBC).
- **Educação em Saúde e Campanhas Preventivas:** Oferecer pílulas de conhecimento sobre hábitos de vida saudáveis, curiosidades do corpo humano e informações sobre grandes campanhas nacionais (Outubro Rosa, Novembro Azul, Vacinação contra Influenza, Combate à Dengue, Setembro Amarelo e Proteção Solar).
- **Mapeamento Geográfico de Atendimento:** Exibir um mapa interativo para auxiliar o usuário a visualizar unidades de saúde e pontos de assistência próximos.
- **Garantia de Resiliência Técnica:** Manter a aplicação 100% operacional através de um motor de triagem local (*fallback*) determinístico caso haja falha ou ausência de conexão com a API externa de IA.

---

## 3. O Porquê do Projeto (Justificativa e Relevância Social)

A sobrecarga dos prontos-socorros e hospitais de emergência, combinada com a falta de letramento em saúde por parte da população, representa um dos maiores desafios estruturais da saúde pública e privada no Brasil.

- **Superlotação Evitável:** Estimativas apontam que uma grande parcela dos atendimentos em pronto-socorro é composta por casos de baixa gravidade (frieza, dores leves, quadros virais autolimitados) que poderiam ser resolvidos na Atenção Primária (UBS) ou com autocuidado supervisionado em casa. Isso gera filas extensas e desgaste das equipes médicas.
- **Risco por Atraso no Socorro de Emergência:** Por outro lado, muitos pacientes ignoram sintomas atípicos de emergências médicas graves — tais como dor torácica opressiva, assimetria facial (sinal de AVC), dispneia intensa ou cefaleia súbita e excruciante —, demorando a buscar socorro especializado.
- **Empoderamento do Cidadão:** Fornecer informações claras e confiáveis em linguagem acessível permite que a pessoa compreenda os sinais do próprio corpo e tome decisões informadas sobre onde e quando buscar ajuda.

> ⚠️ **Nota de Responsabilidade e Ética:** O TriaSaúde é uma ferramenta de triagem prévia e apoio informativo. **Não realiza diagnóstico médico, não prescreve medicação e não substitui a consulta presencial com um profissional de saúde qualificado.**

---

## 4. O Que É e Como Funciona

### 4.1 Arquitetura e Stack Tecnológico
O TriaSaúde foi construído sob uma arquitetura web de última geração, garantindo alto desempenho, acessibilidade e experiência de uso fluida:

- **Framework Principal:** Next.js 16 (App Router) & React 19.
- **Linguagem:** TypeScript com tipagem estrita para maior segurança do código.
- **Estilização e Design:** Tailwind CSS v4, Lucide Icons para iconografia médica e Motion para animações de interface.
- **Processamento de Linguagem Natural (IA):** modelos **Google Gemini 3.5 Flash-Lite** e **3.5 Flash** (um assume se o outro falhar) através da biblioteca `@ai-sdk/google` (Vercel AI SDK); sem IA, responde o motor local de regras.
- **Geo-processamento:** Mapeamento interativo com Leaflet e React-Leaflet.
- **Acessibilidade:** Integração com o componente VLibras para interpretação em Língua Brasileira de Sinais.

---

### 4.2 O Formulário de Dados Vitais (Contexto de Saúde)
O usuário pode optar por preencher um formulário detalhado contendo suas métricas fisiológicas antes ou durante o chat. Essas informações são organizadas dinamicamente e enviadas como contexto estruturado para o assistente virtual:

| Parâmetro Biométrico | Descrição e Unidade | Relevância Clínica na Triagem |
| :--- | :--- | :--- |
| **Idade & Sexo** | Anos e gênero | Identificação de fatores de risco específicos por faixa etária ou sexo biológico. |
| **Altura & Peso** | Centímetros e Quilogramas | Avaliação de composição corporal e histórico físico. |
| **Temperatura Corporal** | Graus Celsius (°C) | Detecção de hipotermia (<35°C), febre moderada (37.8°C-38.9°C) ou hipertermia (≥39°C). |
| **Frequência Cardíaca** | Batimentos por minuto (bpm) | Identificação de bradicardia (<60 bpm) ou taquicardia (>100 bpm). |
| **Pressão Arterial** | Sistólica / Diastólica (mmHg) | Rastreio de hipotensão ou picos hipertensivos (ex: ≥140/90 mmHg). |
| **Histórico Clínico** | Alergias, Comorbidades e Medicamentos | Alerta sobre comorbidades (diabetes, hipertensão, asma) e fármacos em uso contínuo. |

---

### 4.3 O Motor Conversacional e a Classificação de Urgência
O chatbot **TriaSaúde** adota uma postura empática, realizando perguntas direcionadas (uma por vez). Ao concluir a coleta de informações sobre a queixa principal, o sistema emite uma síntese e atribui um dos 3 Níveis de Urgência:

```
[Entrada do Usuário: Sintomas + Dados Vitais]
                       │
                       ▼
          [Assistente Virtual TriaSaúde]
   (alerta de emergência → Gemini → motor local)
                       │
        ┌──────────────┼──────────────┐
        ▼              ▼              ▼
   🟢 NÍVEL 1      🟡 NÍVEL 2      🔴 NÍVEL 3
 Cuidado em Casa    UBS / Clínica    Emergência / 192
```

1. 🟢 **Nível 1 — Cuidado em Casa / Observação:** 
   - *Indicação:* Sintomas leves e autolimitados (ex: resfriado leve sem febre, pequeno desconforto muscular).
   - *Conduta:* Orientações de descanso, ingestão hídrica e monitoramento dos sintomas por 24h a 48h, indicando sinais de alerta que exigem reavaliação.

2. 🟡 **Nível 2 — Procure UBS ou Clínica:** 
   - *Indicação:* Sintomas moderados ou que persistem por vários dias (ex: tosse persistente, febre baixa contínua, dor articular moderada, suspeita de infecção urinária leve).
   - *Conduta:* Recomendação de agendamento ou comparecimento a uma Unidade Básica de Saúde (UBS) ou clínica ambulatorial para consulta médica.

3. 🔴 **Nível 3 — Emergência Médica (Pronto-Socorro / SAMU 192):** 
   - *Indicação:* Presença de "red flags" / sinais de alerta graves (ex: dor opressiva no peito, falta de ar severa, alteração na fala ou força motora, sangramento incontrolável, reação alérgica grave/anafilaxia).
   - *Conduta:* Orientação imediata de busca ao Pronto-Socorro mais próximo ou ligação imediata para o **SAMU 192**.

---

## 5. Mapeamento Completo dos Conteúdos Informativos e Educativos do Site

Um dos diferenciais marcantes do TriaSaúde é o seu robusto acervo de conteúdos informativos, dados estatísticos, guias de saúde e campanhas públicas integrados na página principal. A seguir, detalham-se todos os blocos informativos presentes no portal:

---

### 5.1 Indicadores e Estatísticas da Saúde Pública no Brasil (`HealthDataSection`)
A seção de dados de saúde utiliza componentes animados (`CountUp`) para apresentar um panorama detalhado sobre o funcionamento do SUS e os desafios sanitários do país, baseando-se em fontes oficiais:

1. **Dependência e Abrangência do SUS (76% da População):**
   - *Dado:* Cerca de 76% dos brasileiros dependem exclusivamente do Sistema Único de Saúde para qualquer tipo de atendimento médico.
   - *Detalhe:* O SUS realiza mais de **2,8 bilhões de atendimentos anuais**, cobrindo desde consultas na atenção básica até transplantes de alta complexidade.
   - *Fonte:* Agência Brasil (EBC), 2025.

2. **Infraestrutura da Atenção Básica (45,7 mil UBSs):**
   - *Dado:* Existem **45,7 mil Unidades Básicas de Saúde (UBS)** em pleno funcionamento no país.
   - *Detalhe:* Estão distribuídas em todos os **5.565 municípios brasileiros**, atuando como a porta de entrada preferencial da rede de saúde.
   - *Fonte:* Ministério da Saúde / FAPESP, 2025.

3. **Estratégia Saúde da Família - ESF (70% de Cobertura):**
   - *Dado:* A ESF alcança **70% de cobertura da população nacional**.
   - *Detalhe:* Conta com mais de **52 mil equipes multiprofissionais** atuando diretamente nas comunidades e visitas domiciliares.
   - *Fonte:* Ministério da Saúde / Fiocruz Radis, 2024.

4. **Rede de Atendimento de Urgência (90% de Cobertura do SAMU 192):**
   - *Dado:* O Serviço de Atendimento Móvel de Urgência (SAMU 192) cobre **90% da população brasileira**.
   - *Detalhe:* Atende a mais de **190 milhões de pessoas em 4.206 municípios**, prestando socorro ágil pré-hospitalar.
   - *Fonte:* Ministério da Saúde, 2024/2025.

5. **Estimativa de Incidência Oncológica (781 mil casos/ano):**
   - *Dado:* Estimativa de **781 mil novos casos de câncer por ano** no Brasil para o triênio 2026–2028.
   - *Detalhe:* Reforça a importância crucial da prevenção primária e dos exames de rastreamento periódico.
   - *Fonte:* Instituto Nacional de Câncer (INCA), estimativa 2026-2028.

6. **Diagnóstico Precoce no Câncer de Mama (95% de Cura):**
   - *Dado:* Quando o câncer de mama é diagnosticado em suas fases iniciais, a chance de cura chega a **95%**.
   - *Detalhe:* Ressalta o papel fundamental da mamografia periódica e do autoexame.
   - *Fonte:* FEMAMA / Febrasgo, 2024.

7. **Epidemiologia das Arboviroses (6.022 Óbitos por Dengue em 2024):**
   - *Dado:* O ano de 2024 registrou **6.022 óbitos confirmados por dengue**, sendo o maior surto epidêmico já contabilizado na história do país.
   - *Detalhe:* Evidencia a necessidade urgente de eliminação contínua dos focos do mosquito vetor.
   - *Fonte:* Ministério da Saúde (Poder360), 2024.

8. **Panorama de Saúde Mental no Brasil (26,8% com Ansiedade):**
   - *Dado:* **26,8% da população adulta** relata sofrer com transtornos de ansiedade e **12,7% convive com depressão**.
   - *Detalhe:* Posiciona o Brasil entre os países com maior prevalência de ansiedade no mundo, exigindo atenção psicológica estruturada.
   - *Fonte:* Inquérito Covitel (Vital Strategies / UFPel), 2023.

9. **Indicadores de Sedentarismo (Apenas 42,3% Praticam Exercícios):**
   - *Dado:* Apenas **42,3% dos adultos brasileiros** cumprem a recomendação mínima de atividade física da Organização Mundial da Saúde.
   - *Fonte:* OPAS/OMS, 2020; Vigitel/Ministério da Saúde, 2024.

---

### 5.2 Central Integrada de Notícias de Saúde (`NewsDialog` & `health-news.ts`)
O portal TriaSaúde possui uma modal interativa de notícias que permite ao usuário explorar matérias jornalísticas e boletins epidemiológicos atualizados sobre tópicos essenciais:

- **Notícias sobre Vacinação:** Coberturas vacinais, calendários do Zé Gotinha e atualizações da vacina da Influenza e COVID-19.
- **Notícias sobre Dengue e Arboviroses:** Boletins de arboviroses, vacina da dengue (Qdenga) e métodos de combate ao *Aedes aegypti*.
- **Notícias sobre Saúde Mental:** Ações de acolhimento, atendimento pelo SUS nos CAPS (Centros de Atenção Psicossocial) e prevenção ao suicídio.
- **Notícias sobre Oncologia:** Avanços em tratamentos no SUS, mamografia e campanhas de prevenção do câncer de colo do útero e próstata.
- **Notícias sobre o Sistema Único de Saúde (SUS):** Investimentos na rede pública, ampliação de UBSs e contratação de profissionais de saúde.

---

### 5.3 Hábitos Saudáveis e Guia de Qualidade de Vida (`InfoSection`)
A seção informativa oferece recomendações fundamentadas em evidências para o dia a dia do usuário:

- 💧 **Hidratação Adequada:** Recomendação de consumo de aproximadamente **2 litros de água por dia**. Explica-se ao usuário que a sensação de sede não é um alerta inicial, mas sim um sintoma de que o organismo já se encontra em estado de desidratação leve.
- 🌙 **Higiene e Sono de Qualidade:** Destaca-se a necessidade de **7 a 9 horas de sono diárias** para adultos, essenciais para a restauração metabólica, regulação hormonal e consolidação da memória.
- 🚴 **Prática de Movimento Diário:** Apresentação da diretriz da OMS que recomenda de **150 a 300 minutos de atividade física moderada por semana** para prevenção de doenças cardiovasculares, diabetes tipo 2 e obesidade.
- 🥗 **Alimentação Balanceada:** Orientação visual para montar o prato diário, preenchendo **metade com vegetais variados e frutas**, ricos em fibras, vitaminas e antioxidantes que fortalecem a resposta imune.

---

### 5.4 Curiosidades Científicas da Fisiologia Humana
Para engajar o leitor de forma lúdica e educativa, a plataforma destaca fatos biológicos surpreendentes:

- 🧠 **Detox Cerebral Noturno:** Durante o sono profundo, o cérebro ativa o sistema glinfático, eliminando resíduos metabólicos e toxinas acumuladas ao longo do dia, além de reorganizar conexões neurais.
- 🌡️ **Febre como Mecanismo de Defesa:** O aumento da temperatura corporal não é uma doença em si, mas uma resposta fisiológica benéfica do sistema imune para dificultar a replicação de vírus e bactérias e otimizar a ação dos glóbulos brancos.
- 🫀 **Capacidade Cardíaca:** O coração humano realiza aproximadamente **100 mil batimentos por dia**, impulsionando milhares de litros de sangue por uma rede vascular de mais de 90 mil quilômetros.

---

### 5.5 Campanhas Nacionais de Prevenção e Conscientização (`CampaignsSection`)
O site dedica um espaço de destaque a cinco grandes campanhas permanentes e sazonais do calendário de saúde brasileiro:

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    CAMPANHAS EM DESTAQUE NO SITE                        │
├───────────────┬───────────────────────────────┬─────────────────────────┤
│ Campanha      │ Tema / Foco Principal         │ Dado Estatístico Chave  │
├───────────────┼───────────────────────────────┼─────────────────────────┤
│ 💉 Influenza  │ Vacinação Anual contra Gripe  │ 50,1% cobertura idosos  │
│ 🦟 Arboviroses│ Combate ao Aedes aegypti      │ 75% criadouros em casas │
│ 🎀 Outubro/Nov│ Câncer de Mama e Próstata     │ 95% cura precoce        │
│ 🤝 Set. Amarelo│ Saúde Mental e Prevenção 188 │ 2 mi atendimentos/ano   │
│ ☀️ Dez. Laranja│ Prevenção ao Câncer de Pele  │ 263 mil casos por ano   │
└───────────────┴───────────────────────────────┴─────────────────────────┘
```

1. 💉 **Campanha Nacional de Vacinação Contra a Gripes (Influenza):**
   - *Foco:* Imunização anual gratuita oferecida nas UBSs para grupos prioritários (idosos, gestantes, crianças, professores e profissionais de saúde).
   - *Dado Relevante:* A cobertura vacinal em idosos em 2024 ficou em **50,1%**, ainda abaixo da meta nacional de 90% estipulada pelo Ministério da Saúde.

2. 🦟 **Combate à Dengue, Zika e Chikungunya:**
   - *Foco:* Ações comunitárias e domésticas para eliminação de água parada.
   - *Dado Relevante:* Cerca de **75% dos focos do mosquito Aedes aegypti encontram-se dentro das residências**. Uma inspeção semanal de 10 minutos é suficiente para interromper o ciclo de reprodução do vetor.

3. 🎀 **Outubro Rosa & Novembro Azul (Rastreamento Oncológico):**
   - *Foco:* Conscientização sobre a saúde da mulher e do homem, incentivando a mamografia pelo SUS (rotina dos 50 aos 74 anos, a cada dois anos; dos 40 aos 49, em conversa com a equipe de saúde) e exames urológicos.
   - *Dado Relevante:* O câncer de mama é o tumor maligno mais incidente entre as mulheres no Brasil; contudo, o diagnóstico em estágio inicial garante **95% de chance de cura**.

4. 🤝 **Setembro Amarelo & Apoio Emocional (CVV 188):**
   - *Foco:* Valorização da vida e prevenção do suicídio. Divulgação dos canais de escuta empática.
   - *Dado Relevante:* O **CVV (Centro de Valorização da Vida)** presta atendimento gratuito, sigiloso e ininterrupto (24h) pelo número **188**, realizando mais de **2 milhões de atendimentos por ano**.

5. ☀️ **Dezembro Laranja (Proteção Solar e Câncer de Pele):**
   - *Foco:* Orientação sobre proteção contra a radiação ultravioleta (UV), recomendando uso de protetor solar FPS 30+ e prevenção de exposição solar entre 10h e 16h.
   - *Dado Relevante:* O câncer de pele não melanoma é o mais frequente do país, com cerca de **263 mil casos por ano** (INCA, estimativa 2026-2028).

---

### 5.6 Mapeamento Geográfico e Localização de Serviços (`HealthMap`)
O portal integra um mapa interativo desenvolvido com a biblioteca **Leaflet**, permitindo a visualização espacial de pontos de atendimento de saúde:

- **Fonte oficial:** 126 unidades públicas de João Pessoa, do CNES (Ministério da Saúde). Para atualizar: `node scripts/atualizar-unidades.mjs`.
- **Categorias:** emergência 24h, hospital de referência, policlínica, CAPS e unidade básica (USF).
- **Mais próximas de mim:** ordena as unidades pela distância, com a localização usada só no navegador, e traça a rota.
- **Busca** por nome ou bairro.

---

## 6. Contexto Acadêmico e de Extensão Universitária

 O projeto TriaSaúde não é apenas uma demonstração tecnológica, mas um **Projeto de Extensão Universitária** concebido e desenvolvido no âmbito do **Centro de Informática da Universidade Federal da Paraíba (UFPB)**.

- **Proposta de Extensão:** Conectar o conhecimento científico e tecnológico produzido na universidade com as demandas reais da sociedade e do SUS.
- **Comunidade Atendida:** Foco na orientação dos moradores de João Pessoa - PB e região metropolitana, auxiliando a população a compreender a rede assistencial e reduzindo barreiras de acesso à saúde.
- **Disciplina:** UCE – Projeto Integrado III (DINF00060), 2026.2, Prof. Vitor Meneghetti Ugulino de Araújo.
- **Equipe (UCE III):** Deivison Costa, Giancarlo Cavalcante, Herlan Lima e John Victor.
- **Origem:** a primeira versão foi feita na UCE II (2026.1), com a participação também de Bruno Almeida dos Santos e Flávio Mesquita Marinho. O repositório daquela versão é [triagem-medica-com-chatbot](https://github.com/Deivison-Costaa/triagem-medica-com-chatbot).

---

### 6.1 Evolução na UCE III (2026.2)

O projeto nasceu na UCE II (2026.1). Na UCE III ele foi auditado, corrigido e ampliado:

- **Segurança:** sinais de emergência e de sofrimento psíquico são reconhecidos na hora, antes e independentemente da IA (`detectEmergency`, em `lib/triage-engine.ts`).
- **Disponibilidade:** se um modelo do Gemini falha, demora ou estoura a cota, outro assume; por último, o motor local (`lib/chat-response.ts`).
- **Mapa:** de 15 para 126 unidades, com dados oficiais do CNES, distância e rota.
- **Privacidade:** o site informa que as mensagens vão para a IA do Google e permite apagar os dados salvos.
- **Qualidade:** testes automatizados e verificação de tipos.

### 6.2 Como rodar

```bash
pnpm install
pnpm dev         # http://localhost:3000 — precisa de GEMINI_API_KEY no arquivo .env
pnpm test        # testes automatizados
pnpm typecheck   # verificação de tipos
```

Sem a `GEMINI_API_KEY`, o chat funciona só com o motor local.

Cada envio para a branch `main` publica o site na Vercel automaticamente. Antes de enviar, rode `pnpm test` e `pnpm typecheck`.

---

## 7. Conclusão

O **TriaSaúde** consolida-se como uma solução inovadora, multidisciplinar e de alto impacto social. Ao aliar Inteligência Artificial Generativa, design instrucional de alta fidelidade e um ecossistema completo de dados e informativos públicos, a plataforma preenche uma lacuna histórica na orientação inicial do cidadão.

O resultado é uma aplicação fluida, resiliente e humanizada que não apenas orienta sintomas em momentos de incerteza, mas também educa, previne e fortalece a relação do cidadão com o sistema de saúde.

---

## 8. Passos Futuros a se Fazer (Roadmap de Evolução)

Para as próximas fases do projeto, estabeleceu-se o seguinte plano de desenvolvimento:

- [ ] **Módulo de Autenticação e Prontuário Pessoal:** Integração com NextAuth/Clerk para permitir que o usuário salve seu histórico de triagens e acompanhe a evolução de seus sintomas ao longo do tempo.
- [ ] **Exportação de Relatório Clínico em PDF:** Geração automática de um documento síntese contendo os dados vitais informados, resumo da conversa e classificação de urgência, pronto para impressão ou envio ao médico.
- [x] **Geolocalização via GPS:** feita na UCE III.
- [ ] **Interface de Voz (Speech-to-Text & Text-to-Speech):** Implementação de reconhecimento e síntese de voz para permitir que idosos ou pessoas com limitações de digitação interajam conversando com o TriaSaúde.
- [ ] **Suporte Expandido a Libras e Multilíngue:** Ampliação da acessibilidade com integração avançada do VLibras e tradução da interface para Inglês e Espanhol (visando atendimento a imigrantes).
- [ ] **Integração com Telemedicina e Agendamento SUS:** Possibilidade de direcionar o paciente categorizado em Nível 2 diretamente para uma agenda de teleconsulta ou pré-agendamento na UBS mais próxima.
