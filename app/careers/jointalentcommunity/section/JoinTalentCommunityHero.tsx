import styles from "../styles/JoinTalentCommunityHero.module.css";

export function JoinTalentCommunityHero() {
    return (
        <section
            className={styles.hero}
            aria-labelledby="joint-talent-community-title"
        >
            <div className={styles.content}>
                <h1
                    id="joint-talent-community-title"
                    className={styles.title}
                >
                    Faça Parte do Nosso 
                    <br />
                    <span className={styles.secondTitle}>Banco de Talentos</span>
                </h1>
            </div>
        </section>
    );
}