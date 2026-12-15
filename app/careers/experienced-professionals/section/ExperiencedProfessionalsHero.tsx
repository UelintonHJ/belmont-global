import styles from "../styles/ExperiencedProfessionalsHero.module.css";

export function ExperiencedProfessionalsHero() {
    return (
        <section
            className={styles.hero}
            aria-labelledby="experienced-professionals-title"
        >
            <div className={styles.content}>
                <h1
                    id="experienced-professionals-title"
                    className={styles.title}
                >
                    Profissionais Experientes
                </h1>
            </div>
        </section>
    );
}