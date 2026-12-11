import styles from "../styles/EarlyCareersHero.module.css";

export function EarlyCareersHero() {
    return (
        <section
            className={styles.hero}
            aria-labelledby="early-careers-title"
        >
            <div className={styles.content}>
                <h1
                    id="early-careers-title"
                    className={styles.title}
                >
                    <span>Jovens</span>
                    <span>Talentos</span>
                </h1>

                <p className={styles.description}>
                    Se você está dando os primeiros passos na sua 
                    trajetória profissional, buscamos perfis que
                    demonstrem curiosidade, criatividade, forte
                    interesse pelos mercados globais e vontade de
                    solucionar problemas complexos.
                </p>
            </div>
        </section>
    );
}