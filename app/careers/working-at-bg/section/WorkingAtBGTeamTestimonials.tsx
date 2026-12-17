import Image from "next/image";

import styles from "../styles/WorkingAtBGTeamTestimonials.module.css";

type TeamTestimonial = {
    name: string;
    role: string;
    quote: string;
    image: string;
    imageAlt: string;
};

const TEAM_TESTIMONIALS: TeamTestimonial[] = [
    {
        name: "Clara Mendes",
        role: "GESTORA DE PORTFÓLIO",
        quote: 
            "O compromisso da gestora com o desenvolvimento de longo prazo dos gestores de portfólio e com a atração de talentos excepcionais criou um ambiente realizador, que oferece suporte e estimula desafios constantes.",
        image: "/images/clara-mendes-1782900159279.webp",
        imageAlt:
            "Clara Mendes, gestora de portfólio da Belmont Global",
    },
    {
        name: "Rodrigo Silva",
        role: "GESTOR DE PORTFÓLIO",
        quote: 
            "A colaboração está no centro de tudo o que fazemos. Incentivamos uma cultura de trabalho em equipe e oferecemos aos nossos traders os recursos necessários para solucionar desafios, inovar e alcançar os melhores resultados.",
        image: "/images/rodrigo-silva-1782900165038.webp",
        imageAlt:
            "Rodrigo Silva, gestor de portfólio da Belmont Global",
    },
    {
        name: "Raquel Tavares",
        role: "DIRETORA JURÍDICA",
        quote: 
            "A Belmont Global reúne profissionais excepcionais, unidos pelo compromisso compartilhado com a excelência. Nossa cultura incentiva a colaboração, o debate construtivo e o foco coletivo em entregar os melhores resultados possíveis aos nossos investidores.",
        image: "/images/raquel-tavares-1782900164245.webp",
        imageAlt:
            "Raquel Tavares, diretora jurídica da Belmont Global",
    },
];

type TestimonialQuoteProps = {
    quote: string;
    name: string;
    role: string;
};

function TestimonialQuote({
    quote,
    name,
    role,
}: TestimonialQuoteProps) {
    return (
        <div className={styles.quoteCard}>
            <div className={styles.quoteOpening}>
                <Image 
                    src="/images/quotes.svg"
                    alt=""
                    aria-hidden="true"
                    width={60}
                    height={60}
                    className={styles.quoteMark}
                />

                <blockquote className={styles.quoteText}>
                    {quote}
                </blockquote>
            </div>

            <div className={styles.quoteClosing}>
                <Image 
                    src="/images/quotes.svg"
                    alt=""
                    width={60}
                    height={60}
                    className={`${styles.quoteMark} ${styles.quoteMarkClosing}`}
                />
            </div>

            <p className={styles.quoteAuthor}>
                {name}
            </p>

            <p className={styles.quoteRole}>
                {role}
            </p>
        </div>
    );
}

export function WorkingAtBGTeamTestimonials() {
    return (
        <section
            className={styles.section}
            aria-label="Depoimentos dos profissionais da Belmont Global"
        >
            <div className={styles.content}>
                {TEAM_TESTIMONIALS.map((testimonial, index) => {
                    const isReversed = index % 2 !== 0;

                    return (
                        <article
                            key={testimonial.name}
                            className={[
                                styles.testimonialRow,
                                isReversed
                                    ? styles.testimonialRowReverse
                                    : ""
                                ]
                                    .filter(Boolean)
                                    .join(" ")}
                        >
                            <figure className={styles.portraitFrame}>
                                <Image 
                                    src={testimonial.image}
                                    alt={testimonial.imageAlt}
                                    width={928}
                                    height={1118}
                                    sizes="(max-width: 340px) calc(100vw - 2.5rem), 300px"
                                    className={styles.portrait}
                                />
                            </figure>

                            <div>
                                <TestimonialQuote 
                                    quote={testimonial.quote}
                                    name={testimonial.name}
                                    role={testimonial.role}
                                />
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}