import styles from "../styles/WorkingAtBGHero.module.css";

export function WorkingAtBGHero() {
    return (
        <section
            className={styles.hero}
            aria-labelledby="working-at-bg-title"
        >
            <div className={styles.content}>
                <h1
                    id="working-at-bg-title"
                    className={styles.title}
                >
                    A Experiência Belmont Global
                </h1>

                <p className={styles.description}>
                    No centro da nossa cultura única estão as nossas
                    pessoas, que formam a base da Belmont Global como 
                    uma equipe de alta performance e impulsionam o 
                    nosso sucesso coletivo.
                </p>
            </div>
        </section>
    );
}