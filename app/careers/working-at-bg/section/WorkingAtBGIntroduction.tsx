import Image from "next/image";
import Link from "next/link";

import styles from "../styles/WorkingAtBGIntroduction.module.css";

export function WorkingAtBGIntroduction() {
    return (
        <section
            className={styles.section}
            aria-label="Nossa cultura e comunidade"
        >
            <div className={styles.content}>
                <div className={styles.information}>
                    <p className={styles.primaryParagraph}>
                        Reunimos profissionais talentosos e motivados,
                        com uma ampla diversidade de habilidades e
                        perspectivas, apoiando-os por meio de uma
                        cultura organizacional profundamente respeitosa
                        e colaborativa, que valoriza resultados,
                        protagonismo e conquistas pautadas pela
                        integridade. Incentivamos os integrantes da
                        nossa equipe a alcançarem seu potencial máximo,
                        investindo continuamente em seu crescimento e
                        desenvolvimento, além de assegurar os melhores
                        recursos e ferramentas para o seu sucesso.
                    </p>
                </div>

                <div className={styles.description}>
                    <p className={styles.secondaryParagraph}>
                        Nossa comunidade global e diversa é centrada
                        nas relações humanas, comprometida em construir
                        e sustentar parcerias internas e externas de
                        longo prazo, alicerçadas na confiança e na
                        transparência.
                    </p>

                    <div className={styles.imageFrame}>
                        <Image 
                            className={styles.image}
                            src="/images/20260715_BG_OFFICE_0010-1786188165793.webp"
                            alt="Acesso ao escritório da Belmont Global"
                            width={1164}
                            height={864}
                            sizes="(max-width: 760px) 100vw, (min-width: 1400px) 550px, 42vw" 
                        />
                    </div>

                    <Link
                        className={styles.link}
                        href="/careers/vagas"
                    >
                        <span>Faça parte da equipe</span>

                        <svg
                            className={styles.arrow}
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 20 22"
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