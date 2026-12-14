import Image from "next/image";
import Link from "next/link";

import styles from "../styles/EarlyCareersSelection.module.css";

export function EarlyCareersSelection() {
    return (
        <section
            className={styles.section}
            aria-labelledby="early-careers-selection-title"
        >
            <div className={styles.content}>
                <div className={styles.information}>
                    <h2
                        id="early-careers-selection-title"
                        className={styles.title}
                    >
                        O que esperar
                    </h2>

                    <div className={styles.description}>
                        <p>
                            Nosso processo seletivo foi desenhado para 
                            avaliar a sua forma de pensar. Os candidatos 
                            são analisados pela capacidade de interpretar 
                            informações e estruturar soluções para 
                            problemas complexos.
                        </p>

                        <p>
                            A seleção é dividida em múltiplas etapas, 
                            que podem incluir testes online, cases 
                            práticos e entrevistas dinâmicas.
                        </p>

                        <p>
                            Buscamos conduzir um processo estruturado 
                            e consistente, oferecendo aos candidatos 
                            diversas oportunidades para demonstrar 
                            pensamento crítico e critérios de tomada 
                            de decisão.
                        </p>
                    </div>

                    <p className={styles.highlight}>
                        Nossas avaliações refletem exatamente o tipo 
                        de raciocínio exigido no dia a dia da operação. 
                        Queremos entender como você gera ideias 
                        originais, lida com cenários de incerteza, 
                        constrói teses e adapta a sua abordagem à 
                        medida que novas informações surgem.
                    </p>
                </div>

                <div className={styles.visual}>
                    <Image 
                        className={styles.image}
                        src="/images/20260715_BG_OFFICE_0326-1786088691398.webp"
                        alt="Jovens talentos da Belmont Global"
                        width={1216}
                        height={831}
                        sizes="(max-width: 900px) 100vw, (max-width: 1100px) 53vw, 816px"
                    />

                    <Link
                        className={styles.link}
                        href="/careers/vagas"
                    >
                        <span>Candidate-se</span>

                        <svg
                            className={styles.arrow}
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="25"
                            viewBox="0 0 20 20"
                            fill="none"
                            aria-hidden="true"
                            focusable="false"
                        >
                            <path 
                                d="M3.5 10h13M11 4.5 16.5 10 11 15.5"
                                stroke="currentColor"
                                strokeWidth="1.25"
                            />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}