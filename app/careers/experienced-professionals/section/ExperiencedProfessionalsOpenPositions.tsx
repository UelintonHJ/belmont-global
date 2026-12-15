import Image from "next/image";
import Link from "next/link";

import styles from "../styles/ExperiencedProfessionalsOpenPositions.module.css";

export function ExperiencedProfessionalsOpenPositions() {
    return (
        <section
            className={styles.section}
            aria-labelledby="experienced-professionals-open-positions-title"
        >
            <div className={styles.imageWrapper}>
                <Image 
                    className={styles.image}
                    src="/images/20260715_BG_OFFICE_0172-1786089376993.webp"
                    alt=""
                    width={1248}
                    height={832}
                    sizes="100vw"
                />
            </div>

            <div className={styles.overlay}>
                <div className={styles.content}>
                    <h2
                        id="experienced-professionals-open-positions-title"
                        className={styles.title}
                    >
                        Vagas abertas
                    </h2>

                    <Link
                        className={styles.link}
                        href="/careers/vagas"
                    >
                        Ver vagas abertas
                    </Link>
                </div>
            </div>
        </section>
    );
}