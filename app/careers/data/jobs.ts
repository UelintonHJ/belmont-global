export type Job = {
    id: string;
    title: string;
    location: string;
    area: string;
    jobId: string;
    employmentType: string;
    schedule: string;
    description: string;
};

export const jobs: Job[] = [
    {
        id: "JR101587",
        title: "Programa de Estágio de Verão 2027 – Trading",
        location: "Singapura, Singapura",
        area: "Programa de Formação",
        jobId: "JR101587",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description: 
            "Estamos em busca de profissionais motivados para integrar nosso Programa de Estágio de Verão 2027 na área de Trading da Belmont Global, em Singapura. O estagiário atuará diretamente em análises financeiras aplicadas ao mundo real, desenvolvimento de modelos de trading e suporte à tomada de decisão no front-office. O perfil ideal busca estudantes em fase final de graduação ou mestrado, com forte capacidade quantitativa e interesse no mercado financeiro.",
    },
    {
        id: "JR101586",
        title: "Programa de Estágio de Verão 2027 – Trading",
        location: "Abu Dhabi, Abu Dhabi, Emirados Árabes Unidos",
        area: "Programa de Formação",
        jobId: "JR101586",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description: 
            "Faça parte da nossa equipe como Estagiário de Verão na área de Trading da Belmont Global, aplicando suas habilidades quantitativas e de machine learning a desafios reais de investimento. Você trabalhará diretamente com as equipes de front-office, desenvolvendo ferramentas de análise de dados e contribuindo para soluções de trading baseadas em inteligência artificial. Perfil ideal para estudantes com sólida bagagem matemática e técnica que desejam adquirir experiência prática no mercado financeiro.",
    },
    {
        id: "JR101613",
        title: "Programa de Estágio de Verão 2027 – AI & Analista Quantitativo",
        location: "Abu Dhabi, Abu Dhabi, Emirados Árabes Unidos",
        area: "Programa de Formação",
        jobId: "JR101613",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description: 
            "Venha fazer parte do nosso time como Estagiário de Inteligência Artificial e Análise Quantitativa, contribuindo para projetos reais de pesquisa financeira e trading. Você atuará lado a lado com profissionais seniores, desenvolvendo ferramentas analíticas e aplicando técnicas quantitativas avançadas. Perfil ideal para estudantes com sólida bagagem matemática e de programação, motivados a obter experiência prática em investimentos macroeconômicos e análises impulsionadas por IA.",
    },
    {
        id: "JR101607",
        title: "Programa de Estágio de Verão 2027",
        location: "Genebra, Genebra, Suíça",
        area: "Programa de Formação",
        jobId: "JR101607",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description: 
            "Assuma o papel de Estagiário de Verão em nosso programa em Genebra, contribuindo para análise de dados aplicadas ao mundo real e soluções orientadas por inteligência artificial. Você atuará em colaboração com os times de front-office, desenvolvendo ferramentas analíticas e oferecendo suporte direto à tomada de decisão de portfólio. Perfil ideal para estudantes com forte domínio de programação e interesse em finanças quantitativas e machine learning.",
    },
    {
        id: "JR101650",
        title: "Programa de Estágio de 6 Meses – Trading",
        location: "Tel Aviv, Israel",
        area: "Programa de Formação",
        jobId: "JR101650",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description: 
            "Oportunidade para profissionais de análise quantitativa e machine learning atuarem em projetos reais de trading em Tel Aviv. Você trabalhará em colaboração com os times de front-office, desenvolvendo pipelines de dados e oferecendo suporte direto à tomada de decisão de portfólio. Perfil ideal para candidatos com forte capacidade estatística, analítica e de programação, além de interesse pelo mercado financeiro.",
    },
    {
        id: "JR101602",
        title: "Programa de Estágio de Verão 2027 – AI & Analista Quantitativo",
        location: "Nova York, Nova York, Estados Unidos",
        area: "Programa de Formação",
        jobId: "JR101602",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description: 
            "Venha integrar nosso time como Estagiário de Inteligência Artificial e Análise Quantitativa, aplicando suas habilidades quantitativas e de machine learning a desafios reais de investimento. Você trabalhará em colaboração direta com executivos seniores, desenvolvendo ferramentas analíticas e contribuindo para projetos de research e trading. Perfil ideal para estudantes com sólida bagagem matemática e de programação, motivados a obter experiência prática no mercado financeiro.",
    },
    {
        id: "JR101633",
        title: "Programa de Estágio de Verão 2027 – QIS",
        location: "São Paulo, São Paulo, Brasil",
        area: "Programa de Formação",
        jobId: "JR101633",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description: 
            "Oportunidade para profissionais motivados integrarem a equipe de Estratégias de Investimento Quantitativo (QIS - Quantitative Investment Strategies) da Belmont Global, em São Paulo, atuando na análise de dados reais e no desenvolvimento de ferramentas baseadas em inteligência artificial. Perfil ideal para recém-formados ou estudantes em fase final de graduação, com forte capacidade quantitativa e interesse no mercado financeiro.",
    },
    {
        id: "JR101609",
        title: "Programa de Estágio Fora de Época (3 a 6 Meses)",
        location: "São Paulo, São Paulo, Brasil",
        area: "Programa de Formação",
        jobId: "JR101609",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description: 
            "Buscamos um estagiário motivado para integrar nosso Programa de Estágio Fora de Época (3 a 6 meses), Belmont Global, atuando diretamente em análises financeiras aplicadas ao mundo real e no desenvolvimento de soluções impulsionadas por inteligência artificial. O estagiário trabalhará em colaboração com os times de front-office, construindo pipelines de dados e dando suporte à tomada de decisão de portfólio. Perfil ideal para estudantes no penúltimo ano de graduação ou alunos doutorados com sólida bagagem quantitativa e técnica.",
    },
    {
        id: "JR101683",
        title: "Detecção de Ameaças Internas",
        location: "São Paulo, São Paulo, Brasil",
        area: "Tecnologia",
        jobId: "JR101683",
        employmentType: "Efetivo",
        schedule: "Período Integral",
        description: 
            "Estamos contratando um Líder de Detecção de Ameaças Internas para impulsionar o desenvolvimento e a execução das nossas capacidades de detecção de riscos internos. O profissional será responsável por liderar exercícios em equipe, simular ataques e criar conteúdos de detecção em diversas ferramentas de segurança. Esta posição é ideal para profissionais sêniores de segurança com forte domínio de scripting e sólida experiência em engenharia de detecção (detection engineering).",
    },
    {
        id: "JR101605",
        title: "Programa de Estágio de Verão 2027 – AI & Analista Quantitativo",
        location: "São Paulo, São Paulo, Brasil",
        area: "Programa de Formação",
        jobId: "JR101605",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description: 
            "Estamos recrutando para o Programa de Estágio de Verão 2027 na Belmont Global, em São Paulo, onde você aplicará suas habilidades quantitativas e de machine learning na resolução de problemas reais de investimento. Você trabalhará em colaboração com executivos seniores, desenvolvendo ferramentas analíticas e contribuindo para soluções de trading guiadas por inteligência artificial. Perfil ideal para recém-formados ou estudantes em fase avançada de graduação/pós-graduação com alta capacidade técnica e analítica.",
    },
    {
        id: "JR101583",
        title: "Programa de Estágio de Verão 2027 – Trading",
        location: "Nova York, Nova York, Estados Unidos",
        area: "Programa de Formação",
        jobId: "JR101583",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description:
            "Faça parte da nossa equipe como Estagiário de Verão na área de Trading da Belmont Global, aplicando suas habilidades quantitativas e de machine learning a desafios reais de investimento. Você trabalhará em colaboração direta com executivos de front-office, desenvolvendo sinais de trading e contribuindo para ferramentas analíticas impulsionadas por IA. Perfil ideal para estudantes com sólida bagagem matemática e técnica que desejam adquirir experiência prática no mercado financeiro.",
    },
    {
        id: "JR101594",
        title: "Programa de Estágio de Verão 2027 – Venture Capital",
        location: "Nova York, Nova York, Estados Unidos",
        area: "Programa de Formação",
        jobId: "JR101594",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description:
            "Estamos expandindo nosso time: venha contribuir com a divisão de Belmont Macro Ventures, aplicando suas habilidades quantitativas e de machine learning a desafios reais de investimento. Você trabalhará em colaboração com executivos seniores em projetos de alto impacto, adquirindo experiência prática em estratégias macro e venture capital. Perfil ideal para estudantes ou recém-formados com forte interesse em investimentos e análise técnica.",
    },
    {
        id: "JR101595",
        title: "Programa de Estágio de Verão 2027 – Pesquisa em Execução Sistemática",
        location: "Nova York, Nova York, Estados Unidos",
        area: "Programa de Formação",
        jobId: "JR101595",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description:
            "Venha fazer parte do nosso time como Estagiário de Verão na área de Pesquisa em Execução Sistemática da Belmont Global, aplicando suas habilidades quantitativas e de machine learning na análise de dados financeiros do mundo real. Você trabalhará em colaboração direta com executivos seniores em projetos de alto impacto, obtendo exposição a estratégias de investimentos macroeconômicos. Perfil ideal para estudantes com sólida bagagem matemática e de programação, motivados a desenvolver expertise no mercado financeiro.",
    },
    {
        id: "JR101591",
        title: "Programa de Estágio de Verão 2027 – Trading Sistemático",
        location: "Nova York, Nova York, Estados Unidos",
        area: "Programa de Formação",
        jobId: "JR101591",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description:
            "Estamos contratando para o Programa de Estágio de Verão 2027 na área de Trading Sistemático da Belmont Global, em Nova York. O estagiário atuará em projetos reais de análise quantitativa e integração de inteligência artificial, trabalhando em colaboração direta com os times de front-office. Perfil ideal para estudantes de mestrado ou doutorado com sólida bagagem técnica e interesse no mercado financeiro.",
    },
     {
        id: "JR101584",
        title: "Programa de Estágio de Verão 2027 – Trading",
        location: "Londres, Reino Unido",
        area: "Programa de Formação",
        jobId: "JR101584",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description:
            "Faça parte da nossa equipe como Estagiário de Verão na área de Trading da Belmont Global, em Londres, aplicando suas habilidades quantitativas e de machine learning a desafios reais de investimento. Você trabalhará em colaboração direta com executivos de front-office, desenvolvendo ferramentas de análise de dados e contribuindo para soluções de trading impulsionadas por IA. Perfil ideal para estudantes com forte capacidade técnica e analítica que desejam adquirir experiência prática no mercado financeiro.",
    },
     {
        id: "JR101596",
        title: "Programa de Estágio de Verão 2027 – Estratégia Sistemática de Dados",
        location: "Nova York, Nova York, Estados Unidos",
        area: "Programa de Formação",
        jobId: "JR101596",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description:
            "Estamos expandindo nosso time: venha contribuir para a área de Estratégia Sistemática de Dados e análise financeira da Belmont Global, em Nova York. Você trabalhará em colaboração direta com executivos seniores em projetos complexos de arquitetura de dados, adquirindo experiência prática em investimentos macroeconômicos. Perfil ideal para estudantes ou recém-formados com sólida bagagem quantitativa e interesse no mercado financeiro.",
    },
    {
        id: "JR101597",
        title: "Programa de Estágio de Verão 2027 – Engenheiro de Software para Tecnologia de Trading Sistemático",
        location: "Nova York, Nova York, Estados Unidos",
        area: "Programa de Formação",
        jobId: "JR101597",
        employmentType: "Estágio (Prazo Determinado) / Trainee",
        schedule: "Período Integral",
        description:
            "Buscamos um Engenheiro de Software para a área de Tecnologia de Trading Sistemático na Belmont Global, em Nova York, para atuar no desenvolvimento de plataformas de trading em tempo real e sistemas de market data. Você trabalhará em colaboração direta com executivos seniores, construindo e expandindo serviços de execução de ordens e desenvolvendo ferramentas para gestores de portfólio. Perfil ideal para candidatos com sólida capacidade quantitativa e interesse pelo mercado financeiro.",
    },
    {
        id: "JR101532",
        title: "Desenvolvedor Líder (Lead Developer)",
        location: "Bangalore, Karnataka, Índia",
        area: "Tecnologia",
        jobId: "JR101532",
        employmentType: "Efetivo",
        schedule: "Período Integral",
        description:
            "Junte-se a nós como Desenvolvedor Líder para projetar e construir serviços de plataforma robustos baseados em inteligência artificial, com foco em APIs prontas para produção e pipelines baseados em LLM. Você trabalhará em colaboração com equipes multifuncionais para entregar soluções escaláveis. Perfil ideal para engenheiros experientes com profundo domínio em Python e experiência prática no desenvolvimento com LLMs.",
    },
     {
        id: "JR101549",
        title: "Engenheiro de Suporte de Rede (Network Support Engineer)",
        location: "Bangalore, Karnataka, Índia",
        area: "Tecnologia",
        jobId: "JR101549",
        employmentType: "Efetivo",
        schedule: "Período Integral",
        description:
            "Estamos recrutando um Engenheiro de Suporte de Rede para fornecer atendimento de primeiro nível em solicitações operacionais de rede e segurança, gerenciando e resolvendo chamados via ServiceNow. As principais responsabilidades incluem administração de regras de firewall e resposta a incidentes. Perfil ideal para candidatos com experiência significativa em suporte de rede e fortes habilidades de comunicação.",
    },
    {
        id: "JR101661",
        title: "Engenheiro de Software – Aplicações de Middle Office",
        location: "Bangalore, Karnataka, Índia",
        area: "Tecnologia",
        jobId: "JR101661",
        employmentType: "Efetivo",
        schedule: "Período Integral",
        description:
            "Buscamos um Engenheiro de Software para integrar nossa equipe de Aplicações de Middle Office em Bengaluru. Você desenvolverá e manterá aplicações de serviços de operações (trade services), cálculos financeiros e pipelines de dados. Perfil ideal para candidatos com mais de 5 anos de experiência prática em desenvolvimento Java ou Python e forte capacidade analítica.",
    },
    {
        id: "JR101516",
        title: "Engenheiro Sênior de Confiabilidade de Sites (Senior Site Reliability Engineer)",
        location: "São Paulo, São Paulo, Brasil",
        area: "Tecnologia",
        jobId: "JR101516",
        employmentType: "Efetivo",
        schedule: "Período Integral",
        description:
            "Buscamos um Engenheiro Sênior de Confiabilidade de Sites experiente para projetar e manter infraestrutura escalável no Google Cloud Platform (GCP) utilizando Kubernetes. Você impulsionará automação, confiabilidade e desempenho, colaborando com as equipes de desenvolvimento. Perfil ideal para candidatos com sólida experiência em plataformas de nuvem, Kubernetes e ferramentas de automação.",
    },
    {
        id: "JR101668",
        title: "Engenheiro de Operações de Segurança (Security Operations Engineer)",
        location: "Bangalore, Karnataka, Índia",
        area: "Tecnologia",
        jobId: "JR101668",
        employmentType: "Efetivo",
        schedule: "Período Integral",
        description:
            "Faça parte da nossa equipe como Engenheiro de Operações de Segurança na Belmont Global, onde você gerenciará incidentes de segurança e liderará investigações proativas de ameaças (threat hunting) em plataformas de endpoint, nuvem e identidade. Esta função exige experiência prática com SIEM, EDR e segurança em nuvem, sendo ideal para candidatos com sólida trajetória em resposta a incidentes e análise avançada de ameaças.",
    },
    {
        id: "JR101585",
        title: "Engenheiro de Suporte de Desktop (Desktop Support Engineer)",
        location: "Londres, Reino Unido",
        area: "Tecnologia",
        jobId: "JR101585",
        employmentType: "Efetivo",
        schedule: "Período Integral",
        description:
            "Faça parte da nossa equipe como Engenheiro de Suporte de Desktop na Belmont Global, oferecendo suporte especializado a gestores de portfólio e usuários de front-office em um ambiente de trading de alta pressão. Entregue atendimento presencial (deskside) e remoto de excelência, garantindo produtividade ininterrupta e experiências fluidas aos usuários. Perfil ideal para candidatos com experiência significativa em suporte de desktop em serviços financeiros ou hedge funds.",
    },
     {
        id: "JR101623",
        title: "Contador Financeiro (Financial Accountant)",
        location: "Bangalore, Karnataka, Índia",
        area: "Infraestrutura",
        jobId: "JR101623",
        employmentType: "Efetivo",
        schedule: "Período Integral",
        description:
            "Buscamos um Contador Financeiro para apoiar a equipe de finanças do grupo na elaboração de demonstrações gerenciais e societárias (management and statutory accounts), na condução de análises de variação (variance analysis) e na geração de insights financeiros para a alta administração. Perfil ideal para candidatos com graduação universitária, certificação ACA/ACCA, fortes habilidades em TI e genuíno interesse por serviços financeiros.",
    },
    {
        id: "JR101634",
        title: "Analista de Serviços Compartilhados (Shared Services Analyst)",
        location: "Bangalore, Karnataka, Índia",
        area: "Infraestrutura",
        jobId: "JR101634",
        employmentType: "Efetivo",
        schedule: "Período Integral",
        description:
            "Buscamos Analistas de Serviços Compartilhados proativos para apoiar as operações de finanças, compras (procurement), jurídico e contas a pagar no hub da Belmont Global em Bengaluru. Você fará rotação entre áreas-chave, gerenciará as atividades operacionais do dia a dia (BAU) e contribuirá para melhorias de processos. Perfil ideal para candidatos com forte atenção aos detalhes, adaptabilidade e grande interesse por operações financeiras.",
    },
    {
        id: "JR101677",
        title: "Analista de Sistemas e Automação de RH (HR Systems and Automation Analyst)",
        location: "Bangalore, Karnataka, Índia",
        area: "Infraestrutura",
        jobId: "JR101677",
        employmentType: "Efetivo",
        schedule: "Período Integral",
        description:
            "Buscamos um Analista de Sistemas e Automação de RH para impulsionar capacidades de automação e inteligência artificial na área de Recursos Humanos da Belmont Global. Você desenvolverá ferramentas para otimizar processos de RH, aprimorar o autoatendimento (self-service) e apoiar a tomada de decisões baseada em dados. Perfil ideal para candidatos com até dois anos de experiência e formação técnica em tecnologia aplicada a RH.",
    },
    {
        id: "JR101675",
        title: "Analista Sênior de Sistemas de Informação de RH (Senior HR IS Analyst)",
        location: "Bangalore, Karnataka, Índia",
        area: "Infraestrutura",
        jobId: "JR101675",
        employmentType: "Efetivo",
        schedule: "Período Integral",
        description:
            "Excelente oportunidade para Analista Sênior de HRIS atuar no suporte e aprimoramento da plataforma Workday e do ecossistema de tecnologia de RH da Belmont Global. As principais responsabilidades incluem levantamento de requisitos, desenho de sistemas e implantação de soluções de RH. Perfil ideal para candidatos com experiência prática em Workday e sólido conhecimento de processos de Recursos Humanos.",
    },
    {
        id: "JR101662",
        title: "Líder de Automação Financeira (Finance Automation Lead)",
        location: "Bangalore, Karnataka, Índia",
        area: "Infraestrutura",
        jobId: "JR101662",
        employmentType: "Efetivo",
        schedule: "Período Integral",
        description:
            "Estamos recrutando um Líder de Automação Financeira para impulsionar as atividades centrais de fechamento mensal (month-end close) e otimizar os processos financeiros da Belmont Global. Você liderará iniciativas de automação e colaborará entre diferentes frentes financeiras. Perfil ideal para candidatos com sólida experiência em melhoria de sistemas e domínio em plataformas ERP.",
    },
]