import { ScrollReveal } from "@/app/components/ScrollReveal";

import styles from "../styles/EarlyCareersIntroduction.module.css";

export function EarlyCareersIntroduction() {
    return (
        <section
            className={styles.section}
            aria-label="Programas e desenvolvimento profissional"
        >
            <div className={styles.content}>
                <ScrollReveal
                    as="p"
                    variant="up"
                    className={styles.paragraph}
                >
                    Nossos programas são desenhados para identificar
                    alto potencial e oferecer um ambiente de
                    desenvolvimento estruturado, mas dinâmico.
                    Estagiários e trainees são integrados diretamente
                    às equipes desde o primeiro dia, gerando impacto
                    real logo no início e atuando lado a lado com 
                    traders experientes na resolução de desafios 
                    reais do mercado.
                </ScrollReveal>

                <ScrollReveal
                    as="p"
                    variant="up"
                    className={`${styles.paragraph} ${styles.paragraphSecondary}`}
                >
                    A evolução na carreira é impulsionada
                    principalmente pela performance, pela autonomia 
                    e protagonismo individual, e pelo desenvolvimento
                    de um conjunto único de habilidades ao longo do 
                    programa.
                </ScrollReveal>
            </div>
        </section>
    );
}