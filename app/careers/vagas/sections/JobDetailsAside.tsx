"use client"

import { useState, type FormEvent } from "react";
import Link from "next/link";

import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaXTwitter,
} from "react-icons/fa6";

import type { Job } from "../../data/jobs";

import {
    FiBriefcase,
    FiCalendar,
    FiChevronDown,
    FiChevronUp,
    FiHeart,
    FiMapPin,
} from "react-icons/fi";

import { SiGmail } from "react-icons/si";

import styles from "../styles/JobDetailsAside.module.css";

type JobDetailsAsideProps = {
    similarJobs: Job[];
};

export function JobDetailsAside({
    similarJobs,
}: JobDetailsAsideProps) {
    const [isAboutExpanded, setIsAboutExpanded] = useState(false);

    const [email, setEmail] = useState("");
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [acceptedMarketing, setAcceptedMarketing] = useState(false);
    const [alertMessage, setAlertMessage] = useState("");

    const [recommendationMessage, setRecommendationMessage] = useState("");
    const [applicationMessage, setApplicationMessage] = useState("");
    const [shareMessage, setShareMessage] = useState("");

    const [savedJobs, setSavedJobs] = useState<Set<string>>(
        () => new Set()
    );

    function handleAlertSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setAlertMessage(
            "O cadastro de alertas ainda não está conectado ao sistema da Belmont Global."
        );
    }

    function handleManageAlerts() {
        setAlertMessage(
            "O gerenciamento de alertas ainda não está disponível."
        );
    }

    function handleRecommendations() {
        setRecommendationMessage(
            "As recomendações personalizadas ainda não estão disponíveis."
        );
    }

    function handleSavedJob(jobId: string) {
        setSavedJobs((previous) => {
            const updated = new Set(previous);

            if (updated.has(jobId)) {
                updated.delete(jobId);
            } else {
                updated.add(jobId);
            }

            return updated;
        });
    }

    function handleApplication(jobTitle: string) {
        setApplicationMessage(
            `A candidatura para "${jobTitle}" ainda não está conectada ao sistema de recrutamento.`
        );
    }

    function openShareWindow(url: string) {
        window.open(
            url,
            "_blank",
            "noopener,noreferrer"
        );
    }

    function handleShareX() {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(
            "Confira esta oportunidade na Belmont Global:"
        );

        openShareWindow(
            `https://twitter.com/intent/tweet?url=${url}&text=${text}`
        );
    }

    function handleShareLinkedIn() {
        const url = encodeURIComponent(window.location.href);

        openShareWindow(
            `https://www.linkedin.com/sharing/share-offsite/?url=${url}`
        );
    }

    function handleShareFacebook() {
        const url = encodeURIComponent(window.location.href);

        openShareWindow(
            `https://www.facebook.com/sharer/sharer.php?u=${url}`
        );
    }

    function handleShareGmail() {
        const subject = encodeURIComponent(
            "Oportunidade de carreira — Belmont Global"
        );
        const body = encodeURIComponent(
            `Confira esta oportunidade na Belmont Global:\n\n${window.location.href}`
        );

        openShareWindow(
            `https://mail.google.com/mail/?view=cm&fs=1&su=${subject}&body=${body}`
        );
    }

    async function handleShareInstagram() {
        const shareData = {
            title: "Oportunidade de carreira — Belmont Global",
            text: "Confira esta oportunidade na Belmont Global:",
            url: window.location.href,
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
                return;
            }

            await navigator.clipboard.writeText(
                window.location.href
            );

            setShareMessage(
                "O link da oportunidade foi copiado. Você pode compartilhá-lo no Instagram."
            );
        } catch (error) {
            if (
                error instanceof DOMException &&
                error.name === "AbortError"
            ) {
                return;
            }

            setShareMessage(
                "Não foi possível compartilhar automaticamente. Copie o endereço da página para compartilhá-lo."
            );
        }
    }

    return (
        <aside
            className={styles.aside}
            aria-label="Informações adicionais"
        >
            <section
                className={styles.aboutCard}
                aria-labelledby="about-title"
            >
                <h2
                    id="about-title"
                    className={styles.aboutTitle}
                >
                    Sobre Nós
                </h2>

                <h3 className={styles.aboutSubtitle}>
                    Quem somos
                </h3>

                <div
                    id="about-content"
                    className={[
                        styles.aboutContent,
                        isAboutExpanded
                            ? styles.aboutContentExpanded
                            : "",
                    ]
                        .filter(Boolean)
                        .join(" ")}
                >
                    <p className={styles.aboutParagraph}>
                        A Belmont Global é uma gestora global de investimentos,
                        especializada em estratégias macroeconômicas e soluções
                        de investimento orientadas por pesquisa, tecnologia e
                        análise quantitativa.
                    </p>

                    <p className={styles.aboutParagraph}>
                        Fundada em 2002, a empresa lançou sua estratégia
                        principal em abril de 2003. Desde então, expandiu sua
                        atuação internacional e desenvolveu uma presença
                        relevante no mercado global, com aproximadamente
                        US$ 35 bilhões em ativos sob gestão.
                    </p>

                    <p className={styles.aboutParagraph}>
                        Nossa atuação combina experiência financeira, pesquisa,
                        tecnologia e inovação. Em 2022, fortalecemos essa estratégia
                        com a criação da BG Digital, ampliando nossa capacidade de
                        desenvolver soluções tecnológicas para o universo de investimentos.
                    </p>

                    <p className={styles.aboutParagraph}>
                        Contamos com aproximadamente 1.050 colaboradores, incluindo
                        cerca de 400 profissionais dedicados às atividades de investimento.
                    </p>

                    <p className={styles.aboutParagraph}>
                        Nossa presença internacional inclui escritórios e equipes em
                        São Paulo, Londres, Jersey, Genebra, Nova York, Austin, Hong Kong,
                        Singapura, Abu Dhabi e Bangalore.
                    </p>

                    <h3 className={styles.aboutSectionTitle}>
                        Por que fazer parte da nossa equipe?
                    </h3>

                    <p className={styles.aboutParagraph}>
                        Na Belmont Global, valorizamos a curiosidade, a colaboração e a
                        capacidade de transformar desafios complexos em soluções relevantes.
                        Trabalhar conosco significa participar de um ambiente internacional,
                        multidisciplinar e orientado à excelência.
                    </p>

                    <h3 className={styles.aboutSectionTitle}>
                        Diversidade e Inclusão
                    </h3>

                    <p className={styles.aboutParagraph}>
                        Acreditamos que diferentes experiências, perspectivas e conhecimentos
                        fortalecem nossas equipes. Buscamos promover um ambiente respeitoso,
                        inclusivo e aberto ao desenvolvimento profissional de todos.
                    </p>
                </div>

                <button
                    type="button"
                    className={styles.aboutToggle}
                    aria-expanded={isAboutExpanded}
                    aria-controls="about-content"
                    onClick={() =>
                        setIsAboutExpanded((previous) => !previous)
                    }
                >
                    <span>
                        {isAboutExpanded ? "Ler menos" : "Ler mais"}
                    </span>

                    {isAboutExpanded ? (
                        <FiChevronUp aria-hidden="true" />
                    ) : (
                        <FiChevronDown aria-hidden="true" />
                    )}
                </button>
            </section>

            <section
                className={styles.alertCard}
                aria-labelledby="alert-title"
            >
                <h2
                    id="alert-title"
                    className={styles.alertTitle}
                >
                    Receba alertas de vagas
                </h2>

                <p className={styles.alertDescription}>
                    Cadastre seu e-mail para acompanhar novas oportunidades profissionais.
                </p>

                <form
                    className={styles.alertForm}
                    onSubmit={handleAlertSubmit}
                >
                    <label
                        htmlFor="job-alert-email"
                        className={styles.emailLabel}
                    >
                        E-mail
                        <span className={styles.requiredMark}>*</span>
                    </label>

                    <input
                        id="job-alert-email"
                        className={styles.emailInput}
                        type="email"
                        name="email"
                        placeholder="Seu endereço de email"
                        autoComplete="email"
                        value={email}
                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                        required
                    />

                    <label className={styles.consentLabel}>
                        <input
                            type="checkbox"
                            name="acceptedTerms"
                            checked={acceptedTerms}
                            onChange={(event) =>
                                setAcceptedTerms(event.target.checked)
                            }
                            required
                        />

                        <span>
                            Li e concordo com os{" "}
                            <Link
                                href="#termos-de-uso"
                                className={styles.legalLink}
                            >
                                Termos de Uso
                            </Link>{" "}
                            e a{" "}
                            <Link
                                href="#politica-de-privacidade"
                                className={styles.legalLink}
                            >
                                Política de Privacidade
                            </Link>
                            <span className={styles.requiredMark}>*</span>
                        </span>
                    </label>

                    <label className={styles.consentLabel}>
                        <input
                            type="checkbox"
                            name="acceptedMarketing"
                            checked={acceptedMarketing}
                            onChange={(event) =>
                                setAcceptedMarketing(event.target.checked)
                            }
                        />

                        <span>
                            Concordo em receber comunicações e atualizações sobre
                            oportunidades da Belmont Global.
                        </span>
                    </label>

                    <button
                        type="submit"
                        className={styles.alertSubmit}
                    >
                        Cadastrar
                    </button>

                    {alertMessage && (
                        <p
                            className={styles.formMessage}
                            role="status"
                        >
                            {alertMessage}
                        </p>
                    )}
                </form>

                <button
                    type="button"
                    className={styles.manageAlerts}
                    onClick={handleManageAlerts}
                >
                    Gerenciar alertas
                </button>
            </section>

            <section
                className={styles.recommendationCard}
                aria-labelledby="recommendation-title"
            >
                <h2
                    id="recommendation-title"
                    className={styles.recommendationTitle}
                >
                    Encontre oportunidades para você
                </h2>

                <p className={styles.recommendationText}>
                    Descubra vagas que correspondem aos seus interesses
                    e objetivos profissionais.
                </p>

                <button
                    type="button"
                    className={styles.recommendationButton}
                    onClick={handleRecommendations}
                >
                    Começar
                </button>

                {recommendationMessage && (
                    <p
                        className={styles.formMessage}
                        role="status"
                    >
                        {recommendationMessage}
                    </p>
                )}
            </section>

            <section
                className={styles.similarCard}
                aria-labelledby="similar-title"
            >
                <h2
                    id="similar-title"
                    className={styles.similarTitle}
                >
                    Oportunidades semelhantes
                </h2>

                {similarJobs.length > 0 ? (
                    <div className={styles.similarList}>
                        {similarJobs.map((job) => {
                            const isSaved = savedJobs.has(job.id);

                            return (
                                <article
                                    key={job.id}
                                    className={styles.similarJob}
                                >
                                    <h3 className={styles.similarJobTitle}>
                                        <Link href={`/careers/vagas/${job.id}`}>
                                            {job.title}
                                        </Link>
                                    </h3>

                                    <div className={styles.jobMetadata}>
                                        <span>
                                            <FiMapPin aria-hidden="true" />
                                            {job.location}
                                        </span>

                                        <span>
                                            <FiBriefcase aria-hidden="true" />
                                            {job.area}
                                        </span>

                                        <span>
                                            <FiCalendar aria-hidden="true" />
                                            {job.schedule}
                                        </span>
                                    </div>

                                    <p className={styles.jobDescription}>
                                        {job.description}
                                    </p>

                                    <div className={styles.jobActions}>
                                        <button
                                            type="button"
                                            className={styles.applyButton}
                                            onClick={() =>
                                                handleApplication(job.title)
                                            }
                                        >
                                            Candidatar-se
                                        </button>

                                        <button
                                            type="button"
                                            className={styles.saveButton}
                                            aria-label={
                                                isSaved
                                                    ? `Remover ${job.title} dos favoritos`
                                                    : `Salvar ${job.title} nos favoritos`
                                            }
                                            aria-pressed={isSaved}
                                            onClick={() =>
                                                handleSavedJob(job.id)
                                            }
                                        >
                                            <FiHeart
                                                aria-hidden="true"
                                                fill={
                                                    isSaved
                                                        ? "currentColor"
                                                        : "none"
                                                }
                                            />
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                ) : (
                    <p className={styles.emptySimilarJobs}>
                        Não encontramos outras oportunidades semelhantes
                        no momento.
                    </p>
                )}

                {applicationMessage && (
                    <p
                        className={styles.formMessage}
                        role="status"
                    >
                        {applicationMessage}
                    </p>
                )}
            </section>

            <section
                className={styles.shareCard}
                aria-labelledby="share-title"
            >
                <h2
                    id="share-title"
                    className={styles.shareTitle}
                >
                    Compartilhe esta oportunidade
                </h2>

                <div className={styles.shareActions}>
                    <button
                        type="button"
                        className={styles.shareButton}
                        aria-label="Compartilhar no X"
                        title="Compartilhar no X"
                        onClick={handleShareX}
                    >
                        <FaXTwitter aria-hidden="true" />
                    </button>

                    <button
                        type="button"
                        className={styles.shareButton}
                        aria-label="Compartilhar no LinkedIn"
                        title="Compartilhar no LinkedIn"
                        onClick={handleShareLinkedIn}
                    >
                        <FaLinkedinIn aria-hidden="true" />
                    </button>

                    <button
                        type="button"
                        className={styles.shareButton}
                        aria-label="Compartilhar no Facebook"
                        title="Compartilhar no Facebook"
                        onClick={handleShareFacebook}
                    >
                        <FaFacebookF aria-hidden="true" />
                    </button>

                    <button
                        type="button"
                        className={styles.shareButton}
                        aria-label="Compartilhar por e-mail"
                        title="Compartilhar por e-mail"
                        onClick={handleShareGmail}
                    >
                        <SiGmail aria-hidden="true" />
                    </button>

                    <button
                        type="button"
                        className={styles.shareButton}
                        aria-label="Compartilhar no Instagram"
                        title="Compartilhar no Instagram"
                        onClick={() => void handleShareInstagram()}
                    >
                        <FaInstagram aria-hidden="true" />
                    </button>
                </div>

                {shareMessage && (
                    <p
                        className={styles.formMessage}
                        role="status"
                    >
                        {shareMessage}
                    </p>
                )}
            </section>
        </aside>
    );
}