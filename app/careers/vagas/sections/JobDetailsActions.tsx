"use client";

import { useState, type ReactNode } from "react";
import { FiHeart } from "react-icons/fi";

import styles from "../styles/JobDetails.module.css";

type JobDetailsActionsProps = {
    jobTitle: string;
    children: ReactNode;
}

export function JobDetailsActions({
    jobTitle,
    children,
}: JobDetailsActionsProps) {
    const [isSaved, setIsSaved] = useState(false);
    const [actionMessage, setActionMessage] = useState("");

    function handleSaveJob() {
        setIsSaved((previous) => !previous);
    }

    function handleApplication() {
        setActionMessage(
            "O destino de cadidatura desta oportunidade ainda não foi configurado."
        );
    }

    return (
        <div className={styles.detailsGrid}>
            <div className={styles.jobInformation}>
                {children}
            </div>

            <div className={styles.jobActions}>
                <button
                    type="button"
                    className={styles.applyButton}
                    onClick={handleApplication}

                >
                    Candidatar-se
                </button>

                <button
                    type="button"
                    className={styles.favoriteButton}
                    aria-label={
                        isSaved
                            ? `Remover ${jobTitle} dos favoritos`
                            : `Salvar ${jobTitle} nos favoritos`
                    }
                    aria-pressed={isSaved}
                    onClick={handleSaveJob}
                >
                    <FiHeart
                        className={styles.favoriteIcon}
                        aria-hidden="true"
                        fill={isSaved ? "currentColor" : "none"}
                    />

                    <span className={styles.favoriteLabel}>
                        {isSaved ? "Salvo" : "Salvar"}
                    </span>
                </button>
            </div>

            {actionMessage && (
                <p
                    className={styles.actionMessage}
                    role="status"
                >
                    {actionMessage}
                </p>
            )}
        </div>
    );
}