import styles from "../styles/ExperiencedProfessionalsIntroduction.module.css";

export function ExperiencedProfessionalsIntroduction() {
    return (
        <section
            className={styles.section}
            aria-labelledby="experienced-professionals-introduction-title"
        >
            <div className={styles.content}>
                <div className={styles.information}>
                    <h2
                        id="experienced-professionals-introduction-title"
                        className={styles.title}
                    >
                        O QUE BUSCAMOS
                    </h2>

                    <p className={styles.paragraph}>
                        Para posições de profissionais experientes,
                        priorizamos a capacidade de julgamento, o 
                        histórico de resultados (track record) e a 
                        habilidade comprovada de atuar em um ambiente 
                        colaborativo e orientado a alta performance.
                    </p>
                </div>

                <div className={styles.description}>
                    <p className={styles.paragraph}>
                        Estamos sempre em busca de talentos excepcionais 
                        para integrar a nossa equipe. Você terá acesso à 
                        plataforma global da gestora e a uma ampla 
                        estrutura de recursos para impulsionar o seu
                        sucesso contínuo.
                    </p>
                </div>
            </div>
        </section>
    );
}