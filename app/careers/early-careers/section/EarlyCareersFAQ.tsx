import styles from "../styles/EarlyCareersFAQ.module.css";

const faqItems = [
    {
        question: "Quais tipos de estágio estão disponíveis?",
        answer:
            "As oportunidades de estágio variam em duração e período ao longo do ano, de acordo com as necessidades operacionais e a localização de cada escritório, abrangendo diversas áreas de negócio da gestora.",
    },
    {
        question: "Como será o meu dia a dia como estagiário?",
        answer: 
            "Os estagiários assumem responsabilidades reais e práticas desde o início, interagindo diretamente com profissionais seniores e contando com o suporte de mentorias, treinamentos estruturados e iniciativas contínuas de desenvolvimento profissional ao longo de todo o programa.",
    },
    {
        question: "Como funciona a análise de candidaturas e o processo seletivo?",
        answer:
            "As inscrições são avaliadas de forma contínua (rolling basis). Os candidatos pré-selecionados são convidados para realizar testes online como primeira etapa da seleção. Dependendo da vaga, as fases seguintes podem incluir entrevistas técnicas específicas para a função ou estudos de caso (cases), seguidas por entrevistas finais com os gestores e integrantes das respectivas áreas de negócio.",
    },
    {
        question: "Vocês promovem eventos de recrutamento?",
        answer: 
            "Sim, participamos de diversos eventos voltados a universitários, incluindo palestras institucionais nas faculdades, feiras de carreiras, visitas aos nossos escritórios (open houses) e competições acadêmicas. Recomendamos que você acompanhe nossas ações na sua universidade, siga a nossa página de Carreiras e fique atento aos comunicados do escritório de carreiras da sua instituição para saber das próximas oportunidades.",
    },
    {
        question: "Posso me candidatar a mais de uma vaga?",
        answer: 
            "Incentivamos que os candidatos realizem apenas uma candidatura global, direcionada à oportunidade que melhor se alinha aos seus interesses e perfil. Caso faça sentido, nossa equipe de recrutamento poderá considerar o seu currículo para outras vagas compatíveis em aberto.",
    },
    {
        question: "Existe um prazo limite para inscrição?",
        answer:
            "Os prazos de inscrição variam de acordo com a vaga e a localização. Como realizamos a triagem de forma contínua e algumas oportunidades podem ser encerradas assim que as posições forem preenchidas, recomendamos que você envie sua candidatura o quanto antes.",
    },
    {
        question: 
            "Posso solicitar recursos de acessibilidade ou adaptações durante o processo seletivo?",
        answer:
            "Sim. Candidatos que necessitem de recursos de acessibilidade ou adaptações razoáveis para participar de qualquer etapa do processo seletivo podem entrar em contato pelo e-mail BGCampusTeam@belmontglobal.com. Avaliamos cada solicitação de forma individualizada, respeitando as necessidades e circunstâncias de cada pessoa.",
    },
];

export function EarlyCareersFAQ() {
    return (
        <section
            className={styles.section}
            aria-labelledby="early-careers-faq-title"
        >
            <div 
                className={styles.decorativeBlock}
                aria-hidden="true"
            />

            <div className={styles.content}>
                <h2
                    id="early-careers-faq-title"
                    className={styles.title}
                >
                    Perguntas Frequentes
                </h2>

                <div className={styles.faqList}>
                    {faqItems.map((item) => (
                        <details
                            key={item.question}
                            className={styles.faqItem}
                        >
                            <summary className={styles.question}>
                                <span className={styles.questionText}>
                                    {item.question}
                                </span>

                                <svg
                                    className={styles.arrow}
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    aria-hidden="true"
                                    focusable="false"
                                >
                                    <path 
                                        d="M5 7.5L10 12.5L15 7.5"
                                        stroke="currentColor"
                                        strokeWidth="1.25"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </summary>

                            <div className={styles.answer}>
                                <p>{item.answer}</p>
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}